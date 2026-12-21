import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = process.cwd();
const dist = path.join(root, 'dist');
const port = 4322;
const origin = `http://127.0.0.1:${port}`;
const failures = [];

function fail(message) {
  failures.push(message);
}

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const response = await fetch(origin);
      if (response.ok) return;
    } catch {
      // Le serveur de prévisualisation n’écoute pas encore.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error('Le serveur de prévisualisation ne répond pas.');
}

const preview = spawn(
  'npx',
  ['astro', 'preview', '--host', '127.0.0.1', '--port', String(port)],
  { cwd: root, stdio: 'ignore' },
);

const htmlFiles = walk(dist).filter((file) => file.endsWith('.html'));
const internalPaths = new Set([
  '/',
  '/mentions/',
  '/en/',
  '/en/legal/',
  '/favicon.ico',
  '/favicon.svg',
  '/cv-natan-viardot.pdf',
  '/defenses.js',
  '/sitemap-index.xml',
  '/robots.txt',
  '/.well-known/security.txt',
  '/projets/',
  '/contact/',
  '/blog/',
]);

const external = new Set();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/<a\b[^>]*\bhref="(https?:\/\/[^"]+)"/g)) external.add(match[1]);
}

try {
  await waitForServer();

  for (const href of [...internalPaths].sort()) {
    const response = await fetch(`${origin}${href}`, { redirect: 'manual' });
    if (response.status >= 400) fail(`lien interne ${href} : HTTP ${response.status}`);
  }

  const cv = await fetch(`${origin}/cv-natan-viardot.pdf`);
  if (cv.status !== 200) fail(`CV HTTP ${cv.status}`);
  const cvType = cv.headers.get('content-type') ?? '';
  if (!cvType.includes('pdf') && !cvType.includes('octet-stream')) fail(`CV content-type ${cvType}`);
  const cvText = execFileSync('pdftotext', [path.join(dist, 'cv-natan-viardot.pdf'), '-'], { encoding: 'utf8' });
  if (/\+33|0[1-9](?:[\s.-]?\d{2}){4}/.test(cvText)) fail('le CV servi contient un numéro de téléphone');

  const missing = await fetch(`${origin}/cette-page-nexiste-pas/`);
  if (missing.status !== 404) fail(`404 attendu, reçu ${missing.status}`);

  for (const href of [...external].sort()) {
    if (href.startsWith('https://www.linkedin.com/')) continue;
    const response = await fetch(href, { redirect: 'follow', headers: { 'user-agent': 'voidlark-site-check' } });
    if (response.status >= 400) fail(`lien externe ${href} : HTTP ${response.status}`);
  }

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const viewports = [
    { name: 'desktop', width: 1280, height: 800 },
    { name: 'mobile', width: 375, height: 812 },
  ];

  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    const consoleErrors = [];
    const failed = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (error) => consoleErrors.push(error.message));
    page.on('requestfailed', (request) => {
      failed.push(`${request.url()} ${request.failure()?.errorText ?? ''}`.trim());
    });
    page.on('response', (response) => {
      const url = response.url();
      if (url.startsWith(origin) && response.status() >= 400 && !url.includes('cette-page-nexiste-pas')) {
        failed.push(`${url} HTTP ${response.status()}`);
      }
    });

    for (const href of ['/', '/mentions/', '/en/', '/en/legal/']) {
      consoleErrors.length = 0;
      failed.length = 0;
      await page.goto(`${origin}${href}`, { waitUntil: 'networkidle' });
      if (consoleErrors.length) fail(`${viewport.name} ${href} console : ${consoleErrors.join(' | ')}`);
      if (failed.length) fail(`${viewport.name} ${href} réseau : ${failed.join(' | ')}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 1) fail(`${viewport.name} ${href} déborde de ${overflow}px`);
      const h1 = await page.locator('h1').first().textContent();
      if (!h1 || !h1.trim()) fail(`${viewport.name} ${href} sans h1`);
    }

    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    const body = await page.locator('body').innerText();
    for (const text of [
      'Natan Viardot',
      'Ingetis Paris',
      'CCNA 200-301 en préparation',
      'IADS Paris',
      'Île-de-France',
      'Télécharger le CV (PDF)',
      'Homelab',
      'Cloudlab',
      'SecAPI',
      'Lecteur de badge IoT',
      'natan.viardot@gmail.com',
      'Bachelor 3 Cybersécurité & Réseaux',
      'Durcissement des systèmes Windows et Linux',
    ]) {
      if (!body.includes(text)) fail(`${viewport.name} accueil sans « ${text} »`);
    }
    for (const text of ['CTF', 'TryHackMe', 'HackTheBox', 'certifié CCNA', 'Void Lark', 'Aucun numéro de téléphone', 'Modèle de note']) {
      if (body.includes(text)) fail(`${viewport.name} accueil contient « ${text} »`);
    }

    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    for (const id of ['ssrf', 'ssh', 'cloud']) {
      consoleErrors.length = 0;
      await page.click(`[data-defense-tab="${id}"]`);
      const panel = page.locator(`[data-defense-panel="${id}"]`);
      if (await panel.isHidden()) fail(`${viewport.name} panneau ${id} masqué après sélection`);
      const before = await page.locator(`[data-defense-result="${id}"]`).innerText();
      await page.click(`[data-defense-run="${id}"]`);
      const after = await page.locator(`[data-defense-result="${id}"]`).innerText();
      if (!after || after === before) {
        fail(`${viewport.name} scénario ${id} : la réponse n’a pas changé`);
      }
      if (!(await panel.locator('svg').count())) fail(`${viewport.name} scénario ${id} sans schéma`);
      if (consoleErrors.length) fail(`${viewport.name} scénario ${id} console : ${consoleErrors.join(' | ')}`);
    }

    await context.close();
  }

  await browser.close();
} finally {
  preview.kill('SIGTERM');
}

if (failures.length) {
  console.error(failures.map((item) => `- ${item}`).join('\n'));
  process.exit(1);
}

console.log(`Tests site OK (${htmlFiles.length} pages, ${external.size} liens externes contrôlés hors LinkedIn).`);
