/**
 * Generates minimalist dark & light codebase composition SVGs from original
 * public repositories (excluding forks, empty repositories, and profile repo).
 *
 * Usage:
 *   node scripts/update_metrics.mjs                     # Fetch live from GitHub API
 *   node scripts/update_metrics.mjs --from-json <file>  # Render from local audit JSON
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const USERNAME = process.env.GITHUB_USERNAME || 'Jimmygodlight';

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Helvetica, Arial, sans-serif";
const FONT_MONO = "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

// Harmonized Aurora Horizon jewel-tone palette (Indigo, Cyan, Violet, Coral, Amber)
const PALETTE = {
  dark: ['#818CF8', '#38BDF8', '#C084FC', '#FB7185', '#FBBF24'],
  light: ['#4F46E5', '#0284C7', '#9333EA', '#E11D48', '#D97706']
};

const THEMES = {
  dark: {
    bg: '#0D1424',
    bgEnd: '#0F172A',
    border: '#1E293B',
    divider: '#1E293B',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#94A3B8',
    textDim: '#64748B',
    track: '#162033',
    accent: '#38BDF8'
  },
  light: {
    bg: '#FFFFFF',
    bgEnd: '#F8FAFC',
    border: '#E2E8F0',
    divider: '#E2E8F0',
    textPrimary: '#0F172A',
    textSecondary: '#334155',
    textMuted: '#475569',
    textDim: '#64748B',
    track: '#E2E8F0',
    accent: '#0284C7'
  }
};

async function fetchLiveMetrics() {
  const headers = {
    'User-Agent': 'Jimmygodlight-Profile-Metrics',
    'Accept': 'application/vnd.github+json'
  };
  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const reposRes = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100`, { headers });
  if (!reposRes.ok) {
    throw new Error(`GitHub API error (${reposRes.status})`);
  }
  const repos = await reposRes.json();

  const original = repos.filter(
    (r) => !r.fork && !r.archived && r.name.toLowerCase() !== USERNAME.toLowerCase() && r.size > 0
  );

  const langTotals = {};
  let mitCount = 0;

  for (const r of original) {
    if (r.license?.spdx_id === 'MIT') mitCount += 1;
    const langRes = await fetch(r.languages_url, { headers });
    if (langRes.ok) {
      const langs = await langRes.json();
      for (const [lang, bytes] of Object.entries(langs)) {
        langTotals[lang] = (langTotals[lang] || 0) + bytes;
      }
    }
  }

  return {
    repoCount: original.length,
    mitCount,
    langTotals,
    updatedDate: new Date().toISOString().slice(0, 10)
  };
}

function loadFromAuditJson(filePath) {
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const original = (raw.repos || []).filter(
    (r) => !r.fork && !r.archived && r.name.toLowerCase() !== USERNAME.toLowerCase() && r.size > 0
  );
  const langTotals = {};
  let mitCount = 0;
  for (const r of original) {
    if (r.license === 'MIT') mitCount += 1;
    if (r.languages && !r.languages._error) {
      for (const [lang, bytes] of Object.entries(r.languages)) {
        langTotals[lang] = (langTotals[lang] || 0) + bytes;
      }
    }
  }
  return {
    repoCount: original.length,
    mitCount,
    langTotals,
    updatedDate: (raw.audited_at || new Date().toISOString()).slice(0, 10)
  };
}

function prepareSegments(langTotals) {
  const totalBytes = Object.values(langTotals).reduce((a, b) => a + b, 0);
  const sorted = Object.entries(langTotals).sort((a, b) => b[1] - a[1]);

  const top = sorted.slice(0, 4).map(([name, bytes]) => ({
    name,
    bytes,
    pct: totalBytes > 0 ? (bytes / totalBytes) * 100 : 0
  }));

  const restBytes = sorted.slice(4).reduce((sum, [, b]) => sum + b, 0);
  if (restBytes > 0) {
    top.push({
      name: 'Shell / Other',
      bytes: restBytes,
      pct: (restBytes / totalBytes) * 100
    });
  }

  return { totalBytes, segments: top };
}

function renderCard(mode, metrics) {
  const t = THEMES[mode];
  const colors = PALETTE[mode];
  const uid = `metrics-${mode}`;
  const { totalBytes, segments } = prepareSegments(metrics.langTotals);

  const barWidth = 784;
  let curX = 28;
  const barRects = segments.map((seg, i) => {
    const segW = Math.max(4, (seg.pct / 100) * barWidth);
    const rect = `<rect x="${curX.toFixed(1)}" y="68" width="${segW.toFixed(1)}" height="10" fill="${colors[i % colors.length]}"/>`;
    curX += segW;
    return rect;
  }).join('\n      ');

  // Evenly distribute legend items across 5 slots (or fewer)
  const legendCols = segments.length;
  const slotW = barWidth / Math.max(1, legendCols);
  const legendItems = segments.map((seg, i) => {
    const x = 28 + i * slotW;
    const label = seg.name.length > 18 ? seg.name.slice(0, 17) + '…' : seg.name;
    return `<g transform="translate(${x.toFixed(1)}, 98)">
        <circle cx="4" cy="0" r="3.8" fill="${colors[i % colors.length]}"/>
        <text x="14" y="3.5" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="11.5" font-weight="500">${label}</text>
        <text x="14" y="19" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="10.5">${seg.pct.toFixed(1)}%</text>
      </g>`;
  }).join('\n      ');

  const totalKb = Math.round(totalBytes / 1024);
  const sizeStr = totalKb >= 1024 ? `${(totalKb / 1024).toFixed(1)} MB` : `${totalKb} KB`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="178" viewBox="0 0 840 178" fill="none" role="img" aria-label="Original Public Codebase Composition — ${metrics.repoCount} active original repositories, ${sizeStr} source code">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="840" y2="178" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.bg}"/>
      <stop offset="100%" stop-color="${t.bgEnd}"/>
    </linearGradient>
    <linearGradient id="${uid}-top" x1="0" y1="0" x2="840" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${colors[0]}" stop-opacity="0.85"/>
      <stop offset="35%" stop-color="${colors[1]}" stop-opacity="0.75"/>
      <stop offset="70%" stop-color="${colors[2]}" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="${colors[3]}" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="${uid}-barclip">
      <rect x="28" y="68" width="${barWidth}" height="10" rx="5"/>
    </clipPath>
    <clipPath id="${uid}-clip">
      <rect x="0.5" y="0.5" width="839" height="177" rx="14"/>
    </clipPath>
  </defs>

  <g clip-path="url(#${uid}-clip)">
    <rect width="840" height="178" fill="url(#${uid}-bg)"/>
    <line x1="0" y1="1.2" x2="840" y2="1.2" stroke="url(#${uid}-top)" stroke-width="2"/>

    <!-- Header -->
    <text x="28" y="34" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="15.5" font-weight="600" letter-spacing="-0.2">Original Public Codebase Composition</text>
    <text x="28" y="52" fill="${t.textMuted}" font-family="${FONT_SANS}" font-size="11.5">Measured across non-fork, non-empty public repositories (excludes unmodified forks)</text>
    <text x="812" y="34" text-anchor="end" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="10.5">SYNCED ${metrics.updatedDate}</text>

    <!-- Stacked Composition Bar -->
    <rect x="28" y="68" width="${barWidth}" height="10" rx="5" fill="${t.track}"/>
    <g clip-path="url(#${uid}-barclip)">
      ${barRects}
    </g>

    <!-- Language Legend -->
      ${legendItems}

    <!-- Bottom Verified Engineering Signals Strip -->
    <line x1="28" y1="134" x2="812" y2="134" stroke="${t.divider}" stroke-width="1"/>
    <text x="28" y="157" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="11" font-weight="600">${metrics.repoCount}</text>
    <text x="42" y="157" fill="${t.textMuted}" font-family="${FONT_SANS}" font-size="11.5">Original Public Systems</text>

    <text x="218" y="157" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="11" font-weight="600">${sizeStr}</text>
    <text x="268" y="157" fill="${t.textMuted}" font-family="${FONT_SANS}" font-size="11.5">Verified Source Code</text>

    <text x="428" y="157" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="11" font-weight="600">Linux &amp; macOS</text>
    <text x="524" y="157" fill="${t.textMuted}" font-family="${FONT_SANS}" font-size="11.5">GitHub Actions CI</text>

    <text x="812" y="157" text-anchor="end" fill="${t.accent}" font-family="${FONT_MONO}" font-size="10.5">${metrics.mitCount} MIT LICENSED</text>
  </g>
  <rect x="0.5" y="0.5" width="839" height="177" rx="14" stroke="${t.border}" stroke-width="1"/>
</svg>`;
}

async function main() {
  const fromIdx = process.argv.indexOf('--from-json');
  const metrics = fromIdx !== -1 && process.argv[fromIdx + 1]
    ? loadFromAuditJson(process.argv[fromIdx + 1])
    : await fetchLiveMetrics();

  const outDir = path.join(ROOT, 'assets', 'metrics');
  fs.mkdirSync(outDir, { recursive: true });

  for (const mode of ['dark', 'light']) {
    const outPath = path.join(outDir, `codebase-${mode}.svg`);
    fs.writeFileSync(outPath, renderCard(mode, metrics).trim() + '\n', 'utf8');
    console.log('Generated:', path.relative(ROOT, outPath));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
