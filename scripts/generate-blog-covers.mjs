import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('C:/Users/ASUS/AppData/Local/npm-cache/_npx/702923228c2ce1e6/node_modules/puppeteer-core');
const sharp = require('C:/Users/ASUS/AppData/Local/npm-cache/_npx/702923228c2ce1e6/node_modules/sharp');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'assets', 'blog');
const force = process.argv.includes('--force');

const esc = s => String(s || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const PRESETS = {
  'traffic-but-no-enquiries': {
    theme: 'sage',
    section: 'Diagnosing a site',
    title: 'Why Your Website Gets Traffic But No Enquiries',
    framework: 'Four causes, one chart',
    svg: `
      <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="16" width="388" height="220" rx="18" fill="#ffffff" stroke="#c3ddd0" stroke-width="1.5"/>
        <line x1="48" y1="72" x2="372" y2="72" stroke="#edf4f0" stroke-width="1"/>
        <line x1="48" y1="120" x2="372" y2="120" stroke="#edf4f0" stroke-width="1"/>
        <line x1="48" y1="168" x2="372" y2="168" stroke="#edf4f0" stroke-width="1"/>
        <line x1="48" y1="204" x2="372" y2="204" stroke="#d4e5dd" stroke-width="1.5"/>
        <path d="M52 178 C118 164, 152 126, 214 108 C272 91, 318 66, 368 48" stroke="#1f5c4d" stroke-width="4" stroke-linecap="round"/>
        <circle cx="368" cy="48" r="6" fill="#1f5c4d"/>
        <path d="M52 192 C130 191, 220 190, 368 189" stroke="#a8112b" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>
        <circle cx="368" cy="189" r="5" fill="#a8112b"/>
        <rect x="48" y="34" width="84" height="24" rx="12" fill="#e9f5ee"/>
        <circle cx="62" cy="46" r="4" fill="#1f5c4d"/>
        <text x="72" y="50" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#1f5c4d">Traffic</text>
        <rect x="262" y="154" width="102" height="24" rx="12" fill="#fbeef0"/>
        <circle cx="276" cy="166" r="4" fill="#a8112b"/>
        <text x="286" y="170" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#a8112b">Enquiries</text>

        <rect x="16" y="254" width="88" height="68" rx="12" fill="#ffffff" stroke="#c3ddd0" stroke-width="1.5"/>
        <text x="28" y="278" font-family="Bricolage Grotesque, sans-serif" font-size="14" font-weight="700" fill="#1f5c4d">01</text>
        <text x="28" y="300" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#142f29">Queries</text>

        <rect x="116" y="254" width="88" height="68" rx="12" fill="#ffffff" stroke="#c3ddd0" stroke-width="1.5"/>
        <text x="128" y="278" font-family="Bricolage Grotesque, sans-serif" font-size="14" font-weight="700" fill="#1f5c4d">02</text>
        <text x="128" y="300" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#142f29">Page fit</text>

        <rect x="216" y="254" width="88" height="68" rx="12" fill="#ffffff" stroke="#c3ddd0" stroke-width="1.5"/>
        <text x="228" y="278" font-family="Bricolage Grotesque, sans-serif" font-size="14" font-weight="700" fill="#1f5c4d">03</text>
        <text x="228" y="300" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#142f29">Next step</text>

        <rect x="316" y="254" width="88" height="68" rx="12" fill="#ffffff" stroke="#c3ddd0" stroke-width="1.5"/>
        <text x="328" y="278" font-family="Bricolage Grotesque, sans-serif" font-size="14" font-weight="700" fill="#1f5c4d">04</text>
        <text x="328" y="300" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#142f29">Tracking</text>
      </svg>
    `
  },
  'common-seo-mistakes-nepali-websites': {
    theme: 'sage',
    section: 'Diagnosing a site',
    title: 'Common SEO Mistakes on Nepali Business Websites',
    framework: 'Nine faults, ordered by cost',
    svg: `
      <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${[
          ['01', 'Text in images', true], ['02', 'Split domains', true], ['03', 'Slow hosting', false],
          ['04', 'Language mismatch', false], ['05', 'No Maps profile', false], ['06', 'One-page site', false],
          ['07', 'Missing prices', false], ['08', 'Late seasonal', false], ['09', 'Unowned access', true]
        ].map(([num, lbl, warn], idx) => {
          const col = idx % 3, row = Math.floor(idx / 3);
          const x = 14 + col * 134, y = 20 + row * 102;
          return `
            <rect x="${x}" y="${y}" width="122" height="86" rx="14" fill="#ffffff" stroke="${warn ? '#e3b8bf' : '#c3ddd0'}" stroke-width="1.5"/>
            <text x="${x + 14}" y="${y + 28}" font-family="Bricolage Grotesque, sans-serif" font-size="15" font-weight="700" fill="${warn ? '#a8112b' : '#1f5c4d'}">${num}</text>
            <circle cx="${x + 100}" cy="${y + 23}" r="8" fill="${warn ? '#fbeef0' : '#eaf6f0'}"/>
            ${warn
              ? `<path d="M${x + 97} ${y + 20} l6 6 m0 -6 l-6 6" stroke="#a8112b" stroke-width="1.8" stroke-linecap="round"/>`
              : `<path d="M${x + 96} ${y + 23} l3 3 l5 -6" stroke="#1f5c4d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`}
            <text x="${x + 14}" y="${y + 62}" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#142f29">${lbl}</text>
          `;
        }).join('')}
      </svg>
    `
  },
  'what-seo-audit-checks': {
    theme: 'sage',
    section: 'Diagnosing a site',
    title: 'What an SEO Audit Actually Checks — And What It Can’t Tell You',
    framework: 'Four layers, in order',
    svg: `
      <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${[
          ['01', 'Discovery & Indexing', 'Can pages be found?', '#103f33', '#ffffff', '#b8dfd0'],
          ['02', 'Delivery & Speed', 'Can visitors load it cleanly?', '#1f5c4d', '#ffffff', '#cbe8dc'],
          ['03', 'Relevance & Intent', 'Does it answer the search?', '#ffffff', '#142f29', '#4d665e'],
          ['04', 'Authority & Trust', 'Do other sources vouch?', '#ffffff', '#142f29', '#4d665e']
        ].map(([num, title, sub, bg, fg, subfg], i) => {
          const y = 20 + i * 78;
          return `
            <rect x="20" y="${y}" width="380" height="64" rx="14" fill="${bg}" stroke="#b9d6c7" stroke-width="1.5"/>
            <rect x="34" y="${y + 16}" width="32" height="32" rx="9" fill="${bg === '#ffffff' ? '#eaf6f0' : 'rgba(255,255,255,0.16)'}"/>
            <text x="50" y="${y + 37}" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-size="14" font-weight="700" fill="${bg === '#ffffff' ? '#1f5c4d' : '#ffffff'}">${num}</text>
            <text x="80" y="${y + 29}" font-family="Bricolage Grotesque, sans-serif" font-size="15" font-weight="700" fill="${fg}">${title}</text>
            <text x="80" y="${y + 48}" font-family="Inter, sans-serif" font-size="12" fill="${subfg}">${sub}</text>
            <path d="M370 ${y + 26} l6 6 l-6 6" stroke="${bg === '#ffffff' ? '#1f5c4d' : '#d4efe4'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          `;
        }).join('')}
      </svg>
    `
  },
  'not-showing-google-maps-kathmandu': {
    theme: 'teal',
    section: 'Local search and Google Maps',
    title: 'Why Your Business Doesn’t Show on Google Maps in Kathmandu',
    framework: 'Start with eligibility, not ranking',
    svg: `
      <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="18" width="384" height="304" rx="20" fill="#ffffff" stroke="#b9d7ca" stroke-width="1.5"/>
        <path d="M18 96 H402 M18 192 H402 M146 18 V322 M288 18 V322" stroke="#eaf4ef" stroke-width="8"/>
        <path d="M40 280 L190 150 L360 72" stroke="#d5ebe0" stroke-width="10" stroke-linecap="round"/>
        <circle cx="210" cy="138" r="56" fill="#d4efe4" opacity="0.7"/>
        <path d="M210 64 C180 64 156 88 156 118 C156 158 210 212 210 212 C210 212 264 158 264 118 C264 88 240 64 210 64 Z" fill="#1f5c4d"/>
        <circle cx="210" cy="116" r="19" fill="#ffffff"/>
        <rect x="44" y="246" width="102" height="34" rx="17" fill="#eef7f2" stroke="#c3ddd0"/>
        <text x="95" y="267" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#1f5c4d">Verified</text>
        <rect x="159" y="246" width="102" height="34" rx="17" fill="#eef7f2" stroke="#c3ddd0"/>
        <text x="210" y="267" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#1f5c4d">Category</text>
        <rect x="274" y="246" width="102" height="34" rx="17" fill="#eef7f2" stroke="#c3ddd0"/>
        <text x="325" y="267" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#1f5c4d">No dupes</text>
      </svg>
    `
  },
  'how-kathmandu-customers-search': {
    theme: 'teal',
    section: 'Local search and Google Maps',
    title: 'How Kathmandu Customers Actually Search for Local Businesses',
    framework: 'Three keyboards, one intent',
    svg: `
      <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${[
          ['English', 'SEO expert near Lazimpat', 24],
          ['Romanized', 'Kathmandu ma best clinic', 102],
          ['Devanagari', 'काठमाडौं नजिक राम्रो सेवा', 180]
        ].map(([tag, query, y]) => `
          <rect x="20" y="${y}" width="380" height="58" rx="14" fill="#ffffff" stroke="#b9d7ca" stroke-width="1.5"/>
          <rect x="34" y="${y + 15}" width="84" height="28" rx="8" fill="#eaf6f0"/>
          <text x="76" y="${y + 33}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#1f5c4d">${tag}</text>
          <text x="134" y="${y + 34}" font-family="Inter, Nirmala UI, sans-serif" font-size="13.5" font-weight="500" fill="#142f29">${query}</text>
        `).join('')}
        <path d="M210 244 V266 M202 259 L210 267 L218 259" stroke="#1f5c4d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="76" y="274" width="268" height="48" rx="14" fill="#103f33"/>
        <text x="210" y="303" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-size="14" font-weight="700" fill="#d4efe4">One verified local entity</text>
      </svg>
    `
  },
  'how-google-ranks-local-businesses': {
    theme: 'teal',
    section: 'Local search and Google Maps',
    title: 'How Google Decides Which Local Businesses to Show',
    framework: 'Relevance · Distance · Prominence',
    svg: `
      <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${[
          ['Relevance', 'Direct profile & category control', 0.88, '#1f5c4d', 28],
          ['Distance', 'Fixed by searcher location', 0.34, '#7ba494', 132],
          ['Prominence', 'Earned via reviews & mentions', 0.72, '#299e9a', 236]
        ].map(([lbl, sub, ratio, barColor, y]) => {
          const w = Math.round(332 * ratio);
          return `
            <rect x="20" y="${y}" width="380" height="82" rx="16" fill="#ffffff" stroke="#b9d7ca" stroke-width="1.5"/>
            <text x="42" y="${y + 30}" font-family="Bricolage Grotesque, sans-serif" font-size="16" font-weight="700" fill="#142f29">${lbl}</text>
            <text x="150" y="${y + 29}" font-family="Inter, sans-serif" font-size="11.5" fill="#4d665e">${sub}</text>
            <rect x="42" y="${y + 48}" width="336" height="12" rx="6" fill="#eaf4ef"/>
            <rect x="42" y="${y + 48}" width="${w}" height="12" rx="6" fill="${barColor}"/>
          `;
        }).join('')}
      </svg>
    `
  },
  'seo-cost-nepal': {
    theme: 'emerald',
    section: 'Cost, timelines and measurement',
    title: 'How Much Does SEO Cost in Nepal?',
    framework: 'Why there is no number here',
    svg: `
      <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${[
          ['Model 01', 'Fixed Audit', 22, 22],
          ['Model 02', 'Consultation', 216, 22],
          ['Model 03', 'Monthly Retainer', 22, 134],
          ['Model 04', 'Project Scope', 216, 134]
        ].map(([tag, name, x, y]) => `
          <rect x="${x}" y="${y}" width="182" height="94" rx="16" fill="rgba(255,255,255,0.08)" stroke="rgba(212,239,228,0.28)" stroke-width="1.5"/>
          <text x="${x + 18}" y="${y + 30}" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#a3e1cb">${tag}</text>
          <text x="${x + 18}" y="${y + 56}" font-family="Bricolage Grotesque, sans-serif" font-size="16" font-weight="700" fill="#ffffff">${name}</text>
          <rect x="${x + 18}" y="${y + 70}" width="108" height="6" rx="3" fill="rgba(212,239,228,0.24)"/>
        `).join('')}
        <rect x="22" y="250" width="376" height="68" rx="16" fill="#d4efe4"/>
        <text x="42" y="280" font-family="Bricolage Grotesque, sans-serif" font-size="14.5" font-weight="700" fill="#103f33">Scope &amp; hours determine the fee</text>
        <text x="42" y="301" font-family="Inter, sans-serif" font-size="12" fill="#275447">7 questions to make any two quotes comparable</text>
      </svg>
    `
  },
  'how-long-seo-takes': {
    theme: 'emerald',
    section: 'Cost, timelines and measurement',
    title: 'How Long Does SEO Take to Work?',
    framework: 'Four clocks, not one',
    svg: `
      <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="18" width="384" height="304" rx="20" fill="rgba(255,255,255,0.07)" stroke="rgba(212,239,228,0.25)" stroke-width="1.5"/>
        ${[
          ['Indexing fixes', 'Days', 38, 92, '#a3e1cb', 52],
          ['Page experience', '28 days min', 38, 154, '#79d0b4', 120],
          ['Relevance & content', 'Weeks to months', 38, 240, '#d4efe4', 188],
          ['Prominence & links', 'Quarters', 38, 336, '#ffffff', 256]
        ].map(([lbl, time, x, w, color, y]) => `
          <text x="${x}" y="${y}" font-family="Bricolage Grotesque, sans-serif" font-size="14" font-weight="700" fill="#ffffff">${lbl}</text>
          <text x="382" y="${y}" text-anchor="end" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#a3e1cb">${time}</text>
          <rect x="${x}" y="${y + 12}" width="344" height="14" rx="7" fill="rgba(255,255,255,0.12)"/>
          <rect x="${x}" y="${y + 12}" width="${w}" height="14" rx="7" fill="${color}"/>
        `).join('')}
      </svg>
    `
  },
  'measure-seo-results': {
    theme: 'emerald',
    section: 'Cost, timelines and measurement',
    title: 'How to Measure Whether SEO Is Working',
    framework: 'Four questions, in order',
    svg: `
      <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="18" width="384" height="304" rx="20" fill="rgba(255,255,255,0.07)" stroke="rgba(212,239,228,0.25)" stroke-width="1.5"/>
        <path d="M54 214 L154 176 L254 128 L354 68" stroke="#a3e1cb" stroke-width="4" stroke-linecap="round"/>
        ${[
          [54, 214, '01', 'Eligible'],
          [154, 176, '02', 'Chosen'],
          [254, 128, '03', 'Act'],
          [354, 68, '04', 'Worth it']
        ].map(([cx, cy, num, lbl]) => `
          <circle cx="${cx}" cy="${cy}" r="16" fill="#d4efe4" stroke="#103f33" stroke-width="3"/>
          <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-size="11" font-weight="700" fill="#103f33">${num}</text>
          <rect x="${cx - 34}" y="254" width="68" height="34" rx="10" fill="rgba(255,255,255,0.12)"/>
          <text x="${cx}" y="275" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#ffffff">${lbl}</text>
        `).join('')}
      </svg>
    `
  },
  'default-cover': {
    theme: 'emerald',
    section: 'SEO Writing',
    title: 'Notes on SEO for Nepali Websites',
    framework: 'Checkable guidance, organised by subject',
    svg: `
      <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="210" cy="170" r="128" stroke="rgba(212,239,228,0.22)" stroke-width="1.5" stroke-dasharray="6 6"/>
        <circle cx="210" cy="170" r="88" stroke="rgba(212,239,228,0.35)" stroke-width="1.5"/>
        <rect x="64" y="64" width="292" height="58" rx="14" fill="rgba(255,255,255,0.1)" stroke="rgba(212,239,228,0.32)"/>
        <text x="86" y="98" font-family="Bricolage Grotesque, sans-serif" font-size="15" font-weight="700" fill="#d4efe4">01 · Diagnosing a site</text>
        <rect x="64" y="141" width="292" height="58" rx="14" fill="rgba(255,255,255,0.1)" stroke="rgba(212,239,228,0.32)"/>
        <text x="86" y="175" font-family="Bricolage Grotesque, sans-serif" font-size="15" font-weight="700" fill="#d4efe4">02 · Local search &amp; Google Maps</text>
        <rect x="64" y="218" width="292" height="58" rx="14" fill="#d4efe4"/>
        <text x="86" y="252" font-family="Bricolage Grotesque, sans-serif" font-size="15" font-weight="700" fill="#103f33">03 · Cost, timelines &amp; measurement</text>
      </svg>
    `
  }
};

function genericSvg(section) {
  return `
    <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="380" height="300" rx="22" fill="rgba(255,255,255,0.09)" stroke="rgba(212,239,228,0.3)" stroke-width="1.5"/>
      <circle cx="210" cy="150" r="82" stroke="rgba(212,239,228,0.35)" stroke-width="1.5" stroke-dasharray="6 6"/>
      <circle cx="210" cy="150" r="48" fill="#d4efe4"/>
      <path d="M192 150 l12 12 l24 -26" stroke="#103f33" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="64" y="256" width="292" height="38" rx="19" fill="rgba(255,255,255,0.14)"/>
      <text x="210" y="280" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="600" fill="#ffffff">${esc(section)}</text>
    </svg>
  `;
}

function renderHtml(spec, fontOrigin) {
  const dark = spec.theme === 'emerald';
  const bg = dark
    ? 'radial-gradient(ellipse at 85% 15%, #246854 0%, transparent 58%), linear-gradient(135deg, #0d352a 0%, #164b3d 100%)'
    : spec.theme === 'teal'
      ? 'radial-gradient(ellipse at 85% 15%, #bce6d8 0%, transparent 58%), linear-gradient(135deg, #d7f0e8 0%, #f1faf6 100%)'
      : 'radial-gradient(ellipse at 85% 15%, #cbe8da 0%, transparent 58%), linear-gradient(135deg, #e6f4ed 0%, #f7fcfa 100%)';

  const ink = dark ? '#ffffff' : '#142f29';
  const muted = dark ? '#cbe4d8' : '#3f594e';
  const badgeBg = dark ? 'rgba(212, 239, 228, 0.16)' : '#ffffff';
  const badgeBorder = dark ? 'rgba(212, 239, 228, 0.35)' : '#c1ddd0';
  const badgeText = dark ? '#d4efe4' : '#1f5c4d';
  const titleSize = spec.title.length > 54 ? '44px' : spec.title.length > 40 ? '48px' : '52px';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  @font-face {
    font-family: 'Bricolage Grotesque';
    font-style: normal;
    font-weight: 400 800;
    src: url("${fontOrigin}/assets/fonts/bricolage-grotesque-latin.woff2") format("woff2");
  }
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 400 800;
    src: url("${fontOrigin}/assets/fonts/inter-latin.woff2") format("woff2");
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 675px;
    overflow: hidden;
    background: ${bg};
    color: ${ink};
    font-family: 'Inter', 'Nirmala UI', sans-serif;
    padding: 54px 60px;
    display: grid;
    grid-template-columns: 1.18fr 0.92fr;
    gap: 44px;
    align-items: center;
    position: relative;
  }
  .left {
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    align-self: flex-start;
    padding: 8px 16px;
    border-radius: 100px;
    background: ${badgeBg};
    border: 1px solid ${badgeBorder};
    color: ${badgeText};
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }
  .copy {
    margin: auto 0;
    padding: 18px 0;
  }
  h1 {
    font-family: 'Bricolage Grotesque', 'Nirmala UI', sans-serif;
    font-weight: 800;
    font-size: ${titleSize};
    line-height: 1.08;
    letter-spacing: -0.04em;
    text-wrap: balance;
    margin-bottom: 22px;
  }
  .framework {
    font-size: 20px;
    line-height: 1.45;
    color: ${muted};
    font-weight: 500;
    max-width: 520px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 15px;
    color: ${muted};
    font-weight: 600;
  }
  .brand strong {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 19px;
    font-weight: 800;
    letter-spacing: -0.03em;
    color: ${ink};
  }
  .brand strong span { color: ${dark ? '#a3e1cb' : '#1f5c4d'}; }
  .dot { width: 5px; height: 5px; border-radius: 50%; background: ${muted}; opacity: 0.6; }
  .stage {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .stage svg { width: 100%; height: auto; max-height: 490px; }
</style>
</head>
<body>
  <div class="left">
    <span class="badge">${esc(spec.section)}</span>
    <div class="copy">
      <h1>${esc(spec.title)}</h1>
      ${spec.framework ? `<p class="framework">${esc(spec.framework)}</p>` : ''}
    </div>
    <div class="brand">
      <strong>BISHAL OLI<span>.</span></strong>
      <span class="dot"></span>
      <span>seoexpertkathmandu.com</span>
    </div>
  </div>
  <div class="stage">${spec.svg}</div>
</body>
</html>`;
}

function collectDynamicCovers() {
  const blogDir = path.join(root, 'blog');
  const items = [];
  for (const entry of fs.readdirSync(blogDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('_') || entry.name.startsWith('.')) continue;
    const htmlPath = path.join(blogDir, entry.name, 'index.html');
    if (!fs.existsSync(htmlPath)) continue;
    const html = fs.readFileSync(htmlPath, 'utf8');
    const robots = (html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i) || [])[1] || '';
    if (/\bnoindex\b/i.test(robots)) continue;
    if (PRESETS[entry.name]) continue;
    const outPath = path.join(outDir, `${entry.name}.png`);
    if (fs.existsSync(outPath) && !force) continue;
    const ogTitle = (html.match(/<meta\s+property="og:title"\s+content="([^"]+)"/i) || [])[1];
    const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const section = (html.match(/<meta\s+property="article:section"\s+content="([^"]+)"/i) || [])[1] || 'SEO Writing';
    const framework = (html.match(/<meta\s+name="blog:framework"\s+content="([^"]+)"/i) || [])[1] || '';
    items.push([entry.name, {
      theme: 'emerald',
      section,
      title: ogTitle || h1 || entry.name,
      framework,
      svg: genericSvg(section)
    }]);
  }
  return items;
}

function startAssetServer(specMap) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const u = new URL(req.url, 'http://127.0.0.1');
      if (u.pathname.startsWith('/render/')) {
        const slug = decodeURIComponent(u.pathname.slice('/render/'.length));
        const spec = specMap.get(slug);
        if (!spec) {
          res.statusCode = 404;
          return res.end('Not found');
        }
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.end(renderHtml(spec, ''));
      }
      const full = path.resolve(root, decodeURIComponent(u.pathname).replace(/^\/+/, ''));
      if (!full.startsWith(root) || !fs.existsSync(full)) {
        res.statusCode = 404;
        return res.end('Not found');
      }
      res.statusCode = 200;
      if (full.endsWith('.woff2')) res.setHeader('Content-Type', 'font/woff2');
      fs.createReadStream(full).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => resolve({ server, origin: `http://127.0.0.1:${server.address().port}` }));
  });
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const queue = [
    ...Object.entries(PRESETS).filter(([slug]) => force || !fs.existsSync(path.join(outDir, `${slug}.png`))),
    ...collectDynamicCovers()
  ];
  if (!queue.length) {
    console.log('All blog covers already exist. Pass --force to regenerate.');
    return;
  }

  const specMap = new Map(queue);
  const { server, origin } = await startAssetServer(specMap);
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    args: ['--no-first-run', '--disable-extensions']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 675, deviceScaleFactor: 1 });
    const results = [];
    for (const [slug] of queue) {
      await page.goto(`${origin}/render/${encodeURIComponent(slug)}`, { waitUntil: 'networkidle0' });
      await page.evaluate(() => document.fonts.ready);
      const rawBuf = await page.screenshot({ type: 'png' });
      const dest = path.join(outDir, `${slug}.png`);
      await sharp(rawBuf)
        .png({ palette: true, quality: 92, compressionLevel: 9 })
        .toFile(dest);
      results.push({ slug, file: `assets/blog/${slug}.png`, bytes: fs.statSync(dest).size });
    }
    console.log(JSON.stringify(results, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
})();
