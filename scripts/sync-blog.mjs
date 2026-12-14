import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_ORIGIN = 'https://www.seoexpertkathmandu.com';
const DEFAULT_IMAGE = '/assets/blog/default-cover.png';

const decodeHtml = str => String(str || '')
  .replace(/&amp;/g, '&')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'")
  .replace(/&mdash;/g, '—')
  .replace(/&ndash;/g, '–')
  .replace(/&middot;/g, '·')
  .replace(/&nbsp;/g, ' ');

const escHtml = str => String(str || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const slugify = str => String(str || '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '') || 'notes';

function parseMetaTags(html) {
  const map = new Map();
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const attrs = {};
    const attrRe = /([a-zA-Z0-9:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    let m;
    while ((m = attrRe.exec(tag))) {
      attrs[m[1].toLowerCase()] = decodeHtml(m[2] ?? m[3] ?? '');
    }
    const key = (attrs.name || attrs.property || '').toLowerCase();
    if (key && attrs.content !== undefined && !map.has(key)) {
      map.set(key, attrs.content.trim());
    }
  }
  return map;
}

function stripTags(html) {
  return decodeHtml(String(html || '').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function computeReadMinutes(html) {
  const articleMatch = html.match(/<article\b[^>]*class="[^"]*\bbp-article\b[^"]*"[^>]*>([\s\S]*?)<\/article>/i);
  let body;
  if (articleMatch) {
    body = articleMatch[1]
      .replace(/<nav\b[^>]*class="[^"]*\bbp-toc\b[^"]*"[^>]*>[\s\S]*?<\/nav>/gi, ' ')
      .replace(/<details\b[^>]*class="[^"]*\bbp-toc-mobile\b[^"]*"[^>]*>[\s\S]*?<\/details>/gi, ' ')
      .replace(/<aside\b[^>]*class="[^"]*\bbp-author-card\b[^"]*"[^>]*>[\s\S]*?<\/aside>/gi, ' ')
      .split(/<(?:section|div)\b[^>]*class="[^"]*\b(?:bp-inline-cta|bp-share-bar|bp-back-row)\b/i)[0];
  } else {
    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    body = (mainMatch ? mainMatch[1] : html).replace(/<div class="cta">[\s\S]*?<\/div>/gi, ' ');
  }
  const words = stripTags(body).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

function formatDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return '';
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d} ${months[m - 1]} ${y}`;
}

function resolveCoverImage(rawImage, slug, root) {
  let candidate = (rawImage || '').trim();
  if (candidate.startsWith(SITE_ORIGIN)) {
    candidate = candidate.slice(SITE_ORIGIN.length);
  }
  if (!candidate.startsWith('/')) {
    candidate = `/assets/blog/${slug}.png`;
  }
  const diskPath = path.join(root, candidate.replace(/^\/+/, ''));
  if (fsSync.existsSync(diskPath) && fsSync.statSync(diskPath).isFile()) {
    return candidate;
  }
  const slugPng = `/assets/blog/${slug}.png`;
  if (fsSync.existsSync(path.join(root, slugPng.slice(1)))) {
    return slugPng;
  }
  return DEFAULT_IMAGE;
}

function replaceMarkedBlock(source, marker, replacement, eol) {
  const startTag = `<!-- BLOG:${marker}:START -->`;
  const endTag = `<!-- BLOG:${marker}:END -->`;
  const startIdx = source.indexOf(startTag);
  const endIdx = source.indexOf(endTag);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing or malformed marker block: ${marker}`);
  }
  const lineStart = source.lastIndexOf('\n', startIdx);
  const indent = lineStart === -1 ? '' : source.slice(lineStart + 1, startIdx).replace(/[^\t ]/g, '');
  return (
    source.slice(0, startIdx + startTag.length) +
    eol +
    replacement +
    eol +
    indent +
    source.slice(endIdx)
  );
}

async function loadPublishedPosts(root) {
  const blogDir = path.join(root, 'blog');
  const entries = await fs.readdir(blogDir, { withFileTypes: true });
  const posts = [];

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('_') || entry.name.startsWith('.')) continue;
    const htmlPath = path.join(blogDir, entry.name, 'index.html');
    if (!fsSync.existsSync(htmlPath)) continue;

    const html = await fs.readFile(htmlPath, 'utf8');
    const meta = parseMetaTags(html);
    const robots = meta.get('robots') || '';
    if (/\bnoindex\b/i.test(robots)) continue;

    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const title = meta.get('og:title') || (h1Match ? stripTags(h1Match[1]) : entry.name);
    const summary = meta.get('blog:summary') || meta.get('description') || '';
    const category = meta.get('article:section') || 'SEO Notes';
    const figMatch = html.match(/<div class="figure">[\s\S]*?<b>([\s\S]*?)<\/b>/i);
    const framework = meta.get('blog:framework') || (figMatch ? stripTags(figMatch[1]) : '');
    const modifiedTime = meta.get('article:modified_time') || '';
    const publishedTime = meta.get('article:published_time') || '';
    const dateIso = modifiedTime || publishedTime;
    const formattedDate = modifiedTime
      ? (formatDate(modifiedTime) ? `Updated ${formatDate(modifiedTime)}` : '')
      : formatDate(publishedTime);
    const orderRaw = meta.get('blog:order');
    const order = orderRaw !== undefined && /^-?\d+$/.test(orderRaw) ? Number(orderRaw) : 0;
    const featured = (meta.get('blog:featured') || '').toLowerCase() === 'true';
    const image = resolveCoverImage(meta.get('og:image'), entry.name, root);
    const imageAlt = meta.get('og:image:alt') || title;
    const readMinutes = computeReadMinutes(html);
    const url = `/blog/${entry.name}/`;
    const searchText = [title, summary, category, framework].filter(Boolean).join(' ').toLowerCase();

    posts.push({
      slug: entry.name,
      url,
      canonicalUrl: `${SITE_ORIGIN}${url}`,
      title,
      summary,
      category,
      categorySlug: slugify(category),
      framework,
      publishedTime,
      modifiedTime,
      dateIso,
      formattedDate,
      order,
      featured,
      image,
      imageAlt,
      readMinutes,
      searchText
    });
  }

  posts.sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    if (a.dateIso !== b.dateIso) return b.dateIso.localeCompare(a.dateIso);
    return a.slug.localeCompare(b.slug);
  });

  return posts;
}

function buildCategories(posts) {
  const bySlug = new Map();
  for (const post of posts) {
    const existing = bySlug.get(post.categorySlug);
    if (existing) {
      existing.count++;
    } else {
      bySlug.set(post.categorySlug, {
        name: post.category,
        slug: post.categorySlug,
        count: 1
      });
    }
  }
  return [...bySlug.values()];
}

function renderStats(posts, categories, eol) {
  const mins = posts.map(p => p.readMinutes);
  const minRead = mins.length ? Math.min(...mins) : 0;
  const maxRead = mins.length ? Math.max(...mins) : 0;
  const readRange = minRead === maxRead ? `${minRead} min` : `${minRead}–${maxRead} min`;
  const subjectNames = categories.map(c => escHtml(c.name)).join(' · ');
  const subjectCountLabel = categories.length === 1 ? 'One subject so far' : `${categories.length} subjects covered`;

  return [
    `          <ul class="blog-stats" aria-label="Index summary">`,
    `            <li><strong>${categories.length}</strong><span>Subjects</span></li>`,
    `            <li><strong>${posts.length}</strong><span>Published notes</span></li>`,
    `            <li><strong>${readRange}</strong><span>Per note</span></li>`,
    `          </ul>`,
    ``,
    `          <div class="blog-scope-note">`,
    `            <b>${subjectCountLabel}</b>`,
    `            <span>${subjectNames}</span>`,
    `          </div>`
  ].join(eol);
}

function renderFilters(posts, categories, eol) {
  const pills = [
    `        <button class="blog-filter-btn" type="button" data-filter="all" aria-pressed="true">All posts (${posts.length})</button>`,
    ...categories.map(
      c => `        <button class="blog-filter-btn" type="button" data-filter="${escHtml(c.slug)}" aria-pressed="false">${escHtml(c.name)} (${c.count})</button>`
    )
  ];
  return pills.join(eol);
}

function renderFeatured(post, eol) {
  if (!post) return '';
  const dateHtml = post.formattedDate
    ? `<time class="blog-meta-date" datetime="${escHtml(post.dateIso)}">${escHtml(post.formattedDate)}</time>`
    : '';
  return [
    `      <article class="blog-featured" data-category="${escHtml(post.categorySlug)}" data-search="${escHtml(post.searchText)}">`,
    `        <div class="blog-featured-media">`,
    `          <img src="${escHtml(post.image)}" width="1200" height="675" alt="${escHtml(post.imageAlt)}" fetchpriority="high" decoding="async">`,
    `        </div>`,
    `        <div class="blog-featured-body">`,
    `          <div class="blog-card-meta">`,
    `            <span class="blog-cat-pill">${escHtml(post.category)}</span>`,
    `            <span class="blog-card-time">${post.readMinutes} min read</span>`,
    ...(dateHtml ? [`            ${dateHtml}`] : []),
    `          </div>`,
    `          <h2 class="blog-featured-title"><a href="${escHtml(post.url)}">${escHtml(post.title)}</a></h2>`,
    `          <p class="blog-featured-desc">${escHtml(post.summary)}</p>`,
    `          <div class="blog-card-foot">`,
    `            <span class="blog-card-framework">${escHtml(post.framework || post.category)}</span>`,
    `            <span class="blog-card-read" aria-hidden="true">Read article <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span>`,
    `          </div>`,
    `        </div>`,
    `      </article>`
  ].join(eol);
}

function renderGrid(posts, eol) {
  const cards = posts.map(post => {
    const dateHtml = post.formattedDate
      ? `<time class="blog-meta-date" datetime="${escHtml(post.dateIso)}">${escHtml(post.formattedDate)}</time>`
      : '';
    return [
      `        <li class="blog-card" data-category="${escHtml(post.categorySlug)}" data-search="${escHtml(post.searchText)}">`,
      `          <div class="blog-card-media">`,
      `            <img src="${escHtml(post.image)}" width="1200" height="675" alt="${escHtml(post.imageAlt)}" loading="lazy" decoding="async">`,
      `          </div>`,
      `          <div class="blog-card-body">`,
      `            <div class="blog-card-meta">`,
      `              <span class="blog-cat-pill">${escHtml(post.category)}</span>`,
      `              <span class="blog-card-time">${post.readMinutes} min read</span>`,
      ...(dateHtml ? [`              ${dateHtml}`] : []),
      `            </div>`,
      `            <h3 class="blog-card-title"><a href="${escHtml(post.url)}">${escHtml(post.title)}</a></h3>`,
      `            <p class="blog-card-desc">${escHtml(post.summary)}</p>`,
      `            <div class="blog-card-foot">`,
      `              <span class="blog-card-framework">${escHtml(post.framework || post.category)}</span>`,
      `              <span class="blog-card-read" aria-hidden="true">Read note <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span>`,
      `            </div>`,
      `          </div>`,
      `        </li>`
    ].join(eol);
  });

  return [
    `      <ol class="blog-grid" aria-label="Published SEO notes">`,
    ...cards,
    `      </ol>`
  ].join(eol);
}

function renderSchema(posts) {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_ORIGIN}/blog/#webpage`,
        url: `${SITE_ORIGIN}/blog/`,
        name: 'SEO Writing | Bishal Oli, Kathmandu',
        description: 'Notes on SEO for Nepali websites, organised by subject rather than by date.',
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        inLanguage: 'en-NP',
        breadcrumb: { '@id': `${SITE_ORIGIN}/blog/#breadcrumb` },
        mainEntity: { '@id': `${SITE_ORIGIN}/blog/#blog` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_ORIGIN}${DEFAULT_IMAGE}`,
          width: 1200,
          height: 675
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_ORIGIN}/blog/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Writing' }
        ]
      },
      {
        '@type': 'Blog',
        '@id': `${SITE_ORIGIN}/blog/#blog`,
        url: `${SITE_ORIGIN}/blog/`,
        name: 'Notes on SEO for Nepali websites',
        description: 'Notes on SEO for Nepali websites, organised by subject rather than by date.',
        inLanguage: 'en-NP',
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        mainEntityOfPage: { '@id': `${SITE_ORIGIN}/blog/#webpage` },
        author: { '@id': `${SITE_ORIGIN}/#person` },
        publisher: { '@id': `${SITE_ORIGIN}/#person` },
        blogPost: posts.map(p => ({
          '@type': 'BlogPosting',
          '@id': `${p.canonicalUrl}#article`,
          url: p.canonicalUrl
        }))
      }
    ]
  };
  return `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n</script>`;
}

async function updateSitemapFile(root, posts) {
  const sitemapPath = path.join(root, 'sitemap.xml');
  if (!fsSync.existsSync(sitemapPath)) return 0;

  let xml = await fs.readFile(sitemapPath, 'utf8');
  const eol = xml.includes('\r\n') ? '\r\n' : '\n';
  const missing = posts.filter(p => !xml.includes(`<loc>${p.canonicalUrl}</loc>`));
  if (!missing.length) return 0;

  const blocks = missing.map(p => {
    const lines = [
      `  <url>`,
      `    <loc>${p.canonicalUrl}</loc>`
    ];
    if (p.dateIso) {
      lines.push(`    <lastmod>${p.dateIso}</lastmod>`);
    }
    lines.push(`    <priority>0.4</priority>`, `  </url>`);
    return lines.join(eol);
  });

  xml = xml.replace(/<\/urlset>/, `${blocks.join(eol)}${eol}${eol}</urlset>`);
  await fs.writeFile(sitemapPath, xml, 'utf8');
  return missing.length;
}

export async function syncBlog({ root, updateSitemap = true } = {}) {
  const siteRoot = root || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const indexPath = path.join(siteRoot, 'blog', 'index.html');
  const posts = await loadPublishedPosts(siteRoot);
  const categories = buildCategories(posts);

  const featuredPost = posts.find(p => p.featured) || posts[0] || null;
  const gridPosts = featuredPost ? posts.filter(p => p.slug !== featuredPost.slug) : [];

  let indexHtml = await fs.readFile(indexPath, 'utf8');
  const eol = indexHtml.includes('\r\n') ? '\r\n' : '\n';

  indexHtml = replaceMarkedBlock(indexHtml, 'STATS', renderStats(posts, categories, eol), eol);
  indexHtml = replaceMarkedBlock(indexHtml, 'FILTERS', renderFilters(posts, categories, eol), eol);
  indexHtml = replaceMarkedBlock(indexHtml, 'FEATURED', renderFeatured(featuredPost, eol), eol);
  indexHtml = replaceMarkedBlock(indexHtml, 'GRID', renderGrid(gridPosts, eol), eol);
  indexHtml = replaceMarkedBlock(indexHtml, 'SCHEMA', renderSchema(posts), eol);

  await fs.writeFile(indexPath, indexHtml, 'utf8');

  let sitemapAdded = 0;
  if (updateSitemap) {
    sitemapAdded = await updateSitemapFile(siteRoot, posts);
  }

  return {
    posts: posts.length,
    categories: categories.length,
    featured: featuredPost ? featuredPost.slug : null,
    sitemapAdded
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const res = await syncBlog({ updateSitemap: !process.argv.includes('--no-sitemap') });
  console.log(JSON.stringify(res, null, 2));
}
