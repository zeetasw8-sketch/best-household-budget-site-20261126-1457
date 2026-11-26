// Pembangun grafik SVG kecil — tanpa pustaka, tanpa jaringan.
// Semua grafik digambar dari angka yang sama dengan tabel di halaman.
import { fmtShort } from "./data.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// Donat pembagian belanja per kategori (tanpa tabungan).
export function donut(parts, size = 220) {
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 30;
  let acc = 0;
  let arcs = "";
  for (const p of parts) {
    if (p.value <= 0) continue;
    const a0 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((acc + p.value) / total) * Math.PI * 2 - Math.PI / 2;
    acc += p.value;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + inner * Math.cos(a1);
    const y2 = cy + inner * Math.sin(a1);
    const x3 = cx + inner * Math.cos(a0);
    const y3 = cy + inner * Math.sin(a0);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${x3.toFixed(1)} ${y3.toFixed(1)} Z" fill="${p.color}"><title>${esc(p.label)}: ${fmtShort(p.value)}</title></path>`;
  }
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donat pembagian belanja" class="chart-svg">${arcs}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-center-num">${fmtShort(total)}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-center-lab">total belanja</text></svg>`;
}

// Batang perbandingan bulan ini vs bulan lalu, per kategori.
export function compareBars(rows, width = 640) {
  const max = Math.max(...rows.map((r) => Math.max(r.now, r.prev)), 1);
  const rowH = 44;
  const height = rows.length * rowH + 8;
  const labelW = 110;
  const barW = width - labelW - 90;
  let out = "";
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const wNow = Math.max(2, (r.now / max) * barW);
    const wPrev = Math.max(2, (r.prev / max) * barW);
    out += `<text x="0" y="${y + 13}" class="bar-label">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y}" width="${wPrev.toFixed(0)}" height="9" rx="4" fill="#cbd5c3"><title>Bulan lalu: ${fmtShort(r.prev)}</title></rect>`;
    out += `<rect x="${labelW}" y="${y + 12}" width="${wNow.toFixed(0)}" height="9" rx="4" fill="${r.color}"><title>Bulan ini: ${fmtShort(r.now)}</title></rect>`;
    out += `<text x="${labelW + Math.max(wNow, wPrev) + 8}" y="${y + 19}" class="bar-value">${fmtShort(r.now)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Perbandingan belanja bulan ini dan bulan lalu" class="chart-svg">${out}</svg>`;
}

// Garis tren belanja 6 bulan.
export function trendLine(points, width = 640, height = 220) {
  const padL = 58;
  const padR = 14;
  const padT = 14;
  const padB = 28;
  const vals = points.map((p) => p.total);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const lo = min - (max - min) * 0.35;
  const hi = max + (max - min) * 0.35;
  const x = (i) => padL + (i * (width - padL - padR)) / (points.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (height - padT - padB);
  let path = "";
  let dots = "";
  let labels = "";
  points.forEach((p, i) => {
    path += (i === 0 ? "M " : "L ") + x(i).toFixed(1) + " " + y(p.total).toFixed(1) + " ";
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.total).toFixed(1)}" r="4.5" fill="#1d4d3b"><title>${esc(p.month)}: ${fmtShort(p.total)}</title></circle>`;
    labels += `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="bar-label">${esc(p.month)}</text>`;
    labels += `<text x="${x(i).toFixed(1)}" y="${(y(p.total) - 10).toFixed(1)}" text-anchor="middle" class="bar-value">${fmtShort(p.total)}</text>`;
  });
  const grid = [0.25, 0.5, 0.75]
    .map((f) => {
      const gy = padT + f * (height - padT - padB);
      return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="#e5e0d3" stroke-width="1"/>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Tren belanja enam bulan" class="chart-svg">${grid}<path d="${path}" fill="none" stroke="#1d4d3b" stroke-width="2.5" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}

// Bilah progres target tabungan.
export function progressBar(saved, target) {
  const p = Math.min(100, Math.max(0, (saved / target) * 100));
  return `<div class="progress" role="progressbar" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100" aria-label="Progres ${Math.round(p)} persen"><div class="progress-fill" style="width:${p.toFixed(1)}%"></div></div>`;
}
