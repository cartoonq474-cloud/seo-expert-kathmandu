import { execFileSync } from 'node:child_process';
import { mkdir, rm, readFile, writeFile, copyFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { syncBlog } from './sync-blog.mjs';
import { syncChrome } from './sync-chrome.mjs';

// Build a separate client preview; production URLs and local source stay intact.
const root = fileURLToPath(new URL('../', import.meta.url));
await syncBlog({ root, updateSitemap: false });
await syncChrome({ root });
const output = path.join(root, '_site');
const base = '/seo-expert-kathmandu';
const prefix = value => value.startsWith('/') && !value.startsWith('//')
  ? `${base}${value}` : value;
const htmlUrls = text => text.replace(
  /\b(href|src|action|poster|data-lightbox-src)=(['"])(\/[^'"\s]*)\2/gi,
  (_, attr, quote, url) => `${attr}=${quote}${prefix(url)}${quote}`
).replace(/\bsrcset=(['"])(.*?)\1/gi, (_, quote, value) =>
  `srcset=${quote}${value.replace(/(^|,\s*)(\/[^\s,]+)/g, (_, sep, url) => sep + prefix(url))}${quote}`);
const cssUrls = text => text.replace(/url\(\s*(['"]?)(\/[^)'"\s]*)\1\s*\)/gi,
  (_, quote, url) => `url(${quote}${prefix(url)}${quote})`);
const previewHtml = text => htmlUrls(text)
  .replace(/<meta\b[^>]*\bname=['"](?:robots|googlebot|bingbot)['"][^>]*>\s*/gi, '')
  .replace(/<head\b[^>]*>/i, '$&\n<meta name="robots" content="noindex, nofollow">');

assert.equal(prefix('/about/#bio'), `${base}/about/#bio`);
assert.equal(prefix('//example.com/image.png'), '//example.com/image.png');
assert.equal(htmlUrls('<a href="/">'), `<a href="${base}/">`);
assert.equal(htmlUrls('<button data-lightbox-src="/assets/a.png">'), `<button data-lightbox-src="${base}/assets/a.png">`);
assert.equal(cssUrls('url("/assets/font.woff2")'), `url("${base}/assets/font.woff2")`);
assert.equal((previewHtml('<head><meta name="robots" content="index, follow">').match(/name="robots"/g) || []).length, 1);

const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
const files = tracked.filter(file =>
  !file.startsWith('includes/') &&
  !path.basename(file).startsWith('_') && (
    file.endsWith('.html') ||
    (file.startsWith('assets/') && /\.(css|js|svg|png|jpe?g|webp|gif|ico|woff2?|mp4|webm|pdf)$/i.test(file)) ||
    /^assets\/fonts\/.*-OFL\.txt$/.test(file)
  )
);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of files) {
  const destination = path.join(output, file);
  await mkdir(path.dirname(destination), { recursive: true });
  if (/\.(html|css|js|svg)$/.test(file)) {
    let text = await readFile(path.join(root, file), 'utf8');
    if (file.endsWith('.html')) text = previewHtml(text);
    if (file.endsWith('.css')) text = cssUrls(text);
    // Current scripts have no root-relative asset literals; support future ones.
    if (file.endsWith('.js')) text = text.replace(/(['"`])(\/assets\/[^'"`]+)\1/g,
      (_, quote, url) => `${quote}${prefix(url)}${quote}`);
    await writeFile(destination, text);
  } else await copyFile(path.join(root, file), destination);
}
await writeFile(path.join(output, '.nojekyll'), '');
// Crawlers must be able to read HTML to see its noindex directive.
await writeFile(path.join(output, 'robots.txt'), 'User-agent: *\nAllow: /\n# Client preview: every HTML page has noindex, nofollow.\n');

let references = 0;
for (const file of files.filter(file => /\.(html|css)$/.test(file))) {
  const text = await readFile(path.join(output, file), 'utf8');
  if (file.endsWith('.html')) assert.match(text, /name="robots" content="noindex, nofollow"/);
  const urls = file.endsWith('.html')
    ? [...text.matchAll(/\b(?:href|src|poster|data-lightbox-src)=["']([^"']+)["']/g)].map(match => match[1])
    : [...text.matchAll(/url\(\s*["']?([^)'"\s]+)/g)].map(match => match[1]);
  for (const url of urls) {
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    assert.ok(url.startsWith(`${base}/`), `Unprefixed URL in ${file}: ${url}`);
    const local = decodeURIComponent(url.slice(base.length).split(/[?#]/)[0]);
    const target = path.join(output, local, local.endsWith('/') ? 'index.html' : '');
    assert.ok((await stat(target)).isFile(), `Missing target in ${file}: ${url}`);
    references++;
  }
}
console.log(`Built ${files.filter(file => file.endsWith('.html')).length} preview pages; verified ${references} internal references. Output: ${output}`);
