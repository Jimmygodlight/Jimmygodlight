/**
 * Generates bespoke, theme-paired SVGs (dark & light) for Jimmy's GitHub profile:
 *   - assets/banners/hero-{dark,light}.svg
 *   - assets/projects/git-detective-{dark,light}.svg
 *   - assets/projects/stockpulse-ai-{dark,light}.svg
 *   - assets/projects/ctn-agent-{dark,light}.svg
 *
 * Pure standard SVG 1.1 primitives (no foreignObject, no external font @imports)
 * with prefers-reduced-motion-safe CSS animations for native GitHub rendering.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Helvetica, Arial, sans-serif";
const FONT_MONO = "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

function escXml(str) {
  return String(str)
    .replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const THEMES = {
  dark: {
    bgStart: '#0B1120',
    bgMid: '#0F172A',
    bgEnd: '#0B1325',
    cardBg: '#0D1424',
    panelBg: '#090F1D',
    panelBgOpacity: '0.82',
    border: '#1E293B',
    borderSubtle: '#1E293B',
    dotColor: '#94A3B8',
    dotOpacity: '0.13',
    glowPrimary: '#6366F1',
    glowPrimaryOp: '0.20',
    glowSecondary: '#38BDF8',
    glowSecondaryOp: '0.10',
    sheenStart: '#818CF8',
    sheenEnd: '#38BDF8',
    sheenOp: '0.45',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#94A3B8',
    textDim: '#64748B',
    pillBg: '#162033',
    pillBorder: '#26354D',
    pillText: '#CBD5E1',
    accentPrimary: '#818CF8',
    accentSecondary: '#38BDF8',
    accentNodeFill: '#0F172A',
    accentHighlight: '#E0F2FE',
    statusBg: '#0C2536',
    statusBorder: '#164E63',
    statusText: '#38BDF8',
    statusDot: '#38BDF8',
    gridLine: '#1E293B',
    barTrack: '#162033',
    barMuted: '#334155',
    spyLine: '#475569'
  },
  light: {
    bgStart: '#FFFFFF',
    bgMid: '#F8FAFC',
    bgEnd: '#F1F5F9',
    cardBg: '#FFFFFF',
    panelBg: '#F8FAFC',
    panelBgOpacity: '0.95',
    border: '#E2E8F0',
    borderSubtle: '#E2E8F0',
    dotColor: '#64748B',
    dotOpacity: '0.14',
    glowPrimary: '#6366F1',
    glowPrimaryOp: '0.09',
    glowSecondary: '#0284C7',
    glowSecondaryOp: '0.06',
    sheenStart: '#4F46E5',
    sheenEnd: '#0284C7',
    sheenOp: '0.50',
    textPrimary: '#0F172A',
    textSecondary: '#334155',
    textMuted: '#475569',
    textDim: '#64748B',
    pillBg: '#F1F5F9',
    pillBorder: '#CBD5E1',
    pillText: '#334155',
    accentPrimary: '#4F46E5',
    accentSecondary: '#0284C7',
    accentNodeFill: '#FFFFFF',
    accentHighlight: '#0284C7',
    statusBg: '#E0F2FE',
    statusBorder: '#BAE6FD',
    statusText: '#0369A1',
    statusDot: '#0284C7',
    gridLine: '#E2E8F0',
    barTrack: '#E2E8F0',
    barMuted: '#CBD5E1',
    spyLine: '#94A3B8'
  }
};

function writeSvg(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.trim() + '\n', 'utf8');
  console.log('Generated:', relPath);
}

// ---------------------------------------------------------------------------
// 1. HERO BANNER (900 x 272)
// ---------------------------------------------------------------------------
function buildHero(mode) {
  const t = THEMES[mode];
  const id = `hero-${mode}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="272" viewBox="0 0 900 272" fill="none" role="img" aria-labelledby="${id}-title ${id}-desc">
  <title id="${id}-title">Jimmy — Data Science and Decisions at UNSW Sydney</title>
  <desc id="${id}-desc">Building practical systems across AI, data and automation. Focused on AI and ML, Agentic Tools, Quantitative Finance, and RPA and Systems.</desc>
  <style>
    .pulse-ring {
      opacity: 0.25;
      transform-box: fill-box;
      transform-origin: center;
    }
    .status-dot {
      opacity: 1;
    }
    @media (prefers-reduced-motion: no-preference) {
      .pulse-ring {
        animation: ringPulse 3.6s ease-in-out infinite;
      }
      .status-dot {
        animation: dotBreath 4s ease-in-out infinite;
      }
    }
    @keyframes ringPulse {
      0%, 100% { transform: scale(1); opacity: 0.28; }
      50% { transform: scale(1.42); opacity: 0.08; }
    }
    @keyframes dotBreath {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.55; }
    }
  </style>
  <defs>
    <linearGradient id="${id}-bg" x1="0" y1="0" x2="900" y2="272" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.bgStart}"/>
      <stop offset="55%" stop-color="${t.bgMid}"/>
      <stop offset="100%" stop-color="${t.bgEnd}"/>
    </linearGradient>
    <radialGradient id="${id}-glow1" cx="79%" cy="22%" r="48%">
      <stop offset="0%" stop-color="${t.glowPrimary}" stop-opacity="${t.glowPrimaryOp}"/>
      <stop offset="55%" stop-color="${t.glowSecondary}" stop-opacity="${t.glowSecondaryOp}"/>
      <stop offset="100%" stop-color="${t.bgMid}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${id}-glow2" cx="12%" cy="94%" r="40%">
      <stop offset="0%" stop-color="${t.glowSecondary}" stop-opacity="${t.glowSecondaryOp}"/>
      <stop offset="100%" stop-color="${t.bgStart}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${id}-sheen" x1="36" y1="0" x2="864" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.sheenStart}" stop-opacity="0"/>
      <stop offset="35%" stop-color="${t.sheenStart}" stop-opacity="${t.sheenOp}"/>
      <stop offset="68%" stop-color="${t.sheenEnd}" stop-opacity="${t.sheenOp}"/>
      <stop offset="100%" stop-color="${t.sheenEnd}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${id}-curve" x1="22" y1="156" x2="270" y2="54" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.accentPrimary}"/>
      <stop offset="65%" stop-color="${t.accentSecondary}"/>
      <stop offset="100%" stop-color="${t.accentPrimary}"/>
    </linearGradient>
    <linearGradient id="${id}-fill" x1="0" y1="54" x2="0" y2="168" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.accentPrimary}" stop-opacity="${mode === 'dark' ? '0.20' : '0.13'}"/>
      <stop offset="100%" stop-color="${t.accentPrimary}" stop-opacity="0"/>
    </linearGradient>
    <pattern id="${id}-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="0.9" fill="${t.dotColor}" fill-opacity="${t.dotOpacity}"/>
    </pattern>
    <clipPath id="${id}-clip">
      <rect x="0.5" y="0.5" width="899" height="271" rx="16"/>
    </clipPath>
  </defs>

  <g clip-path="url(#${id}-clip)">
    <rect width="900" height="272" fill="url(#${id}-bg)"/>
    <rect width="900" height="272" fill="url(#${id}-dots)"/>
    <rect width="900" height="272" fill="url(#${id}-glow1)"/>
    <rect width="900" height="272" fill="url(#${id}-glow2)"/>
    <line x1="36" y1="1" x2="864" y2="1" stroke="url(#${id}-sheen)" stroke-width="1.4"/>

    <!-- Right-hand Systems Signal Map Panel -->
    <g transform="translate(566, 35)">
      <rect width="294" height="202" rx="12" fill="${t.panelBg}" fill-opacity="${t.panelBgOpacity}" stroke="${t.border}" stroke-width="1"/>
      <line x1="0" y1="33" x2="294" y2="33" stroke="${t.borderSubtle}" stroke-width="1"/>
      <circle class="status-dot" cx="17" cy="16.5" r="3.4" fill="${t.accentSecondary}"/>
      <text x="29" y="20.5" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="10.5" letter-spacing="0.6">SYSTEMS · SIGNAL MAP</text>
      <text x="278" y="20.5" text-anchor="end" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="10">SYD</text>

      <!-- Subtle dashed coordinate grid -->
      <line x1="18" y1="74" x2="276" y2="74" stroke="${t.gridLine}" stroke-width="0.8" stroke-dasharray="2 4"/>
      <line x1="18" y1="112" x2="276" y2="112" stroke="${t.gridLine}" stroke-width="0.8" stroke-dasharray="2 4"/>
      <line x1="18" y1="150" x2="276" y2="150" stroke="${t.gridLine}" stroke-width="0.8" stroke-dasharray="2 4"/>

      <!-- Signal trajectory -->
      <path d="M 22 154 C 60 146, 86 125, 122 121 C 158 117, 178 90, 212 82 C 236 76, 254 64, 270 54 L 270 166 L 22 166 Z" fill="url(#${id}-fill)"/>
      <path d="M 22 154 C 60 146, 86 125, 122 121 C 158 117, 178 90, 212 82 C 236 76, 254 64, 270 54" stroke="url(#${id}-curve)" stroke-width="2.1" stroke-linecap="round"/>

      <!-- Nodes -->
      <circle cx="122" cy="121" r="3.6" fill="${t.accentNodeFill}" stroke="${t.accentPrimary}" stroke-width="1.8"/>
      <circle cx="212" cy="82" r="3.6" fill="${t.accentNodeFill}" stroke="${t.accentSecondary}" stroke-width="1.8"/>
      <circle class="pulse-ring" cx="270" cy="54" r="7.5" fill="${t.accentSecondary}"/>
      <circle cx="270" cy="54" r="3.4" fill="${t.accentHighlight}"/>

      <!-- Evenly spaced 3-column footer -->
      <line x1="0" y1="168" x2="294" y2="168" stroke="${t.borderSubtle}" stroke-width="1"/>
      <text x="54" y="188" text-anchor="middle" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="10" letter-spacing="0.4">AI AGENTS</text>
      <text x="148" y="188" text-anchor="middle" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="10" letter-spacing="0.4">QUANT</text>
      <text x="240" y="188" text-anchor="middle" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="10" letter-spacing="0.4">AUTOMATION</text>
    </g>

    <!-- Left Editorial Identity -->
    <g transform="translate(44, 42)">
      <!-- Eyebrow pill -->
      <rect x="0" y="0" width="318" height="26" rx="13" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <circle class="status-dot" cx="14" cy="13" r="3.3" fill="${t.accentSecondary}"/>
      <text x="26" y="17" fill="${t.pillText}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.65">UNSW SYDNEY · DATA SCIENCE &amp; DECISIONS</text>

      <!-- Display Name -->
      <text x="0" y="78" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="44" font-weight="700" letter-spacing="-1.2">Jimmy</text>
      <text x="146" y="75" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="15">@Jimmygodlight</text>

      <!-- Tagline and Subheadline -->
      <text x="0" y="116" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="18.5" font-weight="600" letter-spacing="-0.2">Building practical systems across AI, data &amp; automation.</text>
      <text x="0" y="140" fill="${t.textMuted}" font-family="${FONT_SANS}" font-size="13.5">Turning statistical reasoning and agentic workflows into verifiable software tools.</text>

      <!-- Core Interest Chips -->
      <g transform="translate(0, 164)">
        <rect x="0" y="0" width="84" height="27" rx="6" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="0.9"/>
        <text x="42" y="17.5" text-anchor="middle" fill="${t.pillText}" font-family="${FONT_MONO}" font-size="11">AI &amp; ML</text>

        <rect x="92" y="0" width="114" height="27" rx="6" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="0.9"/>
        <text x="149" y="17.5" text-anchor="middle" fill="${t.pillText}" font-family="${FONT_MONO}" font-size="11">Agentic Tools</text>

        <rect x="214" y="0" width="118" height="27" rx="6" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="0.9"/>
        <text x="273" y="17.5" text-anchor="middle" fill="${t.pillText}" font-family="${FONT_MONO}" font-size="11">Quant Finance</text>

        <rect x="340" y="0" width="118" height="27" rx="6" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="0.9"/>
        <text x="399" y="17.5" text-anchor="middle" fill="${t.pillText}" font-family="${FONT_MONO}" font-size="11">RPA &amp; Systems</text>
      </g>
    </g>
  </g>
  <rect x="0.5" y="0.5" width="899" height="271" rx="16" stroke="${t.border}" stroke-width="1"/>
</svg>`;
}

// ---------------------------------------------------------------------------
// 2. PROJECT CARD HELPER (840 x 168 — full-width responsive horizontal card)
// ---------------------------------------------------------------------------
function buildProjectCard({ id, mode, eyebrow, title, status, statusWidth, line1, line2, chips, microVisual }) {
  const t = THEMES[mode];
  const uid = `${id}-${mode}`;

  let chipX = 0;
  const chipSvg = chips.map((label) => {
    const w = Math.max(58, label.length * 7.2 + 20);
    const el = `<g transform="translate(${chipX}, 0)">
        <rect width="${w.toFixed(0)}" height="23" rx="5" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="0.9"/>
        <text x="${(w / 2).toFixed(1)}" y="15" text-anchor="middle" fill="${t.pillText}" font-family="${FONT_MONO}" font-size="10.5">${escXml(label)}</text>
      </g>`;
    chipX += Math.round(w) + 8;
    return el;
  }).join('\n      ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="168" viewBox="0 0 840 168" fill="none" role="img" aria-label="${escXml(title)} — ${escXml(line1)}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="840" y2="168" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.cardBg}"/>
      <stop offset="100%" stop-color="${t.bgMid}"/>
    </linearGradient>
    <linearGradient id="${uid}-accent" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.accentPrimary}" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="${t.accentSecondary}" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <rect x="0.5" y="0.5" width="839" height="167" rx="14"/>
    </clipPath>
  </defs>

  <g clip-path="url(#${uid}-clip)">
    <rect width="840" height="168" fill="url(#${uid}-bg)"/>
    <line x1="20" y1="1" x2="280" y2="1" stroke="url(#${uid}-accent)" stroke-width="1.4"/>

    <!-- Left Content Column -->
    <g transform="translate(28, 24)">
      <!-- Eyebrow + Status -->
      <text x="0" y="13" fill="${t.accentPrimary}" font-family="${FONT_MONO}" font-size="10.5" font-weight="600" letter-spacing="0.8">${escXml(eyebrow)}</text>
      <g transform="translate(${516 - statusWidth}, -1)">
        <rect width="${statusWidth}" height="20" rx="10" fill="${t.statusBg}" stroke="${t.statusBorder}" stroke-width="0.9"/>
        <circle cx="11" cy="10" r="2.6" fill="${t.statusDot}"/>
        <text x="20" y="13.5" fill="${t.statusText}" font-family="${FONT_MONO}" font-size="9.5" letter-spacing="0.4">${escXml(status)}</text>
      </g>

      <!-- Project Title -->
      <text x="0" y="45" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="22" font-weight="700" letter-spacing="-0.4">${escXml(title)}</text>

      <!-- Two-line Value Proposition -->
      <text x="0" y="72" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="13.5">${escXml(line1)}</text>
      <text x="0" y="92" fill="${t.textMuted}" font-family="${FONT_SANS}" font-size="13.5">${escXml(line2)}</text>

      <!-- Verified Stack Chips -->
      <g transform="translate(0, 108)">
      ${chipSvg}
      </g>
    </g>

    <!-- Right Micro-Visual Telemetry Box -->
    <g transform="translate(566, 18)">
      <rect width="252" height="132" rx="10" fill="${t.panelBg}" stroke="${t.borderSubtle}" stroke-width="1"/>
      ${microVisual(t, uid)}
    </g>
  </g>
  <rect x="0.5" y="0.5" width="839" height="167" rx="14" stroke="${t.border}" stroke-width="1"/>
</svg>`;
}

// Micro-visual 1: Git Detective (Ranked Suspect Scoring Bars)
function microGitDetective(t, uid) {
  return `
      <defs>
        <linearGradient id="${uid}-bar1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${t.accentPrimary}"/>
          <stop offset="100%" stop-color="${t.accentSecondary}"/>
        </linearGradient>
      </defs>
      <text x="14" y="21" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.5" letter-spacing="0.6">SUSPECT RANKING</text>
      <text x="238" y="21" text-anchor="end" fill="${t.statusText}" font-family="${FONT_MONO}" font-size="9.5">HIGH CONF</text>
      <line x1="14" y1="30" x2="238" y2="30" stroke="${t.gridLine}" stroke-width="0.9"/>

      <!-- Row 1 -->
      <text x="14" y="48" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="10">#1  2422347  refactor</text>
      <text x="238" y="48" text-anchor="end" fill="${t.accentSecondary}" font-family="${FONT_MONO}" font-size="10" font-weight="600">96.0</text>
      <rect x="14" y="54" width="224" height="6" rx="3" fill="${t.barTrack}"/>
      <rect x="14" y="54" width="210" height="6" rx="3" fill="url(#${uid}-bar1)"/>

      <!-- Row 2 -->
      <text x="14" y="78" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="10">#2  0de833e  add calc</text>
      <text x="238" y="78" text-anchor="end" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="10">50.2</text>
      <rect x="14" y="84" width="224" height="6" rx="3" fill="${t.barTrack}"/>
      <rect x="14" y="84" width="112" height="6" rx="3" fill="${t.accentPrimary}" fill-opacity="0.55"/>

      <!-- Row 3 -->
      <text x="14" y="108" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="10">#3  78d310d  notes</text>
      <text x="238" y="108" text-anchor="end" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="10">20.0</text>
      <rect x="14" y="114" width="224" height="6" rx="3" fill="${t.barTrack}"/>
      <rect x="14" y="114" width="46" height="6" rx="3" fill="${t.barMuted}"/>`;
}

// Micro-visual 2: StockPulse AI (V4 Equity Curve vs SPY Benchmark)
function microStockPulse(t, uid) {
  return `
      <defs>
        <linearGradient id="${uid}-eq" x1="16" y1="98" x2="234" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${t.accentPrimary}"/>
          <stop offset="100%" stop-color="${t.accentSecondary}"/>
        </linearGradient>
        <linearGradient id="${uid}-eqfill" x1="0" y1="42" x2="0" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${t.accentSecondary}" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="${t.accentSecondary}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <text x="14" y="21" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.5" letter-spacing="0.6">V4 BACKTEST · 502 STOCKS</text>
      <line x1="14" y1="30" x2="238" y2="30" stroke="${t.gridLine}" stroke-width="0.9"/>

      <!-- Horizontal guides -->
      <line x1="16" y1="56" x2="236" y2="56" stroke="${t.gridLine}" stroke-width="0.7" stroke-dasharray="2 3"/>
      <line x1="16" y1="80" x2="236" y2="80" stroke="${t.gridLine}" stroke-width="0.7" stroke-dasharray="2 3"/>

      <!-- SPY dashed baseline -->
      <path d="M 18 96 L 54 90 L 88 94 L 122 82 L 158 72 L 196 60 L 234 49" stroke="${t.spyLine}" stroke-width="1.4" stroke-dasharray="4 3" stroke-linecap="round"/>

      <!-- StockPulse V4 curve -->
      <path d="M 18 96 L 54 88 L 88 97 L 122 76 L 158 68 L 196 58 L 234 50 L 234 102 L 18 102 Z" fill="url(#${uid}-eqfill)"/>
      <path d="M 18 96 L 54 88 L 88 97 L 122 76 L 158 68 L 196 58 L 234 50" stroke="url(#${uid}-eq)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="234" cy="50" r="3" fill="${t.accentSecondary}"/>

      <!-- Honest metric caption -->
      <line x1="14" y1="106" x2="238" y2="106" stroke="${t.gridLine}" stroke-width="0.9"/>
      <text x="14" y="122" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="9.5">V4 +21.94% · SPY +21.97%</text>
      <text x="238" y="122" text-anchor="end" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.5">NET</text>`;
}

// Micro-visual 3: CTN Autonomous Multi-Agent Pipeline
function microCtnAgent(t) {
  return `
      <text x="14" y="21" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.5" letter-spacing="0.6">AUTONOMOUS LOOP</text>
      <text x="238" y="21" text-anchor="end" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.5">SQLITE WAL</text>
      <line x1="14" y1="30" x2="238" y2="30" stroke="${t.gridLine}" stroke-width="0.9"/>

      <!-- 3 connected system nodes -->
      <rect x="16" y="48" width="60" height="34" rx="6" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <text x="46" y="68" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="9.5">RECON</text>

      <line x1="76" y1="65" x2="96" y2="65" stroke="${t.accentPrimary}" stroke-width="1.4"/>
      <circle cx="93" cy="65" r="2.2" fill="${t.accentPrimary}"/>

      <rect x="96" y="48" width="60" height="34" rx="6" fill="${t.statusBg}" stroke="${t.statusBorder}" stroke-width="1"/>
      <text x="126" y="68" text-anchor="middle" fill="${t.statusText}" font-family="${FONT_MONO}" font-size="9.5">GUARD</text>

      <line x1="156" y1="65" x2="176" y2="65" stroke="${t.accentSecondary}" stroke-width="1.4"/>
      <circle cx="173" cy="65" r="2.2" fill="${t.accentSecondary}"/>

      <rect x="176" y="48" width="60" height="34" rx="6" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <text x="206" y="68" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="9.5">AGENT</text>

      <!-- Feedback arc -->
      <path d="M 206 82 L 206 94 L 46 94 L 46 82" stroke="${t.gridLine}" stroke-width="1.1" stroke-dasharray="3 3" fill="none"/>

      <!-- Footer -->
      <line x1="14" y1="106" x2="238" y2="106" stroke="${t.gridLine}" stroke-width="0.9"/>
      <text x="14" y="122" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="9.5">Rate Sync · Safety · Dedup</text>`;
}

const PROJECTS = [
  {
    id: 'git-detective',
    eyebrow: '01 · AI DEVELOPER TOOL · AGENT SKILL',
    title: 'Git Detective (RCA Engine)',
    status: 'CI VERIFIED',
    statusWidth: 94,
    line1: 'Deterministic, zero-dependency Python root-cause analysis engine for AI agents.',
    line2: 'Ranks suspect commits from stack traces, git blame & bounded diffs (JSON/MD).',
    chips: ['Python 3.9+', 'Git Blame', 'Claude / Codex Skill', 'GitHub Actions'],
    microVisual: microGitDetective
  },
  {
    id: 'stockpulse-ai',
    eyebrow: '02 · QUANTITATIVE FINANCE · ML RESEARCH',
    title: 'StockPulse AI',
    status: 'V4 ACTIVE',
    statusWidth: 84,
    line1: 'Walk-forward US equity ranking & backtesting across 502 stocks and 12 strategies.',
    line2: 'Uses strictly lagged SEC EDGAR filings, cost simulation & optional ADK agents.',
    chips: ['Python', 'pandas', 'scikit-learn', 'SEC EDGAR', 'BigQuery ML'],
    microVisual: microStockPulse
  },
  {
    id: 'ctn-agent',
    eyebrow: '03 · AUTONOMOUS MULTI-AGENT SYSTEM',
    title: 'Capture the Narrative (CTN 2026)',
    status: 'COMPETITION',
    statusWidth: 96,
    line1: '24/7 autonomous multi-agent competition daemon with live telemetry & dashboard.',
    line2: 'Features a SQLite WAL rate governor, LLM safety filters & Jaccard deduplication.',
    chips: ['Python', 'SQLite WAL', 'Streamlit', 'LLM Guardrails'],
    microVisual: microCtnAgent
  }
];

for (const mode of ['dark', 'light']) {
  writeSvg(`assets/banners/hero-${mode}.svg`, buildHero(mode));
  for (const proj of PROJECTS) {
    writeSvg(`assets/projects/${proj.id}-${mode}.svg`, buildProjectCard({ ...proj, mode }));
  }
}
