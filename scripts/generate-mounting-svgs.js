#!/usr/bin/env node
/**
 * Generate CHIXIANG MOTOR 2D CAD Vector Mounting & Envelope Blueprints (SVG):
 *   - images/mounting/cg-air-cooled-mounting-dimensions.svg
 *   - images/mounting/hw-cg-water-cooled-mounting-dimensions.svg
 *   - images/mounting/horizontal-engine-mounting-dimensions.svg
 *
 * Strictly locks all measured coordinates from crankshaft datum (0, 0):
 *   - CG Cylinder tilt angle: 15 deg
 *   - CG Front mounting holes (2 x phi 9 mm): Upper (+95 mm F, +32 mm U), Lower (+66.5 mm F, -60 mm D)
 *   - CG Rear mounting holes (2 x phi 11 mm): Upper (-156.5 mm R, +70 mm U), Lower (-172 mm R, -92 mm D)
 *   - CG Air-Cooled envelope: H 430 mm x L 341 mm
 *   - HW / CG Water-Cooled envelope: H 446 mm x L 337 mm
 *   - Horizontal envelope: L 477 mm x H 280 mm; Upper mount (-60.5 mm R, +81 mm U);
 *     Lower mount (-170.5 mm R, -26 mm D); Countershaft (-116.5 mm R, 0 mm V) — no bolt dia claimed
 *
 * Usage:
 *   node scripts/generate-mounting-svgs.js
 *   node scripts/generate-mounting-svgs.js --check
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const checkOnly = process.argv.includes('--check');

const SCALE = 0.92; // 1 mm = 0.92 SVG px
const OX = 535;     // Crankshaft X datum
const OY = 496;     // Crankshaft Y datum

const sx = (xMm) => Number((OX + xMm * SCALE).toFixed(2));
const sy = (yMm) => Number((OY - yMm * SCALE).toFixed(2));
const rPx = (mm) => Number((mm * SCALE).toFixed(2));
const escapeXml = (str) => String(str ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const HOLES = [
  { id: 'FU', x: 95, y: 32, dia: 9, bossR: 12 },
  { id: 'FL', x: 66.5, y: -60, dia: 9, bossR: 12 },
  { id: 'RU', x: -156.5, y: 70, dia: 11, bossR: 14 },
  { id: 'RL', x: -172, y: -92, dia: 11, bossR: 14 }
];

function arrowHead(x1, y1, x2, y2, size = 7, width = 3) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const bx = x2 - ux * size;
  const by = y2 - uy * size;
  const px = -uy * width;
  const py = ux * width;
  return `<polygon points="${x2.toFixed(2)},${y2.toFixed(2)} ${(bx + px).toFixed(2)},${(by + py).toFixed(2)} ${(bx - px).toFixed(2)},${(by - py).toFixed(2)}" fill="#444444"/>`;
}

function dimHorizontal(x1, x2, dimY, anchorY1, anchorY2, label, labelSide = 'top') {
  const extDir1 = dimY < anchorY1 ? -1 : 1;
  const extDir2 = dimY < anchorY2 ? -1 : 1;
  const leftX = Math.min(x1, x2);
  const rightX = Math.max(x1, x2);
  const midX = (leftX + rightX) / 2;
  const textY = labelSide === 'top' ? dimY - 7 : dimY + 17;
  return [
    `<line x1="${x1.toFixed(2)}" y1="${anchorY1.toFixed(2)}" x2="${x1.toFixed(2)}" y2="${(dimY + extDir1 * 6).toFixed(2)}" stroke="#444444" stroke-width="0.9"/>`,
    `<line x1="${x2.toFixed(2)}" y1="${anchorY2.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${(dimY + extDir2 * 6).toFixed(2)}" stroke="#444444" stroke-width="0.9"/>`,
    `<line x1="${leftX.toFixed(2)}" y1="${dimY.toFixed(2)}" x2="${rightX.toFixed(2)}" y2="${dimY.toFixed(2)}" stroke="#444444" stroke-width="0.9"/>`,
    arrowHead(rightX, dimY, leftX, dimY),
    arrowHead(leftX, dimY, rightX, dimY),
    `<text x="${midX.toFixed(2)}" y="${textY.toFixed(2)}" text-anchor="middle" font-size="14" font-weight="600" fill="#111111">${label}</text>`
  ].join('\n    ');
}

function dimVertical(y1, y2, dimX, anchorX1, anchorX2, label, textAlign = 'left', customMidY = null) {
  const extDir1 = dimX < anchorX1 ? -1 : 1;
  const extDir2 = dimX < anchorX2 ? -1 : 1;
  const topY = Math.min(y1, y2);
  const botY = Math.max(y1, y2);
  const midY = (customMidY !== null ? customMidY : (topY + botY) / 2) + 5;
  const tx = textAlign === 'left' ? dimX - 9 : dimX + 9;
  const anchor = textAlign === 'left' ? 'end' : 'start';
  return [
    `<line x1="${anchorX1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${(dimX + extDir1 * 6).toFixed(2)}" y2="${y1.toFixed(2)}" stroke="#444444" stroke-width="0.9"/>`,
    `<line x1="${anchorX2.toFixed(2)}" y1="${y2.toFixed(2)}" x2="${(dimX + extDir2 * 6).toFixed(2)}" y2="${y2.toFixed(2)}" stroke="#444444" stroke-width="0.9"/>`,
    `<line x1="${dimX.toFixed(2)}" y1="${topY.toFixed(2)}" x2="${dimX.toFixed(2)}" y2="${botY.toFixed(2)}" stroke="#444444" stroke-width="0.9"/>`,
    arrowHead(dimX, botY, dimX, topY),
    arrowHead(dimX, topY, dimX, botY),
    `<text x="${tx.toFixed(2)}" y="${midY.toFixed(2)}" text-anchor="${anchor}" font-size="14" font-weight="600" fill="#111111">${label}</text>`
  ].join('\n    ');
}

function renderMountingHole(hole) {
  const cx = sx(hole.x);
  const cy = sy(hole.y);
  const holeR = rPx(hole.dia / 2);
  const bossR = rPx(hole.bossR);
  const cross = bossR + 5;
  return [
    `<circle cx="${cx}" cy="${cy}" r="${bossR}" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>`,
    `<circle cx="${cx}" cy="${cy}" r="${holeR}" fill="#f4f6f8" stroke="#111111" stroke-width="1.8"/>`,
    `<line x1="${(cx - cross).toFixed(2)}" y1="${cy}" x2="${(cx + cross).toFixed(2)}" y2="${cy}" stroke="#C62828" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>`,
    `<line x1="${cx}" y1="${(cy - cross).toFixed(2)}" x2="${cx}" y2="${(cy + cross).toFixed(2)}" stroke="#C62828" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>`
  ].join('\n    ');
}

function buildEngineSvg(spec) {
  const isWater = spec.variant === 'water';
  const xMin = spec.xMinMm;
  const xMax = xMin + spec.totalLengthMm;
  const yMin = spec.yMinMm;
  const yMax = yMin + spec.totalHeightMm;

  // Compute cylinder axis endpoints tilted +15 deg forward (right) from crankshaft datum
  const rad15 = (15 * Math.PI) / 180;
  const sin15 = Math.sin(rad15);
  const cos15 = Math.cos(rad15);

  const axisTopLen = 368;
  const axTopX = sx(axisTopLen * sin15);
  const axTopY = sy(axisTopLen * cos15);

  // Build crisp 15-deg cylinder + head polygon vertices in mm then project
  const cylPt = (alongMm, perpMm) => [
    sx(alongMm * sin15 + perpMm * cos15),
    sy(alongMm * cos15 - perpMm * sin15)
  ];

  // Outer cylinder + valve cover silhouette aligned strictly to xMin..xMax & yMin..yMax
  const cylLeftBot = cylPt(92, -62);
  const cylLeftMid = cylPt(228, -62);
  const headLeftTop = [sx(-52), sy(yMax - 36)];
  const coverLeft = [sx(-24), sy(yMax)];
  const coverRight = [sx(112), sy(yMax)];
  const headRightTop = [sx(138), sy(yMax - 30)];
  const cylRightTop = cylPt(228, 66);
  const cylRightBot = cylPt(96, 66);

  // Cooling fins along barrel and head (Air-cooled gets full fin stack; HW Water gets water-jacket + subtle lower cooling fins)
  const finLines = [];
  if (!isWater) {
    for (let along = 112; along <= 212; along += 16) {
      const p1 = cylPt(along, -60);
      const p2 = cylPt(along, 64);
      finLines.push(`<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#333333" stroke-width="1"/>`);
    }
    for (let along = 234; along <= 278; along += 14) {
      const p1 = cylPt(along, -66);
      const p2 = cylPt(along, 68);
      finLines.push(`<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#333333" stroke-width="1"/>`);
    }
  } else {
    // HW/CG Water-cooled barrel lower cooling ribs + clean smooth water jacket + top/lower coolant ports
    for (let along = 114; along <= 156; along += 14) {
      const p1 = cylPt(along, -60);
      const p2 = cylPt(along, 64);
      finLines.push(`<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#333333" stroke-width="1"/>`);
    }
    // Water jacket outer boundary box inside cylinder (no centered text crossing datum axis)
    const wj1 = cylPt(162, -58);
    const wj2 = cylPt(246, -58);
    const wj3 = cylPt(246, 62);
    const wj4 = cylPt(162, 62);
    finLines.push(
      `<polygon points="${wj1[0]},${wj1[1]} ${wj2[0]},${wj2[1]} ${wj3[0]},${wj3[1]} ${wj4[0]},${wj4[1]}" fill="none" stroke="#111111" stroke-width="1.3"/>`
    );
  }

  // Water coolant inlet/outlet pipes & water pump indicator ONLY on water-cooled blueprint
  // Callouts placed cleanly on right outer margin (x=885..1148), clear of Track 1 (x=740) and Track 2 (x=828)
  const waterOverlay = isWater ? `
    <!-- Top coolant outlet neck & hose stub -->
    <path d="M ${sx(114)} ${sy(yMax - 54)} L ${sx(144)} ${sy(yMax - 54)} L ${sx(152)} ${sy(yMax - 46)} L ${sx(152)} ${sy(yMax - 36)} L ${sx(138)} ${sy(yMax - 36)}" fill="#ffffff" stroke="#111111" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- Lower water pump housing & coolant inlet -->
    <circle cx="${sx(64)}" cy="${sy(-18)}" r="${rPx(24)}" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
    <path d="M ${sx(86)} ${sy(-22)} L ${sx(118)} ${sy(-22)} L ${sx(118)} ${sy(-10)} L ${sx(86)} ${sy(-10)}" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
    <polyline points="${sx(152)},${sy(yMax - 45)} 885,228 1148,228" fill="none" stroke="#444444" stroke-width="0.9"/>
    ${arrowHead(885, 228, sx(152), sy(yMax - 45), 6.5, 2.8)}
    <text x="1148" y="220" text-anchor="end" font-size="12" font-weight="700" fill="#111111">COOLANT OUTLET &amp; WATER JACKET</text>
    <polyline points="${sx(118)},${sy(-16)} 885,638 1148,638" fill="none" stroke="#444444" stroke-width="0.9"/>
    ${arrowHead(885, 638, sx(118), sy(-16), 6.5, 2.8)}
    <text x="1148" y="630" text-anchor="end" font-size="12" font-weight="700" fill="#111111">LOWER WATER PUMP / INLET</text>
  ` : '';

  // Key projected points for outer crankcase silhouette hitting exact xMin, xMax, yMin, yMax
  const xL = sx(xMin);
  const xR = sx(xMax);
  const yBot = sy(yMin);
  const yTop = sy(yMax);

  // Dimension tracks outside the silhouette (strictly clear of y<=56 top header strip & y>=694 title block)
  const yDimOverallLen = 84;
  const yDimTopX = 116;
  const arcR = 326;
  const arcStartX = OX;
  const arcStartY = OY - arcR;
  const arcEndX = OX + arcR * sin15;
  const arcEndY = OY - arcR * cos15;

  const yDimBotX = 640;
  const xDimLeft = 296;
  const xDimRightInner = 740;
  const xDimRightOuter = 828;

  const holesSvg = HOLES.map(renderMountingHole).join('\n    ');

  // Leader lines for Rear (2 x phi 11) and Front (2 x phi 9)
  const ruX = sx(-156.5);
  const ruY = sy(70);
  const rlX = sx(-172);
  const rlY = sy(-92);
  const fuX = sx(95);
  const fuY = sy(32);
  const flX = sx(66.5);
  const flY = sy(-60);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" width="1200" height="850" role="img" aria-labelledby="svg-title svg-desc" font-family="'Segoe UI', Arial, Helvetica, sans-serif">
  <title id="svg-title">${escapeXml(spec.titleTag)}</title>
  <desc id="svg-desc">${escapeXml(spec.descTag)}</desc>

  <!-- Pure White CAD Drawing Sheet -->
  <rect x="0" y="0" width="1200" height="850" fill="#ffffff"/>
  <rect x="18" y="18" width="1164" height="814" fill="none" stroke="#111111" stroke-width="1.5"/>

  <!-- Top Header Strip & Coordinate Orientation -->
  <line x1="18" y1="54" x2="1182" y2="54" stroke="#111111" stroke-width="1"/>
  <text x="34" y="41" font-size="13" font-weight="700" letter-spacing="0.5" fill="#111111">${escapeXml(spec.sheetHeader)}</text>
  <text x="1166" y="41" text-anchor="end" font-size="12" font-weight="600" fill="#444444">&lt;-- REAR (-X)   |   CRANKSHAFT ORIGIN (0, 0)   |   FRONT (+X) --&gt;</text>

  <!-- Top-Left Engineering Summary Note Box -->
  <g>
    <rect x="34" y="72" width="236" height="122" fill="#ffffff" stroke="#444444" stroke-width="0.9"/>
    <text x="46" y="94" font-size="12" font-weight="700" fill="#111111">DATUM &amp; COMMON INTERFACE</text>
    <text x="46" y="115" font-size="11.5" fill="#111111">Origin (0, 0): Crankshaft Center</text>
    <text x="46" y="134" font-size="11.5" fill="#111111">Tilt Angle: 15° Forward</text>
    <text x="46" y="153" font-size="11.5" fill="#111111">Front Holes: 2 × φ9 mm</text>
    <text x="46" y="172" font-size="11.5" fill="#111111">Rear Holes: 2 × φ11 mm</text>
    <text x="46" y="187" font-size="10.5" fill="#C62828">Dash-dot red: centerlines &amp; axes</text>
  </g>

  <!-- Engine Side Profile Mechanical Outline (2px #111111) -->
  <g id="engine-silhouette">
    <!-- Crankcase & gearbox profile spanning exact xMin..xMax and yMin..head-junction -->
    <path d="M ${xL} ${sy(78)}
             L ${sx(-156.5)} ${sy(88)}
             L ${sx(-108)} ${sy(78)}
             L ${sx(-68)} ${sy(90)}
             L ${cylLeftBot[0]} ${cylLeftBot[1]}
             L ${cylLeftMid[0]} ${cylLeftMid[1]}
             L ${headLeftTop[0]} ${headLeftTop[1]}
             L ${coverLeft[0]} ${coverLeft[1]}
             L ${coverRight[0]} ${coverRight[1]}
             L ${headRightTop[0]} ${headRightTop[1]}
             L ${cylRightTop[0]} ${cylRightTop[1]}
             L ${cylRightBot[0]} ${cylRightBot[1]}
             L ${sx(112)} ${sy(48)}
             L ${sx(112)} ${sy(30)}
             L ${sx(xMax)} ${sy(-14)}
             L ${sx(xMax)} ${sy(-48)}
             L ${sx(92)} ${sy(-78)}
             L ${sx(26)} ${sy(yMin)}
             L ${sx(-116)} ${sy(yMin)}
             L ${sx(-164)} ${sy(-104)}
             L ${sx(-182)} ${sy(-96)}
             L ${xL} ${sy(-78)}
             Z"
          fill="#ffffff" stroke="#111111" stroke-width="2" stroke-linejoin="round"/>

    <!-- Internal Crankcase Clutch Cover / Starter / Gearbox Detail Lines -->
    <circle cx="${OX}" cy="${OY}" r="${rPx(74)}" fill="none" stroke="#111111" stroke-width="1.3"/>
    <circle cx="${OX}" cy="${OY}" r="${rPx(22)}" fill="none" stroke="#111111" stroke-width="1.1"/>
    <ellipse cx="${sx(-108)}" cy="${sy(12)}" rx="${rPx(52)}" ry="${rPx(46)}" fill="none" stroke="#333333" stroke-width="1.1"/>
    <rect x="${sx(-132)}" y="${sy(86)}" width="${rPx(62)}" height="${rPx(28)}" rx="6" fill="none" stroke="#333333" stroke-width="1.1"/>
    ${finLines.join('\n    ')}
    ${waterOverlay}
  </g>

  <!-- Crankshaft Datum & 15-deg Cylinder Centerline Axes (0.8px #C62828 dash-dot) -->
  <g id="datum-axes">
    <!-- Crankshaft Horizontal Axis -->
    <line x1="${xDimLeft - 8}" y1="${OY}" x2="${xDimRightOuter + 12}" y2="${OY}" stroke="#C62828" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>
    <!-- Crankshaft Vertical Axis (starts at yDimTopX so it never cuts overall length text) -->
    <line x1="${OX}" y1="${yDimTopX - 6}" x2="${OX}" y2="${yDimBotX + 8}" stroke="#C62828" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>
    <!-- Cylinder 15 deg Axis -->
    <line x1="${OX}" y1="${OY}" x2="${axTopX}" y2="${axTopY}" stroke="#C62828" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>
    <!-- Datum Crosshair Marker + Clean Halo Label -->
    <circle cx="${OX}" cy="${OY}" r="5" fill="#ffffff" stroke="#C62828" stroke-width="1.2"/>
    <path d="M ${OX} ${OY} L ${OX + 5} ${OY} A 5 5 0 0 1 ${OX} ${OY + 5} Z" fill="#C62828"/>
    <rect x="${OX - 86}" y="${OY + 11}" width="78" height="16" rx="2" fill="#ffffff" opacity="0.96"/>
    <text x="${OX - 11}" y="${OY + 23}" text-anchor="end" font-size="11" font-weight="700" fill="#C62828" paint-order="stroke" stroke="#ffffff" stroke-width="4" stroke-linejoin="round">DATUM (0, 0)</text>
  </g>

  <!-- Four Suspension Mounting Holes -->
  <g id="mounting-holes">
    ${holesSvg}
  </g>

  <!-- Dimension Lines, Extension Lines & Solid Arrowheads (0.9px #444444) -->
  <g id="dimensions">
    <!-- Overall Length (Topmost track) -->
    ${dimHorizontal(xL, xR, yDimOverallLen, sy(78), sy(-14), `${spec.totalLengthMm}`, 'top')}

    <!-- Top X Coordinates from Crankshaft Datum -->
    ${dimHorizontal(ruX, OX, yDimTopX, ruY, OY, '156.5', 'top')}
    ${dimHorizontal(OX, fuX, yDimTopX, OY, fuY, '95', 'top')}

    <!-- 15 deg Cylinder Tilt Angle Arc above Valve Cover -->
    <path d="M ${arcStartX} ${arcStartY} A ${arcR} ${arcR} 0 0 1 ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}" fill="none" stroke="#444444" stroke-width="0.9"/>
    ${arrowHead(arcStartX + 12, arcStartY, arcStartX, arcStartY, 6, 2.5)}
    ${arrowHead(arcEndX - 12, arcEndY - 3, arcEndX, arcEndY, 6, 2.5)}
    <text x="${(OX + 46).toFixed(2)}" y="${(arcStartY - 6).toFixed(2)}" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">15°</text>

    <!-- Bottom X Coordinates from Crankshaft Datum -->
    ${dimHorizontal(rlX, OX, yDimBotX, rlY, OY, '172', 'top')}
    ${dimHorizontal(OX, flX, yDimBotX, OY, flY, '66.5', 'top')}

    <!-- Left Y Coordinates (Rear Holes) -->
    ${dimVertical(ruY, OY, xDimLeft, ruX, OX, '70', 'left')}
    ${dimVertical(OY, rlY, xDimLeft, OX, rlX, '92', 'left')}

    <!-- Right Y Coordinates (Front Holes) -->
    ${dimVertical(fuY, OY, xDimRightInner, fuX, OX, '32', 'right')}
    ${dimVertical(OY, flY, xDimRightInner, OX, flX, '60', 'right')}

    <!-- Overall Height (Outer Right Track) -->
    ${dimVertical(yTop, yBot, xDimRightOuter, sx(112), sx(26), `${spec.totalHeightMm}`, 'right', 318)}

    <!-- Rear Hole Callout Leader (2 x phi 11 mm) -->
    <polyline points="${(ruX - 10).toFixed(2)},${ruY} 198,370 52,370" fill="none" stroke="#444444" stroke-width="0.9"/>
    <polyline points="${(rlX - 10).toFixed(2)},${rlY} 198,592 52,592" fill="none" stroke="#444444" stroke-width="0.9"/>
    ${arrowHead(198, 370, ruX - 10, ruY, 6.5, 2.8)}
    ${arrowHead(198, 592, rlX - 10, rlY, 6.5, 2.8)}
    <text x="52" y="362" font-size="13" font-weight="700" fill="#111111">2 × φ11 mm (REAR UPPER)</text>
    <text x="52" y="584" font-size="13" font-weight="700" fill="#111111">2 × φ11 mm (REAR LOWER)</text>

    <!-- Front Hole Callout Leader (2 x phi 9 mm) -->
    <polyline points="${(fuX + 10).toFixed(2)},${fuY} 885,392 1148,392" fill="none" stroke="#444444" stroke-width="0.9"/>
    <polyline points="${(flX + 10).toFixed(2)},${flY} 885,574 1148,574" fill="none" stroke="#444444" stroke-width="0.9"/>
    ${arrowHead(885, 392, fuX + 10, fuY, 6.5, 2.8)}
    ${arrowHead(885, 574, flX + 10, flY, 6.5, 2.8)}
    <text x="1148" y="384" text-anchor="end" font-size="13" font-weight="700" fill="#111111">2 × φ9 mm (FRONT UPPER)</text>
    <text x="1148" y="566" text-anchor="end" font-size="13" font-weight="700" fill="#111111">2 × φ9 mm (FRONT LOWER)</text>
  </g>

  <!-- Standard Engineering Title Block (Bottom-Right) -->
  <g id="title-block">
    <rect x="650" y="694" width="532" height="138" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
    <line x1="650" y1="732" x2="1182" y2="732" stroke="#111111" stroke-width="1"/>
    <line x1="1040" y1="694" x2="1040" y2="732" stroke="#111111" stroke-width="1"/>
    <line x1="650" y1="766" x2="1182" y2="766" stroke="#111111" stroke-width="1"/>
    <line x1="650" y1="798" x2="1182" y2="798" stroke="#111111" stroke-width="1"/>

    <text x="664" y="719" font-size="16" font-weight="700" letter-spacing="0.5" fill="#111111">CHIXIANG MOTOR</text>
    <text x="1111" y="718" text-anchor="middle" font-size="13.5" font-weight="700" fill="#111111">UNIT: mm</text>

    <text x="664" y="754" font-size="13.5" font-weight="700" fill="#111111">${escapeXml(spec.modelBlockTitle)}</text>
    <text x="664" y="787" font-size="12" font-weight="600" fill="#444444">STANDARD CHINA CG MOUNTING FOOTPRINT</text>
    <text x="664" y="819" font-size="11" fill="#444444">Reference mounting coordinates from crankshaft datum. Confirm final tolerances on formal PI.</text>
  </g>
</svg>
`;
}

function buildHorizontalSvg(spec) {
  const hScale = 1.05;
  const hOx = 640;
  const hOy = 415;
  const hx = (xMm) => Number((hOx + xMm * hScale).toFixed(2));
  const hy = (yMm) => Number((hOy - yMm * hScale).toFixed(2));
  const hr = (mm) => Number((mm * hScale).toFixed(2));

  const xMin = -222;
  const xMax = xMin + spec.totalLengthMm; // +255
  const yMin = -135;
  const yMax = yMin + spec.totalHeightMm; // +145

  const umX = hx(-60.5);
  const umY = hy(81);
  const lmX = hx(-170.5);
  const lmY = hy(-26);
  const csX = hx(-116.5);
  const csY = hy(0);

  const xL = hx(xMin);
  const xR = hx(xMax);
  const yTop = hy(yMax);
  const yBot = hy(yMin);

  const yDimOverallLen = 96;
  const yDimUpperX = 140;
  const yDimCounterX = 602;
  const yDimLowerX = 642;
  const xDimLeft = 342;
  const xDimRight = 968;

  const drawUnratedLug = (cx, cy, bossR = 13, holeR = 5) => [
    `<circle cx="${cx}" cy="${cy}" r="${hr(bossR)}" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>`,
    `<circle cx="${cx}" cy="${cy}" r="${hr(holeR)}" fill="#f4f6f8" stroke="#111111" stroke-width="1.8"/>`,
    `<line x1="${(cx - hr(bossR) - 5).toFixed(2)}" y1="${cy}" x2="${(cx + hr(bossR) + 5).toFixed(2)}" y2="${cy}" stroke="#C62828" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>`,
    `<line x1="${cx}" y1="${(cy - hr(bossR) - 5).toFixed(2)}" x2="${cx}" y2="${(cy + hr(bossR) + 5).toFixed(2)}" stroke="#C62828" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>`
  ].join('\n    ');

  const barrelFins = [];
  for (let xMm = 68; xMm <= 160; xMm += 18) {
    barrelFins.push(`<line x1="${hx(xMm)}" y1="${hy(66)}" x2="${hx(xMm)}" y2="${hy(-48)}" stroke="#333333" stroke-width="1"/>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" width="1200" height="850" role="img" aria-labelledby="svg-title svg-desc" font-family="'Segoe UI', Arial, Helvetica, sans-serif">
  <title id="svg-title">${escapeXml(spec.titleTag)}</title>
  <desc id="svg-desc">${escapeXml(spec.descTag)}</desc>

  <!-- Pure White CAD Drawing Sheet -->
  <rect x="0" y="0" width="1200" height="850" fill="#ffffff"/>
  <rect x="18" y="18" width="1164" height="814" fill="none" stroke="#111111" stroke-width="1.5"/>

  <!-- Top Header Strip & Coordinate Orientation -->
  <line x1="18" y1="54" x2="1182" y2="54" stroke="#111111" stroke-width="1"/>
  <text x="34" y="41" font-size="13" font-weight="700" letter-spacing="0.5" fill="#111111">${escapeXml(spec.sheetHeader)}</text>
  <text x="1166" y="41" text-anchor="end" font-size="12" font-weight="600" fill="#444444">&lt;-- REAR (-X)   |   CRANKSHAFT ORIGIN (0, 0)   |   FRONT (+X) --&gt;</text>

  <!-- Top-Left Engineering Summary Box -->
  <g>
    <rect x="34" y="72" width="268" height="122" fill="#ffffff" stroke="#444444" stroke-width="0.9"/>
    <text x="46" y="94" font-size="12" font-weight="700" fill="#111111">DATUM &amp; COMMON INTERFACE</text>
    <text x="46" y="115" font-size="11.5" fill="#111111">Origin (0, 0): Crankshaft Center</text>
    <text x="46" y="134" font-size="11.5" fill="#111111">Upper Mount: 60.5 Rear, 81 Up</text>
    <text x="46" y="153" font-size="11.5" fill="#111111">Lower Mount: 170.5 Rear, 26 Down</text>
    <text x="46" y="172" font-size="11.5" fill="#111111">Countershaft: 116.5 Rear (CL)</text>
    <text x="46" y="187" font-size="10.5" fill="#C62828">Dash-dot red: centerlines &amp; axes</text>
  </g>

  <!-- Horizontal Engine Side Profile Mechanical Outline (2px #111111) -->
  <g id="engine-silhouette">
    <path d="M ${xL} ${hy(40)}
             L ${hx(-196)} ${hy(72)}
             L ${hx(-106)} ${hy(82)}
             L ${hx(-76)} ${hy(122)}
             L ${hx(-18)} ${hy(122)}
             L ${hx(20)} ${hy(74)}
             L ${hx(52)} ${hy(70)}
             L ${hx(168)} ${hy(76)}
             L ${hx(180)} ${hy(yMax)}
             L ${hx(236)} ${hy(yMax)}
             L ${xR} ${hy(90)}
             L ${xR} ${hy(-26)}
             L ${hx(234)} ${hy(-68)}
             L ${hx(172)} ${hy(-68)}
             L ${hx(164)} ${hy(-52)}
             L ${hx(50)} ${hy(-56)}
             L ${hx(26)} ${hy(-88)}
             L ${hx(-12)} ${hy(-110)}
             L ${hx(-38)} ${hy(yMin)}
             L ${hx(-108)} ${hy(yMin)}
             L ${hx(-142)} ${hy(-100)}
             L ${hx(-198)} ${hy(-80)}
             L ${xL} ${hy(-44)}
             Z"
          fill="#ffffff" stroke="#111111" stroke-width="2" stroke-linejoin="round"/>

    <!-- Crankcase Clutch Cover, Gearbox Profile & Horizontal Cylinder Fins -->
    <circle cx="${hOx}" cy="${hOy}" r="${hr(62)}" fill="none" stroke="#111111" stroke-width="1.3"/>
    <circle cx="${hOx}" cy="${hOy}" r="${hr(20)}" fill="none" stroke="#111111" stroke-width="1.1"/>
    <rect x="${hx(-90)}" y="${hy(116)}" width="${hr(82)}" height="${hr(26)}" rx="6" fill="none" stroke="#333333" stroke-width="1.1"/>
    <circle cx="${csX}" cy="${csY}" r="${hr(16)}" fill="none" stroke="#111111" stroke-width="1.3"/>
    <circle cx="${csX}" cy="${csY}" r="${hr(7)}" fill="#f4f6f8" stroke="#111111" stroke-width="1.5"/>
    <line x1="${hx(172)}" y1="${hy(76)}" x2="${hx(172)}" y2="${hy(-66)}" stroke="#111111" stroke-width="1.3"/>
    ${barrelFins.join('\n    ')}
  </g>

  <!-- Datum & Shaft Centerline Axes (0.8px #C62828 dash-dot) -->
  <g id="datum-axes">
    <!-- Horizontal Crankshaft / Countershaft Axis -->
    <line x1="${xDimLeft - 8}" y1="${hOy}" x2="${xDimRight + 10}" y2="${hOy}" stroke="#C62828" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>
    <!-- Vertical Crankshaft Axis (kept below Overall Length label) -->
    <line x1="${hOx}" y1="${yDimUpperX - 8}" x2="${hOx}" y2="${yDimLowerX + 8}" stroke="#C62828" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>
    <!-- Countershaft Crosshair -->
    <line x1="${csX}" y1="${(csY - 26).toFixed(2)}" x2="${csX}" y2="${(csY + 26).toFixed(2)}" stroke="#C62828" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>
    <!-- Datum Crosshair Marker -->
    <circle cx="${hOx}" cy="${hOy}" r="5" fill="#ffffff" stroke="#C62828" stroke-width="1.2"/>
    <path d="M ${hOx} ${hOy} L ${hOx + 5} ${hOy} A 5 5 0 0 1 ${hOx} ${hOy + 5} Z" fill="#C62828"/>
    <rect x="${hOx + 10}" y="${hOy - 22}" width="78" height="16" rx="2" fill="#ffffff" opacity="0.96"/>
    <text x="${hOx + 13}" y="${hOy - 10}" font-size="11" font-weight="700" fill="#C62828" paint-order="stroke" stroke="#ffffff" stroke-width="4" stroke-linejoin="round">DATUM (0, 0)</text>
  </g>

  <!-- Dual Suspension Mounting Lugs (no unapproved hole diameters stated) -->
  <g id="mounting-holes">
    ${drawUnratedLug(umX, umY)}
    ${drawUnratedLug(lmX, lmY)}
  </g>

  <!-- Dimension Lines, Extension Lines & Solid Arrowheads (0.9px #444444) -->
  <g id="dimensions">
    <!-- Overall Length 477 mm -->
    ${dimHorizontal(xL, xR, yDimOverallLen, hy(40), hy(90), '477', 'top')}

    <!-- Upper Mount Horizontal Coordinate 60.5 mm -->
    ${dimHorizontal(umX, hOx, yDimUpperX, umY, hOy, '60.5', 'top')}

    <!-- Countershaft Horizontal Coordinate 116.5 mm -->
    ${dimHorizontal(csX, hOx, yDimCounterX, csY, hOy, '116.5', 'top')}

    <!-- Lower Mount Horizontal Coordinate 170.5 mm -->
    ${dimHorizontal(lmX, hOx, yDimLowerX, lmY, hOy, '170.5', 'top')}

    <!-- Left Vertical Y Coordinates: Upper 81 mm, Lower 26 mm -->
    ${dimVertical(umY, hOy, xDimLeft, umX, hOx, '81', 'left')}
    ${dimVertical(hOy, lmY, xDimLeft, hOx, lmX, '26', 'left')}

    <!-- Right Vertical Overall Height 280 mm -->
    ${dimVertical(yTop, yBot, xDimRight, hx(236), hx(-38), '280', 'right')}

    <!-- Callout Leaders -->
    <polyline points="${(umX - 14).toFixed(2)},${umY} 248,266 52,266" fill="none" stroke="#444444" stroke-width="0.9"/>
    ${arrowHead(248, 266, umX - 14, umY, 6.5, 2.8)}
    <text x="52" y="258" font-size="13" font-weight="700" fill="#111111">UPPER MOUNTING LUG</text>

    <polyline points="${(lmX - 14).toFixed(2)},${lmY} 248,510 52,510" fill="none" stroke="#444444" stroke-width="0.9"/>
    ${arrowHead(248, 510, lmX - 14, lmY, 6.5, 2.8)}
    <text x="52" y="502" font-size="13" font-weight="700" fill="#111111">LOWER MOUNTING LUG</text>

    <polyline points="${(csX - 10).toFixed(2)},${(csY + 12).toFixed(2)} 310,592 52,592" fill="none" stroke="#444444" stroke-width="0.9"/>
    ${arrowHead(310, 592, csX - 10, csY + 12, 6.5, 2.8)}
    <text x="52" y="584" font-size="12.5" font-weight="700" fill="#111111">COUNTERSHAFT / OUTPUT SHAFT</text>
  </g>

  <!-- Standard Engineering Title Block (Bottom-Right) -->
  <g id="title-block">
    <rect x="650" y="694" width="532" height="138" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
    <line x1="650" y1="732" x2="1182" y2="732" stroke="#111111" stroke-width="1"/>
    <line x1="1040" y1="694" x2="1040" y2="732" stroke="#111111" stroke-width="1"/>
    <line x1="650" y1="766" x2="1182" y2="766" stroke="#111111" stroke-width="1"/>
    <line x1="650" y1="798" x2="1182" y2="798" stroke="#111111" stroke-width="1"/>

    <text x="664" y="719" font-size="16" font-weight="700" letter-spacing="0.5" fill="#111111">CHIXIANG MOTOR</text>
    <text x="1111" y="718" text-anchor="middle" font-size="13.5" font-weight="700" fill="#111111">UNIT: mm</text>

    <text x="664" y="754" font-size="13.5" font-weight="700" fill="#111111">${escapeXml(spec.modelBlockTitle)}</text>
    <text x="664" y="787" font-size="12" font-weight="600" fill="#444444">STANDARD CHINA HORIZONTAL MOUNTING FOOTPRINT</text>
    <text x="664" y="819" font-size="11" fill="#444444">Reference mounting coordinates from crankshaft datum. Confirm final tolerances on formal PI.</text>
  </g>
</svg>
`;
}

const SPECS = [
  {
    file: 'images/mounting/cg-air-cooled-mounting-dimensions.svg',
    variant: 'air',
    totalHeightMm: 430,
    totalLengthMm: 341,
    xMinMm: -186,
    yMinMm: -118,
    sheetHeader: '2D ENGINE MOUNTING & ENVELOPE DRAWING — CG AIR-COOLED SERIES',
    modelBlockTitle: 'CG AIR-COOLED ENGINE SERIES (125–250 CC)',
    titleTag: 'CHIXIANG MOTOR CG Air-Cooled Engine 2D Mounting Coordinates & Envelope Blueprint (430 × 341 mm)',
    descTag: 'CAD side-view mounting dimension diagram for CHIXIANG MOTOR Air-Cooled CG Series (CG125–CG250): 430 mm height x 341 mm length, 15 degree cylinder tilt, front 2 x phi 9 mm mounts (+95/+32 mm and +66.5/-60 mm), rear 2 x phi 11 mm mounts (-156.5/+70 mm and -172/-92 mm) from crankshaft center (0, 0).'
  },
  {
    file: 'images/mounting/hw-cg-water-cooled-mounting-dimensions.svg',
    variant: 'water',
    totalHeightMm: 446,
    totalLengthMm: 337,
    xMinMm: -185,
    yMinMm: -122,
    sheetHeader: '2D ENGINE MOUNTING & ENVELOPE DRAWING — HW / CG WATER-COOLED SERIES',
    modelBlockTitle: 'HW / CG WATER-COOLED ENGINE SERIES (150–350 CC)',
    titleTag: 'CHIXIANG MOTOR HW / CG Water-Cooled Engine 2D Mounting Coordinates & Envelope Blueprint (446 × 337 mm)',
    descTag: 'CAD side-view mounting dimension diagram for CHIXIANG MOTOR HW and CG Water-Cooled Series (CG150SB–CG250SB / HW200–HW350): 446 mm height x 337 mm length, 15 degree cylinder tilt, front 2 x phi 9 mm mounts (+95/+32 mm and +66.5/-60 mm), rear 2 x phi 11 mm mounts (-156.5/+70 mm and -172/-92 mm) from crankshaft center (0, 0).'
  },
  {
    file: 'images/mounting/horizontal-engine-mounting-dimensions.svg',
    variant: 'horizontal',
    totalHeightMm: 280,
    totalLengthMm: 477,
    sheetHeader: '2D ENGINE MOUNTING & ENVELOPE DRAWING — HORIZONTAL ENGINE SERIES',
    modelBlockTitle: 'HORIZONTAL ENGINE SERIES (110–150 CC)',
    titleTag: 'CHIXIANG MOTOR Horizontal Engine 2D Mounting Coordinates & Envelope Blueprint (477 × 280 mm)',
    descTag: 'CAD side-view mounting dimension diagram for CHIXIANG MOTOR Horizontal Engine Series (110–150 cc): 477 mm total length x 280 mm total height, upper mount (-60.5 mm rear, +81 mm up), lower mount (-170.5 mm rear, -26 mm down), countershaft / output shaft (-116.5 mm rear on crankshaft horizontal centerline) from crankshaft datum (0, 0).'
  }
];

function main() {
  let stale = 0;
  for (const spec of SPECS) {
    const abs = path.join(ROOT, spec.file);
    const next = spec.variant === 'horizontal' ? buildHorizontalSvg(spec) : buildEngineSvg(spec);
    const cur = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : '';
    if (cur !== next) {
      stale += 1;
      if (checkOnly) {
        console.error(`STALE ${spec.file}`);
      } else {
        fs.mkdirSync(path.dirname(abs), { recursive: true });
        fs.writeFileSync(abs, next, 'utf8');
        console.log(`Generated ${spec.file}`);
      }
    }
  }
  if (checkOnly) {
    console.log(`${stale} mounting SVG files need updates.`);
    process.exit(stale ? 1 : 0);
  }
  if (!stale) console.log('0 mounting SVG files need updates.');
}

main();
