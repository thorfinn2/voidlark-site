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
  'natan.viardot@gmail.com',
  'https://www.linkedin.com/in/natan-viardot-742295147',
  'https://github.com/thorfinn2',
  'https://github.com/thorfinn2/voidlark-homelab',
  'https://github.com/thorfinn2/voidlark-cloudlab',
  'https://github.com/thorfinn2/voidlark-secapi',
  'Lecteur de badge IoT',
  'Bachelor 3 Cybersécurité &amp; Réseaux',
  'Compétences techniques',
  'Expérience &amp; Formation',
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
];

const cname = read(path.join(dist, 'CNAME')).trim();
if (cname !== 'voidlark.me') fail(`CNAME inattendu : ${JSON.stringify(cname)}`);

if (!fs.existsSync(path.join(dist, 'favicon.ico'))) fail('favicon.ico absent');
if (!fs.existsSync(path.join(dist, 'favicon.svg'))) fail('favicon.svg absent');
if (fs.existsSync(path.join(dist, 'lang.js'))) fail('lang.js ne doit plus être publié');

const securityTxt = read(path.join(dist, '.well-known', 'security.txt'));
for (const line of [
  'Contact: mailto:natan.viardot@gmail.com',
  'Contact: https://github.com/thorfinn2',
  'Expires: 2027-11-29T23:00:00.000Z',
  'Preferred-Languages: fr, en',
  'Canonical: https://voidlark.me/.well-known/security.txt',
  'Policy: https://voidlark.me/mentions/',
]) {
  if (!securityTxt.includes(line)) fail(`security.txt sans ${line}`);
}

const htmlFiles = walk(dist).filter((file) => file.endsWith('.html'));
if (htmlFiles.length < 14) fail(`trop peu de pages HTML (${htmlFiles.length})`);

const origin = 'https://voidlark.me';
const locales = {
  fr: { prefix: '', lang: 'fr', og: 'fr_FR' },
  en: { prefix: '/en', lang: 'en', og: 'en_US' },
};
const routes = {
  home: { fr: '/', en: '/' },
  projects: { fr: '/projets/', en: '/projects/' },
  contact: { fr: '/contact/', en: '/contact/' },
  legal: { fr: '/mentions/', en: '/legal/' },
  blog: { fr: '/blog/', en: '/blog/' },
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

const allowedHosts = new Set(['voidlark.me', 'github.com', 'www.linkedin.com', 'datatracker.ietf.org']);
const allowedEmails = new Set(['natan.viardot@gmail.com']);

for (const [key, html] of Object.entries(pages)) {
  const [locale, route] = key.split(':');
  const where = urlPath(locale, route);
  const meta = locales[locale];
  if (!html.includes(`<html lang="${meta.lang}"`)) fail(`${where} : lang attendu ${meta.lang}`);
  if (!html.includes(`<link rel="canonical" href="${origin}${where}"`)) fail(`${where} : canonical inattendu`);
  if (!html.includes(`<meta property="og:locale" content="${meta.og}"`)) fail(`${where} : og:locale attendu ${meta.og}`);
  if (!html.includes('Natan Viardot')) fail(`${where} : nom absent`);
  if (html.includes('<script')) fail(`${where} : script présent`);
  if (!html.includes("script-src 'none'")) fail(`${where} : CSP sans script-src none`);
  for (const code of Object.keys(locales)) {
    const href = `${origin}${urlPath(code, route)}`;
    const re = new RegExp(`hreflang="${locales[code].lang}" href="${href}"`);
    if (!re.test(html)) fail(`${where} : hreflang ${locales[code].lang} manquant`);
  }
}

const homeFr = pages['fr:home'] ?? '';
const projectsFr = pages['fr:projects'] ?? '';
for (const text of required) {
  if (text.startsWith('https://github.com/thorfinn2/voidlark-')) {
    if (!homeFr.includes(text) || !projectsFr.includes(text)) fail(`lien projet absent : ${text}`);
  } else if (!homeFr.includes(text) && !projectsFr.includes(text) && !(pages['fr:contact'] ?? '').includes(text)) {
    fail(`contenu obligatoire absent : ${text}`);
  }
}
if (!(pages['en:home'] ?? '').includes('CCNA 200-301 in preparation')) {
  fail('accueil en sans CCNA 200-301 in preparation');
}
if ((pages['fr:projects'] ?? '').includes('github.com/thorfinn2/badge')) {
  fail('lien GitHub inventé pour le lecteur de badge');
}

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
  const redirect = ['legal/index.html', 'projects/index.html', 'zh/index.html'].includes(rel);
  if (!redirect && (html.match(/<h1[\s>]/g) ?? []).length !== 1) fail(`${rel} doit avoir un seul h1`);
  if (/zh-Hans|\/zh\//.test(html) && !rel.startsWith('zh/')) {
    // Les anciennes URL /zh/ ne doivent plus être des pages du site.
  }
}

if (fs.existsSync(path.join(dist, 'zh', 'index.html'))) {
  const zh = read(path.join(dist, 'zh', 'index.html'));
  if (!zh.includes('url=/') && !zh.includes('href="/"')) fail('la redirection /zh/ est incomplète');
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

if (failures.length > 0) {
  console.error(failures.map((item) => `- ${item}`).join('\n'));
  process.exit(1);
}

console.log(`Vérification OK (${htmlFiles.length} pages HTML, fr et en).`);
