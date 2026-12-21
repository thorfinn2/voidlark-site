import { spawn } from 'node:child_process';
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

function pageUrl(file) {
  const rel = path.relative(dist, file).replaceAll('\\', '/');
  if (rel === '404.html') return '/cette-page-nexiste-pas/';
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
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

const htmlFiles = walk(dist).filter((file) => file.endsWith('.html') && !file.includes(`${path.sep}zh${path.sep}`));
const internalPaths = new Set(['/', '/favicon.ico', '/favicon.svg', '/rss.xml', '/en/rss.xml', '/sitemap-index.xml', '/robots.txt', '/.well-known/security.txt']);
for (const file of htmlFiles) internalPaths.add(pageUrl(file));

const external = new Set();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/<a\b[^>]*\bhref="(https?:\/\/[^"]+)"/g)) external.add(match[1]);
  for (const match of html.matchAll(/\bhref="(\/[^"]*)"/g)) {
    const href = match[1].split('#')[0];
    if (href) internalPaths.add(href);
  }
}

try {
  await waitForServer();

  for (const href of [...internalPaths].sort()) {
    const response = await fetch(`${origin}${href}`, { redirect: 'manual' });
    if (href === '/cette-page-nexiste-pas/') {
      if (response.status !== 404) fail(`${href} devrait répondre 404, reçu ${response.status}`);
      continue;
    }
    if (response.status >= 400) fail(`lien interne ${href} : HTTP ${response.status}`);
  }

  for (const href of [...external].sort()) {
    if (href.startsWith('https://www.linkedin.com/')) {
      // LinkedIn refuse souvent les clients automatiques (HTTP 999). L’URL est contrôlée à part.
      continue;
    }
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

    for (const href of ['/', '/projets/', '/contact/', '/blog/', '/mentions/', '/en/', '/en/projects/', '/en/contact/']) {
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
      'Homelab',
      'Cloudlab',
      'SecAPI',
      'Lecteur de badge IoT',
      'natan.viardot@gmail.com',
      'Bachelor 3 Cybersécurité & Réseaux',
      'Compétences techniques',
      'Expérience & Formation',
    ]) {
      if (!body.includes(text)) fail(`${viewport.name} accueil sans « ${text} »`);
    }
    for (const text of ['CTF', 'TryHackMe', 'HackTheBox', 'certifié CCNA', 'Void Lark']) {
      if (body.includes(text)) fail(`${viewport.name} accueil contient « ${text} »`);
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
