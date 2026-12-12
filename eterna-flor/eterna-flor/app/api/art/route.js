// Ilustraciones SVG de DEMOSTRACIÓN para productos. Se reemplazan con fotos reales desde el panel.

const MULTI = ['#B5253F', '#E58FB0', '#5B8FD6', '#8E6BBF', '#F2C14E', '#F4ECE6'];

function hex(c) {
  return /^#[0-9a-fA-F]{6}$/.test(c) ? c : '#E58FB0';
}
function shade(h, amt) {
  const n = parseInt(h.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + amt * (amt < 0 ? v : 255 - v))));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}

function rose(cx, cy, r, c) {
  const d = shade(c, -0.25), l = shade(c, 0.25);
  return `<g>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>
<circle cx="${cx}" cy="${cy}" r="${r * 0.78}" fill="${l}" opacity=".55"/>
<path d="M${cx - r * 0.6} ${cy} a${r * 0.6} ${r * 0.6} 0 1 1 ${r * 1.2} 0 a${r * 0.35} ${r * 0.35} 0 1 1 ${-r * 0.7} 0 a${r * 0.2} ${r * 0.2} 0 1 1 ${r * 0.4} 0" fill="none" stroke="${d}" stroke-width="${Math.max(1.5, r * 0.07)}" stroke-linecap="round"/>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${d}" stroke-width="1.2" opacity=".5"/>
</g>`;
}

function butterfly(x, y, s, c) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-9" cy="-4" rx="9" ry="7" fill="${c}" opacity=".9"/><ellipse cx="9" cy="-4" rx="9" ry="7" fill="${c}" opacity=".9"/><ellipse cx="-6" cy="6" rx="6" ry="5" fill="${shade(c, 0.2)}"/><ellipse cx="6" cy="6" rx="6" ry="5" fill="${shade(c, 0.2)}"/><rect x="-1" y="-8" width="2" height="18" rx="1" fill="#5a3a48"/></g>`;
}

function bear(x, y) {
  return `<g transform="translate(${x} ${y})"><circle cx="-22" cy="-24" r="10" fill="#C79A7A"/><circle cx="22" cy="-24" r="10" fill="#C79A7A"/><circle cx="0" cy="-8" r="28" fill="#D8AE90"/><circle cx="-10" cy="-14" r="3" fill="#4a2f38"/><circle cx="10" cy="-14" r="3" fill="#4a2f38"/><ellipse cx="0" cy="-2" rx="9" ry="7" fill="#F1D9C5"/><circle cx="0" cy="-4" r="3" fill="#4a2f38"/><ellipse cx="0" cy="38" rx="26" ry="28" fill="#D8AE90"/></g>`;
}

function bouquet(c, extras) {
  const colors = c === 'multi' ? MULTI : [c, shade(c, 0.12), shade(c, -0.12)];
  const pos = [[250, 175, 46], [190, 205, 40], [310, 205, 40], [220, 140, 34], [285, 140, 34], [160, 250, 32], [340, 250, 32], [250, 232, 38]];
  let s = '';
  // tallos
  s += `<g stroke="#7E9272" stroke-width="5" stroke-linecap="round"><path d="M250 300 L250 400"/><path d="M215 285 L240 400"/><path d="M285 285 L260 400"/></g>`;
  // hojas
  s += `<g fill="#A8B5A0"><ellipse cx="140" cy="250" rx="32" ry="12" transform="rotate(-30 140 250)"/><ellipse cx="365" cy="250" rx="32" ry="12" transform="rotate(30 365 250)"/><ellipse cx="205" cy="300" rx="28" ry="10" transform="rotate(-50 205 300)"/><ellipse cx="297" cy="300" rx="28" ry="10" transform="rotate(50 297 300)"/></g>`;
  if (extras.includes('gold')) s += `<g fill="#C9A45C"><circle cx="130" cy="210" r="5"/><circle cx="375" cy="205" r="4"/><circle cx="170" cy="170" r="3"/><circle cx="340" cy="170" r="4"/><circle cx="250" cy="105" r="4"/></g>`;
  pos.forEach(([x, y, r], i) => (s += rose(x, y, r, colors[i % colors.length])));
  if (extras.includes('led')) {
    [[150, 190], [355, 200], [200, 105], [305, 100], [250, 95], [130, 260], [375, 262]].forEach(([x, y]) => {
      s += `<circle cx="${x}" cy="${y}" r="12" fill="#FFE9A8" opacity=".35"/><circle cx="${x}" cy="${y}" r="5" fill="#FFD76A"/>`;
    });
  }
  if (extras.includes('butterflies')) s += butterfly(150, 130, 1.1, '#8E6BBF') + butterfly(355, 120, 1, '#E58FB0') + butterfly(310, 70, 0.8, '#5B8FD6');
  // envoltura
  s += `<path d="M130 285 L250 275 L370 285 L300 440 L200 440 Z" fill="#FFF9F5" stroke="#E8D9D0" stroke-width="2"/>`;
  s += `<path d="M150 295 L250 285 L350 295 L295 430 L205 430 Z" fill="${c === 'multi' ? '#F8D7E5' : shade(hex(c), 0.7)}" opacity=".75"/>`;
  s += `<path d="M232 300 Q250 318 268 300 L262 330 Q250 322 238 330 Z" fill="${extras.includes('gold') ? '#C9A45C' : '#713C50'}"/>`;
  if (extras.includes('bear')) s += bear(375, 385);
  return s;
}

function box(c, extras) {
  const col = c === 'multi' ? '#E58FB0' : c;
  let s = `<rect x="110" y="250" width="280" height="170" rx="14" fill="${col}"/><rect x="110" y="250" width="280" height="170" rx="14" fill="none" stroke="${shade(col, -0.25)}" stroke-width="2"/>`;
  s += `<rect x="95" y="215" width="310" height="55" rx="12" fill="${shade(col, 0.15)}" stroke="${shade(col, -0.25)}" stroke-width="2"/>`;
  s += `<rect x="236" y="215" width="28" height="205" fill="${extras.includes('gold') ? '#C9A45C' : '#FFF9F5'}" opacity=".95"/>`;
  s += `<path d="M250 215 C200 150 150 190 220 215 Z M250 215 C300 150 350 190 280 215 Z" fill="${extras.includes('gold') ? '#C9A45C' : '#FFF9F5'}"/>`;
  s += rose(180, 190, 30, '#E58FB0') + rose(320, 190, 30, '#B5253F') + rose(250, 170, 28, '#F4ECE6');
  if (extras.includes('led')) s += `<g>${[130, 190, 250, 310, 370].map((x) => `<circle cx="${x}" cy="125" r="9" fill="#FFE9A8" opacity=".4"/><circle cx="${x}" cy="125" r="4" fill="#FFD76A"/>`).join('')}</g>`;
  if (extras.includes('bear')) s += bear(370, 330);
  return s;
}

function mug(c) {
  return `<ellipse cx="250" cy="420" rx="120" ry="16" fill="#00000012"/><rect x="150" y="190" width="200" height="220" rx="24" fill="#FFF9F5" stroke="#E8D9D0" stroke-width="3"/><path d="M350 230 Q430 240 410 320 Q395 365 350 360" fill="none" stroke="#E8D9D0" stroke-width="16" stroke-linecap="round"/>${rose(250, 295, 42, c)}<text x="250" y="375" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#713C50">tu mensaje aquí</text>`;
}
function frame(c) {
  return `<rect x="110" y="130" width="280" height="290" rx="10" fill="#C9A45C"/><rect x="130" y="150" width="240" height="250" fill="#FFF9F5"/><rect x="150" y="170" width="200" height="170" fill="${shade(hex(c), 0.6)}"/><circle cx="215" cy="230" r="22" fill="#fff" opacity=".8"/><path d="M150 340 L215 270 L260 315 L300 260 L350 340 Z" fill="${shade(hex(c), 0.2)}"/><text x="250" y="375" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="20" fill="#713C50">tu dedicatoria</text>`;
}
function letter(c) {
  return `<rect x="100" y="200" width="300" height="200" rx="10" fill="#FFF9F5" stroke="#E8D9D0" stroke-width="3"/><path d="M100 205 L250 320 L400 205" fill="none" stroke="#E8D9D0" stroke-width="3"/><circle cx="250" cy="320" r="30" fill="${hex(c)}"/><path d="M250 336 C228 318 232 300 250 310 C268 300 272 318 250 336 Z" fill="#fff"/>`;
}
function jar(c) {
  let s = `<rect x="190" y="150" width="120" height="40" rx="8" fill="#C9A45C"/><rect x="170" y="190" width="160" height="230" rx="40" fill="#ffffff" fill-opacity=".6" stroke="#E8D9D0" stroke-width="3"/>`;
  [[210, 360], [260, 380], [230, 320], [290, 340], [215, 270], [275, 290], [250, 235]].forEach(([x, y], i) => (s += `<rect x="${x - 16}" y="${y - 10}" width="32" height="20" rx="3" fill="${i % 2 ? '#F8D7E5' : shade(hex(c), 0.3)}" transform="rotate(${i * 23 - 40} ${x} ${y})"/>`));
  return s;
}
function keychain(c) {
  return `<circle cx="250" cy="150" r="40" fill="none" stroke="#C9A45C" stroke-width="10"/><rect x="244" y="188" width="12" height="40" fill="#C9A45C"/><rect x="190" y="228" width="120" height="150" rx="22" fill="${hex(c)}"/><rect x="204" y="242" width="92" height="122" rx="14" fill="#FFF9F5" opacity=".9"/><text x="250" y="312" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#713C50">tu nombre</text>`;
}
function choco(c) {
  let s = `<rect x="100" y="230" width="300" height="180" rx="16" fill="${shade(hex(c), -0.1)}"/><rect x="120" y="250" width="260" height="140" rx="10" fill="#4a2f38"/>`;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) s += `<circle cx="${160 + j * 45}" cy="${285 + i * 40}" r="16" fill="${(i + j) % 2 ? '#7A4A3A' : '#9B6B52'}"/>`;
  s += `<rect x="236" y="230" width="28" height="180" fill="#C9A45C"/>` + rose(250, 215, 28, hex(c));
  return s;
}
function ring() {
  return `<ellipse cx="250" cy="390" rx="130" ry="18" fill="#00000012"/><rect x="130" y="290" width="240" height="100" rx="14" fill="#713C50"/><rect x="130" y="270" width="240" height="40" rx="12" fill="#8a5068"/><circle cx="250" cy="330" r="26" fill="none" stroke="#C9A45C" stroke-width="8"/><path d="M250 296 L262 282 L250 268 L238 282 Z" fill="#E8F4FF" stroke="#9fbfe0" stroke-width="2"/>${rose(170, 230, 32, '#F4ECE6')}${rose(330, 230, 32, '#E58FB0')}`;
}

export async function GET(req) {
  const u = new URL(req.url);
  const k = u.searchParams.get('k') || 'bouquet';
  const raw = u.searchParams.get('c') || '#E58FB0';
  const c = raw === 'multi' ? 'multi' : hex(raw);
  const extras = (u.searchParams.get('x') || '').split(',');
  const base = c === 'multi' ? '#E58FB0' : c;
  const art =
    { bouquet: () => bouquet(c, extras), box: () => box(c, extras), mug: () => mug(base), frame: () => frame(base), letter: () => letter(base), jar: () => jar(base), keychain: () => keychain(base), choco: () => choco(base), ring }[k]?.() ?? bouquet(c, extras);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" role="img" aria-label="Imagen de demostración">
<defs><radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#FFF9F5"/><stop offset="1" stop-color="${shade(base, 0.78)}"/></radialGradient></defs>
<rect width="500" height="500" fill="url(#bg)"/>
<g opacity=".5" fill="#fff"><circle cx="70" cy="80" r="4"/><circle cx="430" cy="110" r="5"/><circle cx="450" cy="380" r="3"/><circle cx="55" cy="360" r="4"/></g>
${art}
<text x="250" y="488" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#713C50" opacity=".55">Imagen de demostración</text>
</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });
}
