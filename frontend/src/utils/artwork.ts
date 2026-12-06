import { BookCoverTheme } from '@/types/models';

/**
 * Generates a crisp, gallery-grade SVG book cover data URI.
 * Ensures 100% reliable rendering offline and online with zero broken images,
 * while also serving as an instant fallback if a remote cover fails to load.
 */
export function generateBookCoverSvg(
  title: string,
  author: string,
  theme: BookCoverTheme,
  subtitle?: string
): string {
  const esc = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // Wrap title nicely into lines of ~16 chars
  const words = title.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > 16 && current.length > 0) {
      lines.push(current.trim());
      current = w;
    } else {
      current = (current + ' ' + w).trim();
    }
  }
  if (current) lines.push(current);

  const titleTspans = lines
    .slice(0, 4)
    .map((line, i) => `<tspan x="32" dy="${i === 0 ? 0 : 34}">${esc(line)}</tspan>`)
    .join('');

  let motif = '';
  switch (theme.pattern) {
    case 'arch':
      motif = `<path d="M60 360 V250 A90 90 0 0 1 240 250 V360 Z" fill="${theme.accent}" opacity="0.88"/>
               <circle cx="150" cy="245" r="34" fill="${theme.bg}" opacity="0.9"/>`;
      break;
    case 'horizon':
      motif = `<rect x="32" y="235" width="236" height="2" fill="${theme.accent}" opacity="0.7"/>
               <circle cx="150" cy="235" r="56" fill="${theme.accent}" opacity="0.85"/>
               <rect x="32" y="235" width="236" height="125" fill="${theme.bg}" opacity="0.92"/>
               <line x1="32" y1="255" x2="268" y2="255" stroke="${theme.accent}" stroke-width="1.5" opacity="0.5"/>
               <line x1="56" y1="275" x2="244" y2="275" stroke="${theme.accent}" stroke-width="1" opacity="0.35"/>`;
      break;
    case 'monolith':
      motif = `<rect x="95" y="205" width="110" height="165" rx="2" fill="${theme.accent}" opacity="0.9"/>
               <rect x="120" y="230" width="60" height="115" fill="none" stroke="${theme.bg}" stroke-width="1.5" opacity="0.7"/>`;
      break;
    case 'botanical':
      motif = `<circle cx="150" cy="285" r="68" fill="none" stroke="${theme.accent}" stroke-width="1.5" opacity="0.5"/>
               <path d="M150 355 C150 285 110 250 95 220 C130 225 150 255 150 285 C150 255 170 225 205 220 C190 250 150 285 150 355 Z" fill="${theme.accent}" opacity="0.88"/>`;
      break;
    case 'orbit':
      motif = `<circle cx="150" cy="285" r="64" fill="none" stroke="${theme.accent}" stroke-width="1.5" opacity="0.65"/>
               <ellipse cx="150" cy="285" rx="95" ry="30" transform="rotate(-24 150 285)" fill="none" stroke="${theme.accent}" stroke-width="1.5" opacity="0.85"/>
               <circle cx="195" cy="252" r="10" fill="${theme.accent}"/>`;
      break;
    case 'frame':
    default:
      motif = `<rect x="32" y="210" width="236" height="150" fill="none" stroke="${theme.accent}" stroke-width="2" opacity="0.8"/>
               <rect x="44" y="222" width="212" height="126" fill="${theme.accent}" opacity="0.16"/>
               <circle cx="150" cy="285" r="28" fill="${theme.accent}" opacity="0.85"/>`;
      break;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 440" width="300" height="440">
    <rect width="300" height="440" fill="${theme.bg}"/>
    <rect x="0" y="0" width="12" height="440" fill="#000000" opacity="0.09"/>
    <line x1="12" y1="0" x2="12" y2="440" stroke="#ffffff" stroke-width="1" opacity="0.18"/>
    <rect x="22" y="22" width="256" height="396" fill="none" stroke="${theme.text}" stroke-width="0.75" opacity="0.22"/>
    <text x="32" y="54" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600" letter-spacing="2.2" fill="${theme.text}" opacity="0.72">${esc(author.toUpperCase())}</text>
    <text x="32" y="102" font-family="Georgia, 'Times New Roman', serif" font-size="30" font-weight="600" fill="${theme.text}">${titleTspans}</text>
    ${subtitle ? `<text x="32" y="190" font-family="Georgia, serif" font-style="italic" font-size="13" fill="${theme.text}" opacity="0.7">${esc(subtitle.slice(0, 34))}</text>` : ''}
    ${motif}
    <text x="32" y="402" font-family="Inter, Arial, sans-serif" font-size="9" letter-spacing="2.5" fill="${theme.text}" opacity="0.48">BOOOK EDITION</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Generates an editorial book-page photograph style SVG for sample posts.
 */
export function generateBookPagePostSvg(
  quote: string,
  bookTitle: string,
  pageNumber: number,
  bgTone = '#EFE9DD',
  inkTone = '#252525',
  accentTone = '#804B50'
): string {
  const esc = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const words = quote.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    if ((line + ' ' + word).trim().length > 34 && line.length > 0) {
      lines.push(line.trim());
      line = word;
    } else {
      line = (line + ' ' + word).trim();
    }
  }
  if (line) lines.push(line);

  const tspans = lines
    .slice(0, 7)
    .map((l, idx) => `<tspan x="92" dy="${idx === 0 ? 0 : 28}">${esc(l)}</tspan>`)
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 480" width="600" height="480">
    <defs>
      <linearGradient id="desk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgTone}"/>
        <stop offset="100%" stop-color="#E2DACB"/>
      </linearGradient>
      <filter id="paperShadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#252525" flood-opacity="0.14"/>
      </filter>
    </defs>
    <rect width="600" height="480" fill="url(#desk)"/>
    <circle cx="520" cy="80" r="95" fill="${accentTone}" opacity="0.09"/>
    <rect x="58" y="48" width="484" height="384" rx="4" fill="#FAF7F0" filter="url(#paperShadow)"/>
    <line x1="68" y1="48" x2="68" y2="432" stroke="#E8E1D3" stroke-width="2"/>
    <text x="92" y="94" font-family="Inter, Arial, sans-serif" font-size="11" letter-spacing="2" fill="#85817B">${esc(bookTitle.toUpperCase())}</text>
    <text x="505" y="94" text-anchor="end" font-family="Georgia, serif" font-size="12" fill="#85817B">p. ${pageNumber}</text>
    <line x1="92" y1="112" x2="505" y2="112" stroke="#ECE6DA" stroke-width="1"/>
    <text x="92" y="168" font-family="Georgia, 'Times New Roman', serif" font-size="20" fill="${inkTone}">${tspans}</text>
    <rect x="92" y="368" width="120" height="3" rx="1.5" fill="${accentTone}" opacity="0.45"/>
    <text x="92" y="396" font-family="Georgia, serif" font-style="italic" font-size="12" fill="${accentTone}">Highlighted by reader</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Generates an editorial monogram avatar SVG so user avatars never break.
 */
export function generateAvatarSvg(name: string, bgColor: string, textColor = '#FAF8F3'): string {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
    <rect width="120" height="120" fill="${bgColor}"/>
    <circle cx="60" cy="60" r="52" fill="none" stroke="${textColor}" stroke-width="1" opacity="0.25"/>
    <text x="60" y="69" text-anchor="middle" font-family="Georgia, serif" font-size="38" font-weight="600" fill="${textColor}">${initials || 'B'}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
