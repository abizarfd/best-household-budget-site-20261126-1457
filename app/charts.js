// Small SVG charts, drawn by hand — no library, no network.
// Every chart is built from the household's own figures in data.js.
export function donut(parts, size) {
  // parts: [{label, value, color}]. Returns an SVG donut with a hole
  // showing the total in the middle.
  const total = parts.reduce((s, p) => s + p.value, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 6, hole = r * 0.62;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const arcs = parts.map((p) => {
    const frac = total === 0 ? 0 : p.value / total;
    const len = Math.max(frac * circ - 2, 0.5);
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="26" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += frac * circ;
    return el;
  }).join("");
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by envelope, total $${total.toLocaleString("en-US")}">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e7dfc9" stroke-width="26" />
    ${arcs}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="700" fill="#22301f">$${total.toLocaleString("en-US")}</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#4c584a">spent in envelopes</text>
  </svg>`;
}

export function monthBars(months, width, height) {
  // Grouped bars: income (outline) vs spent (filled) for six months.
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent))) * 1.08;
  const padL = 8, padB = 24, padT = 8;
  const plotW = width - padL * 2, plotH = height - padB - padT;
  const slot = plotW / months.length;
  const barW = Math.min(26, slot * 0.28);
  let out = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Income and spending, June to November 2026">`;
  months.forEach((m, i) => {
    const x = padL + i * slot + slot / 2;
    const hInc = (m.income / max) * plotH;
    const hSp = (m.spent / max) * plotH;
    out += `<rect x="${(x - barW - 3).toFixed(1)}" y="${(padT + plotH - hInc).toFixed(1)}" width="${barW}" height="${hInc.toFixed(1)}" fill="none" stroke="#2e7d4f" stroke-width="2" rx="2" />`;
    out += `<rect x="${(x + 3).toFixed(1)}" y="${(padT + plotH - hSp).toFixed(1)}" width="${barW}" height="${hSp.toFixed(1)}" fill="#2e7d4f" rx="2" />`;
    out += `<text x="${x.toFixed(1)}" y="${height - 6}" text-anchor="middle" font-size="12" fill="#4c584a">${m.month}</text>`;
    out += `<text x="${(x + 3 + barW / 2).toFixed(1)}" y="${(padT + plotH - hSp + 16).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">$${(m.spent / 1000).toFixed(1)}k</text>`;
  });
  out += `<text x="${padL}" y="${padT + 2}" font-size="12" fill="#4c584a">▢ income&nbsp;&nbsp;■ spent</text>`;
  out += `</svg>`;
  return out;
}

export function sparkline(values, width, height, color) {
  // A thin line of the last six months' spending, for the dashboard.
  const max = Math.max(...values) * 1.1, min = Math.min(...values) * 0.9;
  const stepX = width / (values.length - 1);
  const y = (v) => height - 4 - ((v - min) / (max - min)) * (height - 8);
  const pts = values.map((v, i) => `${(i * stepX).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" role="img" aria-label="Spending trend, June to November">
    <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
    ${values.map((v, i) => `<circle cx="${(i * stepX).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3" fill="${color}" />`).join("")}
  </svg>`;
}
