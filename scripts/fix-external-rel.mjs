import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (entry.name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

for (const file of walk(dist)) {
  const html = fs.readFileSync(file, 'utf8');
  const next = html.replace(/<a\b([^>]*?)href="(https?:\/\/[^"]+)"([^>]*)>/gi, (_full, before, href, after) => {
    const attrs = `${before}href="${href}"${after}`;
    if (/\brel="[^"]*"/.test(attrs)) {
      return `<a${attrs.replace(/\brel="[^"]*"/, 'rel="noopener noreferrer"')}>`;
    }
    return `<a${before}href="${href}" rel="noopener noreferrer"${after}>`;
  });
  if (next !== html) fs.writeFileSync(file, next);
}
