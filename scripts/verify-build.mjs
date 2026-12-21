import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const failures = [];

function fail(message) {
  failures.push(message);
}

function read(file) {
  return fs.readFileSync(file, 'utf8');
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

const required = [
  'Natan Viardot',
  'Ingetis Paris',
  'RNCP',
  'BTS CIEL',
  'IADS Paris',
  'Technology Support Officer',
  'CCNA 200-301 en préparation',
  '80 jours',
  'Île-de-France',
  'natan.viardot@gmail.com',
  'https://www.linkedin.com/in/natan-viardot-742295147',
  'https://github.com/thorfinn2',
  'https://github.com/thorfinn2/voidlark-homelab',
  'https://github.com/thorfinn2/voidlark-cloudlab',
  'https://github.com/thorfinn2/voidlark-secapi',
  '/cv-natan-viardot.pdf',
  'Télécharger le CV (PDF)',
  'Lecteur de badge IoT',
  'Bachelor 3 Cybersécurité &amp; Réseaux',
  'Compétences techniques',
  'Expérience &amp; Formation',
  'Durcissement des systèmes Windows et Linux',
  'Mis à jour le',
];

const forbidden = [
  /certifi[ée]e?\s+CCNA/i,
  /\bCTF\b/,
  /TryHackMe/i,
  /HackTheBox/i,
  /Root-Me/i,
  /OverTheWire/i,
  /\bIA\b/,
  /\bAI\b/,
  /intelligence artificielle/i,
  /artificial intelligence/i,
  /\+33/,
  /0[1-9](?:[\s.-]?\d{2}){4}/,
  /téléphone\s*:/i,
  /telephone\s*:/i,
  /Aucun numéro de téléphone/i,
  /Modèle de note/i,
  /Flux RSS/i,
];

const cname = read(path.join(dist, 'CNAME')).trim();
if (cname !== 'voidlark.me') fail(`CNAME inattendu : ${JSON.stringify(cname)}`);

if (!fs.existsSync(path.join(dist, 'favicon.ico'))) fail('favicon.ico absent');
if (!fs.existsSync(path.join(dist, 'favicon.svg'))) fail('favicon.svg absent');
if (!fs.existsSync(path.join(dist, 'cv-natan-viardot.pdf'))) fail('CV PDF absent');
if (fs.existsSync(path.join(dist, 'lang.js'))) fail('lang.js ne doit plus être publié');
if (!fs.existsSync(path.join(dist, 'defenses.js'))) fail('defenses.js absent');
const defensesJs = read(path.join(dist, 'defenses.js'));
if (/fetch\(|XMLHttpRequest|eval\(|https?:\/\//.test(defensesJs)) fail('defenses.js contient un appel interdit');
if (fs.existsSync(path.join(dist, 'blog', 'ssh-vm-labo'))) fail('les notes ne doivent plus être publiées');
if (fs.existsSync(path.join(dist, 'rss.xml')) || fs.existsSync(path.join(dist, 'en', 'rss.xml'))) {
  fail('le flux RSS ne doit plus être publié');
}

const cvText = execFileSync('pdftotext', [path.join(dist, 'cv-natan-viardot.pdf'), '-'], { encoding: 'utf8' });
if (!cvText.includes('natan.viardot@gmail.com')) fail('le CV ne contient pas l’e-mail public');
if (/\+33|0[1-9](?:[\s.-]?\d{2}){4}/.test(cvText)) fail('le CV contient un numéro de téléphone');

const securityTxt = read(path.join(dist, '.well-known', 'security.txt'));
for (const line of [
  '# Bien vu — vous vérifiez aussi security.txt. Natan Viardot recherche une alternance en cybersécurité / réseaux.',
  'Contact: mailto:natan.viardot@gmail.com',
  'Canonical: https://voidlark.me/.well-known/security.txt',
  'Preferred-Languages: fr, en',
  'Expires: 2027-12-31T23:59:59.000Z',
]) {
  if (!securityTxt.includes(line)) fail(`security.txt sans ${line}`);
}
if (!/^Contact: /m.test(securityTxt) || !/^Expires: /m.test(securityTxt)) {
  fail('security.txt doit contenir Contact et Expires (RFC 9116)');
}

const htmlFiles = walk(dist).filter((file) => file.endsWith('.html'));
if (htmlFiles.length < 8) fail(`trop peu de pages HTML (${htmlFiles.length})`);

const origin = 'https://voidlark.me';
const locales = {
  fr: { prefix: '', lang: 'fr', og: 'fr_FR' },
  en: { prefix: '/en', lang: 'en', og: 'en_US' },
};
const routes = {
  home: { fr: '/', en: '/' },
  legal: { fr: '/mentions/', en: '/legal/' },
};
const urlPath = (locale, route) => `${locales[locale].prefix}${routes[route][locale]}`;
const fileOf = (urlP) => path.join(dist, ...urlP.split('/').filter(Boolean), 'index.html');

const pages = {};
for (const locale of Object.keys(locales)) {
  for (const route of Object.keys(routes)) {
    const urlP = urlPath(locale, route);
    const file = fileOf(urlP);
    if (!fs.existsSync(file)) {
      fail(`page manquante : ${urlP}`);
      continue;
    }
    pages[`${locale}:${route}`] = read(file);
  }
}

const allowedHosts = new Set(['voidlark.me', 'github.com', 'www.linkedin.com']);
const allowedEmails = new Set(['natan.viardot@gmail.com']);

for (const [key, html] of Object.entries(pages)) {
  const [locale, route] = key.split(':');
  const where = urlPath(locale, route);
  const meta = locales[locale];
  if (!html.includes(`<html lang="${meta.lang}"`)) fail(`${where} : lang attendu ${meta.lang}`);
  if (!html.includes(`<link rel="canonical" href="${origin}${where}"`)) fail(`${where} : canonical inattendu`);
  if (!html.includes(`<meta property="og:locale" content="${meta.og}"`)) fail(`${where} : og:locale attendu ${meta.og}`);
  if (!html.includes('Natan Viardot')) fail(`${where} : nom absent`);
  if (!html.includes("script-src 'self'")) fail(`${where} : CSP sans script-src self`);
  if (route === 'home') {
    if (!html.includes('src="/defenses.js"')) fail(`${where} : script defenses.js absent`);
    if (!html.includes('Tester mes défenses') && !html.includes('Test my defenses')) {
      fail(`${where} : bloc de simulation absent`);
    }
  } else if (html.includes('<script')) {
    fail(`${where} : script inattendu`);
  }
  for (const code of Object.keys(locales)) {
    const href = `${origin}${urlPath(code, route)}`;
    const re = new RegExp(`hreflang="${locales[code].lang}" href="${href}"`);
    if (!re.test(html)) fail(`${where} : hreflang ${locales[code].lang} manquant`);
  }
}

const homeFr = pages['fr:home'] ?? '';
for (const text of required) {
  if (!homeFr.includes(text)) fail(`contenu obligatoire absent : ${text}`);
}
if (!(pages['en:home'] ?? '').includes('CCNA 200-301 in preparation')) {
  fail('accueil en sans CCNA 200-301 in preparation');
}
if (homeFr.includes('github.com/thorfinn2/badge')) fail('lien GitHub inventé pour le lecteur de badge');
if (homeFr.includes('LocalStack ne filtre aucun paquet')) fail('ton d’audit restant sur Cloudlab');
if (homeFr.includes('Le README indique')) fail('ton d’audit restant sur SecAPI');

for (const file of htmlFiles) {
  const html = read(file);
  const rel = path.relative(dist, file).replaceAll('\\', '/');
  const text = html.replace(/<[^>]+>/g, ' ');
  for (const pattern of forbidden) {
    if (pattern.test(html) || pattern.test(text)) fail(`${rel} contient un motif interdit : ${pattern}`);
  }
  for (const match of html.matchAll(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi)) {
    if (!allowedEmails.has(match[0].toLowerCase())) fail(`${rel} e-mail inattendu : ${match[0]}`);
  }
  for (const match of html.matchAll(/\b(?:href|src)="(https?:\/\/[^"]+)"/gi)) {
    const host = new URL(match[1]).host;
    if (!allowedHosts.has(host)) fail(`${rel} lien externe non prévu : ${host}`);
  }
  for (const match of html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/gi)) {
    if (!/rel="[^"]*noopener[^"]*noreferrer[^"]*"|rel="[^"]*noreferrer[^"]*noopener[^"]*"/.test(match[0])) {
      fail(`${rel} lien externe sans noopener noreferrer`);
    }
  }
  const redirect = [
    'legal/index.html',
    'projects/index.html',
    'projets/index.html',
    'contact/index.html',
    'blog/index.html',
    'zh/index.html',
    'en/projects/index.html',
    'en/contact/index.html',
    'en/blog/index.html',
  ].includes(rel);
  if (!redirect && (html.match(/<h1[\s>]/g) ?? []).length !== 1) fail(`${rel} doit avoir un seul h1`);
}

const notFound = read(path.join(dist, '404.html'));
if (!notFound.includes('noindex')) fail('404 sans noindex');
if (!notFound.includes('Page introuvable')) fail('404 sans message français');

const sitemap = walk(dist)
  .filter((file) => /sitemap-\d+\.xml$/.test(file))
  .map(read)
  .join('\n');
for (const route of Object.keys(routes)) {
  for (const code of Object.keys(locales)) {
    if (!sitemap.includes(`<loc>${origin}${urlPath(code, route)}</loc>`)) {
      fail(`sitemap sans ${urlPath(code, route)}`);
    }
  }
}
if (sitemap.includes('/blog/')) fail('sitemap contient encore le blog');

if (failures.length > 0) {
  console.error(failures.map((item) => `- ${item}`).join('\n'));
  process.exit(1);
}

console.log(`Vérification OK (${htmlFiles.length} pages HTML, fr et en).`);
