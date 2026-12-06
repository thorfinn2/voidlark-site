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

const cname = read(path.join(dist, 'CNAME')).trim();
if (cname !== 'voidlark.me') fail(`CNAME inattendu : ${JSON.stringify(cname)}`);
if (read(path.join(root, 'public', 'CNAME')).trim() !== 'voidlark.me') {
  fail('public/CNAME doit contenir voidlark.me');
}

const securityTxt = read(path.join(dist, '.well-known', 'security.txt'));
const requiredSecurity = [
  'Contact: https://github.com/thorfinn2',
  'Expires: 2027-11-29T23:00:00.000Z',
  'Preferred-Languages: fr, en, zh',
  'Canonical: https://voidlark.me/.well-known/security.txt',
  'Policy: https://voidlark.me/mentions/',
];
for (const line of requiredSecurity) {
  if (!securityTxt.includes(line)) fail(`security.txt sans ${line}`);
}
if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(securityTxt)) {
  fail('security.txt contient une adresse électronique');
}
const expires = new Date('2027-11-29T23:00:00.000Z');
const horizon = Date.now() + 366 * 24 * 60 * 60 * 1000;
if (!(expires.getTime() > Date.now() && expires.getTime() <= horizon)) {
  fail('Expires de security.txt doit rester dans les 366 jours');
}

const workflow = read(path.join(root, '.github', 'workflows', 'deploy.yml'));
for (const snippet of [
  'include-hidden-files: true',
  'actions/deploy-pages@v5',
  'actions/upload-pages-artifact@v5',
  'pull_request:',
  'node-version-file: .node-version',
]) {
  if (!workflow.includes(snippet)) fail(`workflow incomplet : ${snippet}`);
}

const dns = read(path.join(root, 'docs', 'DNS.md'));
for (const snippet of [
  '185.199.108.153',
  '185.199.109.153',
  '185.199.110.153',
  '185.199.111.153',
  '2606:50c0:8000::153',
  '2606:50c0:8001::153',
  '2606:50c0:8002::153',
  '2606:50c0:8003::153',
  'thorfinn2.github.io',
  'letsencrypt.org',
  'v=spf1 -all',
  'p=reject',
  'à appliquer à la main',
  '_github-pages-challenge-thorfinn2',
]) {
  if (!dns.includes(snippet)) fail(`docs/DNS.md sans ${snippet}`);
}

const readme = read(path.join(root, 'README.md'));
for (const snippet of ['Astro', 'GitHub Pages', 'voidlark.me', 'docs/DNS.md']) {
  if (!readme.includes(snippet)) fail(`README sans ${snippet}`);
}

const htmlFiles = walk(dist).filter((file) => file.endsWith('.html'));
// 3 langues x 5 pages (accueil, projets, contact, mentions, blog) + 404 + 2 notes x 3 langues.
if (htmlFiles.length < 22) fail(`trop peu de pages HTML (${htmlFiles.length})`);

// Le seul script autorisé est /lang.js (choix de langue) : aucun script inline ni tiers.
const banned =
  /mailto:|javascript:|googletagmanager|google-analytics|gtag\(|cloudflareinsights|facebook\.net|hotjar|plausible|umami|segment\.(com|io)|mixpanel|doubleclick|fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr|unpkg\.com|cdnjs|polyfill\.io|unsafe-inline/i;
const email = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const allowedHosts = new Set([
  'voidlark.me',
  'github.com',
  'datatracker.ietf.org',
]);

const origin = 'https://voidlark.me';
const locales = {
  fr: { prefix: '', lang: 'fr', og: 'fr_FR' },
  en: { prefix: '/en', lang: 'en', og: 'en_US' },
  zh: { prefix: '/zh', lang: 'zh-Hans', og: 'zh_CN' },
};
// Chemin de chaque page traduite, par langue (hors préfixe /en, /zh).
const routes = {
  home: { fr: '/', en: '/', zh: '/' },
  projects: { fr: '/projets/', en: '/projects/', zh: '/projects/' },
  contact: { fr: '/contact/', en: '/contact/', zh: '/contact/' },
  legal: { fr: '/mentions/', en: '/legal/', zh: '/legal/' },
  blog: { fr: '/blog/', en: '/blog/', zh: '/blog/' },
};
const urlPath = (locale, route) => `${locales[locale].prefix}${routes[route][locale]}`;
const fileOf = (urlP) => path.join(dist, ...urlP.split('/').filter(Boolean), 'index.html');
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];

const siteTs = read(path.join(root, 'src', 'data', 'site.ts'));
const reposPublic = /reposPublic:\s*true/.test(siteTs);
const contactEmailPublic = /contactEmailPublic:\s*true/.test(siteTs);
const contactEmailMatch = siteTs.match(/contactEmail:\s*'([^']+@voidlark\.me)'/);
const contactEmail = contactEmailPublic && contactEmailMatch ? contactEmailMatch[1] : '';

// Textes d'interface attendus par langue, et textes d'une autre langue qui ne doivent pas y fuiter.
const uiMarkers = {
  fr: { has: ['Aller au contenu', 'Navigation principale', 'Accueil'], hasNot: ['Skip to content', '跳到正文'] },
  en: { has: ['Skip to content', 'Home'], hasNot: ['Aller au contenu', 'Navigation principale', 'Accueil', 'Toutes les notes', 'Dépôt privé', 'En cours', 'Plus ancienne', 'Publié le', '跳到正文'] },
  zh: { has: ['跳到正文', '首页'], hasNot: ['Aller au contenu', 'Navigation principale', 'Accueil', 'Toutes les notes', 'Dépôt privé', 'En cours', 'Plus ancienne', 'Publié le', 'Skip to content'] },
};
const cjk = /[\u4e00-\u9fff]/;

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

for (const [key, html] of Object.entries(pages)) {
  const [locale, route] = key.split(':');
  const where = urlPath(locale, route);
  const meta = locales[locale];
  if (!html.includes(`<html lang="${meta.lang}"`)) fail(`${where} : lang attendu ${meta.lang}`);
  if (!html.includes(`<link rel="canonical" href="${origin}${where}"`)) fail(`${where} : canonical inattendu`);
  if (!html.includes(`<meta property="og:locale" content="${meta.og}"`)) fail(`${where} : og:locale attendu ${meta.og}`);
  // hreflang : les trois langues + x-default (français), vers les pages équivalentes.
  for (const code of Object.keys(locales)) {
    const href = `${origin}${urlPath(code, route)}`;
    const re = new RegExp(`<link rel="alternate" hreflang="${locales[code].lang}" href="${href}"`);
    if (!re.test(html)) fail(`${where} : hreflang ${locales[code].lang} manquant ou erroné`);
  }
  if (!html.includes(`hreflang="x-default" href="${origin}${urlPath('fr', route)}"`)) {
    fail(`${where} : hreflang x-default manquant`);
  }
  // Sélecteur de langue : FR / EN / 中文, vers la même page, page courante marquée.
  const switchLinks = [...html.matchAll(/<a\b[^>]*data-lang-switch="(fr|en|zh)"[^>]*>/g)];
  if (switchLinks.length !== 3) fail(`${where} : le sélecteur doit avoir 3 liens (${switchLinks.length})`);
  for (const code of Object.keys(locales)) {
    const link = switchLinks.map((m) => m[0]).find((tag) => tag.includes(`data-lang-switch="${code}"`));
    if (!link) continue;
    if (attr(link, 'href') !== urlPath(code, route)) fail(`${where} : lien ${code} du sélecteur vers ${attr(link, 'href')}`);
    if (attr(link, 'lang') !== locales[code].lang) fail(`${where} : lang du lien ${code}`);
    if (link.includes('aria-current="true"') !== (code === locale)) fail(`${where} : aria-current du sélecteur (${code})`);
  }
  for (const label of ['FR', 'EN', '中文']) {
    if (!new RegExp(`data-lang-switch="[a-z]+"[^>]*>\\s*${label}\\s*<`).test(html)) fail(`${where} : sélecteur sans ${label}`);
  }
  // Interface dans la bonne langue, sans texte d'une autre langue.
  for (const text of uiMarkers[locale].has) if (!html.includes(text)) fail(`${where} : texte attendu « ${text} »`);
  for (const text of uiMarkers[locale].hasNot) if (html.includes(text)) fail(`${where} : texte d'une autre langue « ${text} »`);
  const body = html.replace(/<(?:style|script)[\s\S]*?<\/(?:style|script)>/g, '');
  const visibleCjk = cjk.test(body.replace(/<head>[\s\S]*<\/head>/, ''));
  if (locale === 'zh' && !visibleCjk) fail(`${where} : aucun texte chinois`);
  if (locale !== 'zh' && /<h1[^>]*>[^<]*[\u4e00-\u9fff]/.test(body)) fail(`${where} : titre en chinois hors /zh/`);
  if (/class="lang-tag"/.test(html)) fail(`${where} : repère « FR » résiduel`);
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`${where} : balise title vide`);
  if (!/<meta name="description" content="[^"]{20,}"/.test(html)) fail(`${where} : description absente ou trop courte`);
}

// Chaque langue a ses propres titre et description (pas de copie du français).
for (const route of Object.keys(routes)) {
  const titles = new Set(
    Object.keys(locales).map((code) => pages[`${code}:${route}`]?.match(/<title>([^<]+)<\/title>/)?.[1]),
  );
  const descriptions = new Set(
    Object.keys(locales).map((code) => pages[`${code}:${route}`]?.match(/<meta name="description" content="([^"]*)"/)?.[1]),
  );
  if (descriptions.size < 3) fail(`${route} : description identique dans plusieurs langues`);
  if (route !== 'blog' && titles.size < 3 && route !== 'contact') fail(`${route} : titre identique dans plusieurs langues`);
}

// Accueil : pseudonyme, diplômes, projets (3 langues).
for (const locale of Object.keys(locales)) {
  const home = pages[`${locale}:home`] ?? '';
  const projectsHtml = pages[`${locale}:projects`] ?? '';
  const contactHtml = pages[`${locale}:contact`] ?? '';
  if (!/Void Lark/.test(home)) fail(`accueil ${locale} sans le pseudonyme`);
  for (const diploma of ['BTS CIEL', 'CCNA']) {
    if (!home.includes(diploma)) fail(`accueil ${locale} sans ${diploma}`);
  }
  if (locale !== 'en' && !home.includes('Bachelor Cyber et Réseaux')) fail(`accueil ${locale} sans Bachelor Cyber et Réseaux`);
  if (locale === 'en' && !home.includes('Bachelor in Cybersecurity and Networks')) fail('accueil en sans Bachelor');
  for (const slug of ['voidlark-homelab', 'voidlark-secapi', 'voidlark-cloudlab']) {
    if (!projectsHtml.includes(slug)) fail(`projets ${locale} sans ${slug}`);
    const repo = `https://github.com/thorfinn2/${slug}`;
    // Dépôts privés : un lien serait une 404. Dépôts publics : chaque carte doit y mener.
    if (reposPublic && !projectsHtml.includes(repo)) fail(`projets ${locale} sans ${repo}`);
    if (!reposPublic && projectsHtml.includes(repo)) fail(`projets ${locale} lie un dépôt privé : ${repo}`);
  }
  const progress = { fr: 'En cours', en: 'In progress', zh: '进行中' }[locale];
  if (!projectsHtml.includes(progress)) fail(`projets ${locale} sans badge ${progress}`);
  if (!reposPublic) {
    const priv = { fr: 'privé', en: 'private', zh: '私有' }[locale];
    if (!projectsHtml.includes(priv)) fail(`projets ${locale} sans mention « ${priv} »`);
  }
  if (!contactHtml.includes('https://github.com/thorfinn2')) fail(`contact ${locale} sans GitHub`);
  if (contactEmail) {
    if (!contactHtml.includes(contactEmail)) fail(`contact ${locale} sans ${contactEmail}`);
  } else if (email.test(contactHtml)) {
    fail(`la page contact ${locale} expose une adresse électronique`);
  }
}

// 404 : un seul fichier (GitHub Pages), trilingue, non indexé.
const notFound = read(path.join(dist, '404.html'));
if (!notFound.includes('noindex')) fail('404 sans noindex');
if (!notFound.includes('lang="en"') || !notFound.includes('lang="zh-Hans"')) fail('404 sans blocs en et zh');
for (const text of ['Page introuvable', 'Page not found', '页面未找到']) {
  if (!notFound.includes(text)) fail(`404 sans « ${text} »`);
}

const postPages = [];
for (const locale of Object.keys(locales)) {
  const blogDir = path.join(dist, ...(locales[locale].prefix ? [locales[locale].prefix.slice(1)] : []), 'blog');
  for (const entry of fs.existsSync(blogDir) ? fs.readdirSync(blogDir, { withFileTypes: true }) : []) {
    if (!entry.isDirectory()) continue;
    postPages.push({ locale, slug: entry.name, file: path.join(blogDir, entry.name, 'index.html') });
  }
}

// Plan du site : les trois langues.
const sitemapFiles = walk(dist).filter((file) => /sitemap-\d+\.xml$/.test(file));
const sitemap = sitemapFiles.map(read).join('\n');
for (const route of Object.keys(routes)) {
  for (const code of Object.keys(locales)) {
    if (!sitemap.includes(`<loc>${origin}${urlPath(code, route)}</loc>`)) fail(`sitemap sans ${urlPath(code, route)}`);
  }
}
for (const { locale, slug } of postPages) {
  if (!sitemap.includes(`<loc>${origin}${locales[locale].prefix}/blog/${slug}/</loc>`)) fail(`sitemap sans la note ${locale}/${slug}`);
}
if (/\/404/.test(sitemap)) fail('sitemap contient la 404');

// Notes du blog : chaque note existe dans les trois langues, reliées entre elles.
for (const locale of Object.keys(locales)) {
  const count = postPages.filter((page) => page.locale === locale).length;
  if (count < 2) fail(`blog ${locale} : ${count} note(s), 2 attendues`);
}
for (const { locale, slug, file } of postPages) {
  const html = read(file);
  const meta = locales[locale];
  const where = `${meta.prefix}/blog/${slug}/`;
  if (!html.includes(`<html lang="${meta.lang}"`)) fail(`${where} : lang attendu ${meta.lang}`);
  if (!html.includes(`<link rel="canonical" href="${origin}${where}"`)) fail(`${where} : canonical inattendu`);
  if (!html.includes(`<meta property="og:locale" content="${meta.og}"`)) fail(`${where} : og:locale attendu ${meta.og}`);
  if (/class="lang-tag"/.test(html)) fail(`${where} : repère « FR » résiduel`);
  for (const code of Object.keys(locales)) {
    const alt = html.match(new RegExp(`<link rel="alternate" hreflang="${locales[code].lang}" href="${origin}([^"]+)"`))?.[1];
    if (!alt) {
      fail(`${where} : hreflang ${locales[code].lang} manquant`);
      continue;
    }
    if (!fs.existsSync(fileOf(alt))) fail(`${where} : hreflang ${code} vers une page absente (${alt})`);
    if (code === locale && alt !== where) fail(`${where} : hreflang de sa propre langue inattendu (${alt})`);
    const link = [...html.matchAll(/<a\b[^>]*data-lang-switch="(fr|en|zh)"[^>]*>/g)]
      .map((m) => m[0])
      .find((tag) => tag.includes(`data-lang-switch="${code}"`));
    if (!link || attr(link, 'href') !== alt) fail(`${where} : lien ${code} du sélecteur différent de hreflang`);
  }
  if (!html.includes(`hreflang="x-default" href="${origin}`)) fail(`${where} : hreflang x-default manquant`);
  const body = html.replace(/<head>[\s\S]*<\/head>/, '');
  if (locale === 'zh' && !/<h1[^>]*>[^<]*[\u4e00-\u9fff]/.test(body)) fail(`${where} : titre non chinois`);
  // Hors /zh/, aucun caractère chinois dans le contenu (le libellé « 中文 » du sélecteur et les aria-label sont exclus).
  const visible = body
    .replace(/<(?:style|script)[\s\S]*?<\/(?:style|script)>/g, '')
    .replace(/aria-label="[^"]*"/g, '')
    .replace(/<div class="lang-switch"[\s\S]*?<\/div>/, '');
  if (locale !== 'zh' && cjk.test(visible)) fail(`${where} : texte chinois hors /zh/`);
  if (locale !== 'fr' && /Objectif|Énoncé|Modèle de note|Corrigé/.test(body)) fail(`${where} : texte français dans la version ${locale}`);
  if (!/class="note"/.test(html)) fail(`${where} : bandeau « modèle » absent`);
}

// Flux RSS : un par langue, avec la bonne <language> et des liens vers les notes de la même langue.
const rssExpect = { fr: ['/rss.xml', 'fr-FR', '/blog/'], en: ['/en/rss.xml', 'en', '/en/blog/'], zh: ['/zh/rss.xml', 'zh-CN', '/zh/blog/'] };
for (const [locale, [file, language, prefix]] of Object.entries(rssExpect)) {
  const target = path.join(dist, ...file.split('/').filter(Boolean));
  if (!fs.existsSync(target)) {
    fail(`flux RSS manquant : ${file}`);
    continue;
  }
  const xml = read(target);
  if (!xml.includes(`<language>${language}</language>`)) fail(`${file} : language ${language} attendu`);
  const links = [...xml.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>/g)].map((m) => m[1]);
  if (links.length < 2) fail(`${file} : moins de 2 articles`);
  for (const link of links) {
    if (!link.startsWith(`${origin}${prefix}`)) fail(`${file} : lien hors langue ${locale} (${link})`);
  }
}

// Script de langue : petit, local, sans réseau.
const langJsPath = path.join(dist, 'lang.js');
if (!fs.existsSync(langJsPath)) {
  fail('lang.js absent du build');
} else {
  const langJs = read(langJsPath);
  if (Buffer.byteLength(langJs) > 4096) fail('lang.js dépasse 4 Ko');
  for (const needle of ['navigator.languages', 'localStorage', 'location.replace', 'data-lang-switch']) {
    if (!langJs.includes(needle)) fail(`lang.js sans ${needle}`);
  }
  if (/fetch\(|XMLHttpRequest|WebSocket|sendBeacon|eval\(|new Function|document\.write|document\.cookie|https?:\/\//.test(langJs)) {
    fail('lang.js : appel réseau, cookie ou code dynamique interdit');
  }
}

const blogPosts = walk(path.join(dist, 'blog')).filter(
  (file) => file.endsWith(`${path.sep}index.html`) && path.dirname(file) !== path.join(dist, 'blog'),
);
if (blogPosts.length < 2) fail(`il faut au moins 2 notes, trouvé ${blogPosts.length}`);

const scriptTag = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
for (const file of htmlFiles) {
  const html = read(file);
  const rel = path.relative(dist, file).replaceAll('\\', '/');
  const htmlForBan = contactEmail
    ? html.replaceAll(`mailto:${contactEmail}`, '').replaceAll(contactEmail, '')
    : html;
  if (banned.test(htmlForBan)) fail(`${rel} contient un script, un pisteur ou une URL interdite`);
  if (email.test(htmlForBan)) fail(`${rel} expose une adresse électronique inattendue`);
  if (!/http-equiv="Content-Security-Policy"/i.test(html)) fail(`${rel} sans CSP`);
  if (!html.includes('name="referrer" content="no-referrer"')) fail(`${rel} sans referrer`);
  if (!html.includes("script-src 'self'")) fail(`${rel} CSP sans script-src 'self'`);
  // Exactement un script : <script src="/lang.js" defer>, sans code inline.
  const scripts = [...html.matchAll(scriptTag)];
  if (scripts.length !== 1) fail(`${rel} : ${scripts.length} balises script (1 attendue)`);
  for (const [, attrs, content] of scripts) {
    if (content.trim() !== '' || !/\bsrc="\/lang\.js"/.test(attrs)) {
      fail(`${rel} : script inattendu`);
    }
  }
  if (!reposPublic && /github\.com\/thorfinn2\/voidlark-/.test(html)) {
    fail(`${rel} lie un dépôt GitHub privé`);
  }
  const inEnglish = rel.startsWith('en/');
  const inChinese = rel.startsWith('zh/');
  const expectedLang = inEnglish ? 'en' : inChinese ? 'zh-Hans' : 'fr';
  if (!html.includes(`<html lang="${expectedLang}"`)) fail(`${rel} lang inattendu`);
  for (const match of html.matchAll(/\b(?:href|src)="(https?:\/\/[^"]+)"/gi)) {
    const host = new URL(match[1]).host;
    if (!allowedHosts.has(host)) fail(`${rel} lien externe non prévu : ${host}`);
  }
}

const secretScanRoots = ['src', 'public', 'docs', 'scripts', '.github'];
const secretPattern = /ghp_|github_pat_|AKIA|BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY|x-access-token/i;
for (const folder of secretScanRoots) {
  for (const file of walk(path.join(root, folder))) {
    if (file.endsWith(`${path.sep}verify-build.mjs`)) continue;
    if (secretPattern.test(read(file))) fail(`secret potentiel dans ${path.relative(root, file)}`);
  }
}
for (const file of ['README.md', 'SECURITY.md', 'astro.config.mjs', 'package.json']) {
  if (secretPattern.test(read(path.join(root, file)))) fail(`secret potentiel dans ${file}`);
}

if (failures.length > 0) {
  console.error(failures.map((item) => `- ${item}`).join('\n'));
  process.exit(1);
}

console.log(
  `Vérification OK (${htmlFiles.length} pages HTML, 3 langues : fr, en, zh ; ${blogPosts.length} notes).`,
);
