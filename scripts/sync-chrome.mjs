import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SERVICE_ROUTES = new Set([
  '/seo-audit/',
  '/local-seo/',
  '/technical-seo/',
  '/content-seo/',
  '/ecommerce-seo/',
  '/link-building/',
  '/ai-search-visibility/',
  '/seo-training/'
]);

const NAV_ROUTES = new Set([
  '/case-studies/',
  '/reviews/',
  '/pricing/',
  '/about/',
  '/contact/'
]);

const HEADER_START = '<!-- SITE:HEADER:START -->';
const HEADER_END = '<!-- SITE:HEADER:END -->';
const FOOTER_START = '<!-- SITE:FOOTER:START -->';
const FOOTER_END = '<!-- SITE:FOOTER:END -->';

async function collectHtmlFiles(dir, prefix = '/') {
  const out = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name === '_site' || entry.name === 'includes') {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...await collectHtmlFiles(full, `${prefix}${entry.name}/`));
    } else if (entry.name === 'index.html') {
      out.push({ route: prefix, file: full, rel: path.relative(dir, full) });
    } else if (prefix === '/blog/' && entry.name === '_template.html') {
      out.push({ route: '/blog/_template.html', file: full, rel: 'blog/_template.html' });
    }
  }
  return out;
}

function getActiveHrefs(route) {
  let headerHref = null;
  if (route === '/') headerHref = '/';
  else if (SERVICE_ROUTES.has(route)) headerHref = '/#services';
  else if (NAV_ROUTES.has(route)) headerHref = route;

  let footerHref = null;
  if (SERVICE_ROUTES.has(route) || NAV_ROUTES.has(route) || route === '/blog/') {
    footerHref = route;
  }
  return { headerHref, footerHref };
}

function markActiveLink(block, activeHref, scopeSelectorRe) {
  if (!activeHref) return block;
  const escaped = activeHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return block.replace(scopeSelectorRe, section =>
    section.replace(
      new RegExp(`<a\\b([^>]*\\bhref="${escaped}"[^>]*)>`, 'i'),
      (_, attrs) => `<a${attrs.replace(/\s+aria-current="page"/i, '')} aria-current="page">`
    )
  );
}

function ensureChromeAssets(html, eol) {
  const linkTag = '<link rel="stylesheet" href="/assets/site-chrome.css">';
  const scriptTag = '<script src="/assets/site-chrome.js" defer></script>';
  let cleaned = html
    .replace(/[ \t]*<link\b[^>]*\bhref="\/assets\/site-chrome\.css"[^>]*>\r?\n?/gi, '')
    .replace(/[ \t]*<script\b[^>]*\bsrc="\/assets\/site-chrome\.js"[^>]*>\s*<\/script>\r?\n?/gi, '');
  const matches = [...cleaned.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/gi)];
  if (matches.length > 0) {
    const last = matches[matches.length - 1];
    const insertAt = last.index + last[0].length;
    cleaned = cleaned.slice(0, insertAt) + eol + linkTag + eol + scriptTag + cleaned.slice(insertAt);
  } else {
    cleaned = cleaned.replace(/<\/head>/i, `${linkTag}${eol}${scriptTag}${eol}</head>`);
  }
  return cleaned;
}

function replaceBlock(html, startMarker, endMarker, fallbackRe, replacement, eol, fileLabel) {
  const wrapped = `${startMarker}${eol}${replacement.trim()}${eol}${endMarker}`;
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    return html.slice(0, startIdx) + wrapped + html.slice(endIdx + endMarker.length);
  }
  if (!fallbackRe.test(html)) {
    throw new Error(`Could not locate ${startMarker} or fallback tag in ${fileLabel}`);
  }
  return html.replace(fallbackRe, wrapped);
}

export async function syncChrome({ root = fileURLToPath(new URL('../', import.meta.url)), checkOnly = false } = {}) {
  const headerTpl = await fs.readFile(path.join(root, 'includes/header.html'), 'utf8');
  const footerTpl = await fs.readFile(path.join(root, 'includes/footer.html'), 'utf8');
  const entries = (await collectHtmlFiles(root)).sort((a, b) => a.route.localeCompare(b.route));

  const drifted = [];
  let updated = 0;

  for (const { route, file } of entries) {
    const original = await fs.readFile(file, 'utf8');
    const eol = original.includes('\r\n') ? '\r\n' : '\n';
    const { headerHref, footerHref } = getActiveHrefs(route);

    const renderedHeader = markActiveLink(
      headerTpl.replace(/\r?\n/g, eol),
      headerHref,
      /<nav\b[^>]*\bclass="main-nav"[^>]*>[\s\S]*?<\/nav>/i
    );
    const renderedFooter = markActiveLink(
      footerTpl.replace(/\r?\n/g, eol),
      footerHref,
      /<ul\b[^>]*\bclass="footer-links"[^>]*>[\s\S]*?<\/ul>/gi
    );

    let next = ensureChromeAssets(original, eol);
    next = replaceBlock(
      next,
      HEADER_START,
      HEADER_END,
      /<div class="contact-strip">[\s\S]*?<\/header>/i,
      renderedHeader,
      eol,
      route
    );
    next = replaceBlock(
      next,
      FOOTER_START,
      FOOTER_END,
      /<footer class="site-footer">[\s\S]*?<\/footer>/i,
      renderedFooter,
      eol,
      route
    );

    if (next !== original) {
      if (checkOnly) {
        drifted.push(route);
      } else {
        await fs.writeFile(file, next, 'utf8');
        updated++;
      }
    }
  }

  return { total: entries.length, updated, drifted };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const checkOnly = process.argv.includes('--check');
  const res = await syncChrome({ checkOnly });
  if (checkOnly && res.drifted.length > 0) {
    console.error(`Header/footer drift detected in ${res.drifted.length} file(s): ${res.drifted.join(', ')}`);
    process.exitCode = 1;
  } else {
    console.log(checkOnly
      ? `Chrome in sync across all ${res.total} files.`
      : `Synced header & footer across ${res.total} files (${res.updated} updated).`);
  }
}
