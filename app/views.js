// Perender tujuh halaman — tiap halaman membaca state yang sama dari data.js
// dan menggambar ulang dari angka yang sama, jadi tabel dan grafik selalu cocok.
import {
  FAMILY, INCOME, TOTAL_INCOME, CATEGORIES, ACTUAL_PREV, TREND,
  actualByCategory, sumBudget, sumActual, sumSpending,
  fmt, fmtShort, pct, dateId, monthsToGoal,
} from "./data.js";
import { donut, compareBars, trendLine, progressBar } from "./charts.js";

function catLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

function catColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : "#888";
}

function verdict(state) {
  const actual = actualByCategory(state);
  const spent = sumSpending(actual);
  const saved = actual.tabungan;
  const remaining = TOTAL_INCOME - sumActual(actual);
  const over = CATEGORIES.filter((c) => c.id !== "tabungan" && actual[c.id] > state.budget[c.id]);
  if (remaining < 0) {
    return { tone: "bad", title: "Bulan ini tekor " + fmt(-remaining), text: "Pengeluaran melewati penghasilan. Kurangi kategori yang melewati anggaran (" + over.map((c) => c.label).join(", ") + ") atau geser anggaran di halaman Perencana." };
  }
  if (over.length > 0) {
    return { tone: "warn", title: "Masih aman, tapi " + over.length + " kategori melewati anggaran", text: over.map((c) => c.label + " lebih " + fmt(actual[c.id] - state.budget[c.id])).join("; ") + ". Total sisa bulan ini " + fmt(remaining) + " — cukup, tapi jangan tambah belanja di kategori itu." };
  }
  return { tone: "good", title: "Keuangan bulan ini sehat", text: "Semua kategori masih dalam anggaran. Belanja " + fmt(spent) + ", tabungan " + fmt(saved) + " (" + pct(saved, TOTAL_INCOME) + "% dari penghasilan), sisa " + fmt(remaining) + "." };
}

// ---------- 1. Dasbor ----------
export function viewDashboard(state) {
  const actual = actualByCategory(state);
  const spent = sumSpending(actual);
  const remaining = TOTAL_INCOME - sumActual(actual);
  const v = verdict(state);
  const parts = CATEGORIES.filter((c) => c.id !== "tabungan").map((c) => ({ label: c.label, value: actual[c.id], color: c.color }));
  const rows = CATEGORIES.filter((c) => c.id !== "tabungan").map((c) => ({ label: c.label, now: actual[c.id], prev: ACTUAL_PREV[c.id], color: c.color }));
  const top = [...parts].sort((a, b) => b.value - a.value).slice(0, 3);
  return `
  <section class="hero">
    <p class="eyebrow">${FAMILY.month} &middot; ${FAMILY.name} &middot; ${FAMILY.members} &middot; ${FAMILY.city}</p>
    <h1>Uang keluarga bulan ini, sekali lihat langsung jelas.</h1>
    <p class="lede">Penghasilan ${fmt(TOTAL_INCOME)} sebulan. Belanja ${fmt(spent)}, tabungan ${fmt(actual.tabungan)}, sisa ${fmt(remaining)}. Semua angka di halaman ini dihitung dari daftar pengeluaran yang sama — tidak ada angka hiasan.</p>
  </section>
  <section class="cards">
    <article class="card"><p class="card-label">Penghasilan</p><p class="card-num">${fmt(TOTAL_INCOME)}</p><p class="card-sub">Gaji ${fmt(INCOME[0].amount)} + usaha sampingan ${fmt(INCOME[1].amount)}</p></article>
    <article class="card"><p class="card-label">Belanja bulan ini</p><p class="card-num">${fmt(spent)}</p><p class="card-sub">Bulan lalu ${fmt(sumSpending(ACTUAL_PREV))} &middot; ${spent > sumSpending(ACTUAL_PREV) ? "naik" : "turun"} ${fmt(Math.abs(spent - sumSpending(ACTUAL_PREV)))}</p></article>
    <article class="card"><p class="card-label">Tabungan</p><p class="card-num">${fmt(actual.tabungan)}</p><p class="card-sub">${pct(actual.tabungan, TOTAL_INCOME)}% dari penghasilan</p></article>
    <article class="card"><p class="card-label">Sisa bulan ini</p><p class="card-num">${fmt(remaining)}</p><p class="card-sub">${remaining >= 0 ? "Masih ada untuk jaga-jaga" : "Melewati penghasilan"}</p></article>
  </section>
  <section class="verdict verdict-${v.tone}"><h2>${v.title}</h2><p>${v.text}</p></section>
  <section class="split">
    <article class="panel"><h2>Belanja per kategori</h2>${donut(parts)}
      <ul class="legend">${parts.map((p) => `<li><span class="dot" style="background:${p.color}"></span>${p.label} <strong>${fmt(p.value)}</strong> (${pct(p.value, spent)}%)</li>`).join("")}</ul>
    </article>
    <article class="panel"><h2>Bulan ini vs bulan lalu</h2><p class="muted">Batang hijau: ${FAMILY.month}. Batang abu-abu: ${FAMILY.prevMonth}.</p>${compareBars(rows)}
      <p class="muted">Kategori terbesar: ${top.map((t) => t.label + " " + fmt(t.value)).join(", ")}.</p>
    </article>
  </section>
  <section class="panel"><h2>Yang perlu diperhatikan minggu ini</h2>
    <ul class="tips">
      <li><strong>Makanan ${fmt(actual.makanan)}</strong> — ${pct(actual.makanan, spent)}% dari belanja. Masak di rumah 4 kali seminggu bisa memangkas sekitar Rp 400.000 sebulan.</li>
      <li><strong>Tagihan belum dibayar:</strong> ${state.bills.filter((b) => !b.paid).map((b) => b.name + " " + fmt(b.amount)).join(", ")} — total ${fmt(state.bills.filter((b) => !b.paid).reduce((a, b) => a + b.amount, 0))}. Cek di halaman <a href="#/tagihan">Tagihan</a>.</li>
      <li><strong>Dana darurat</strong> sudah ${fmt(state.goals[0].saved)} dari target ${fmt(state.goals[0].target)} — ${monthsToGoal(state.goals[0])} bulan lagi bila setoran ${fmt(state.goals[0].monthly)} per bulan dipertahankan.</li>
    </ul>
  </section>`;
}

// ---------- 2. Perencana anggaran ----------
export function viewPlanner(state) {
  const total = sumBudget(state.budget);
  const actual = actualByCategory(state);
  const diff = TOTAL_INCOME - total;
  const rows = CATEGORIES.map((c) => {
    const b = state.budget[c.id];
    const a = actual[c.id];
    const over = c.id !== "tabungan" && a > b;
    return `<tr>
      <td><span class="dot" style="background:${c.color}"></span> ${c.label}</td>
      <td><input type="range" min="0" max="3000000" step="50000" value="${b}" data-budget="${c.id}" aria-label="Anggaran ${c.label}"></td>
      <td><input type="number" min="0" step="50000" value="${b}" data-budget-num="${c.id}" aria-label="Anggaran ${c.label} dalam rupiah"> </td>
      <td>${fmt(a)}</td>
      <td class="${over ? "over" : ""}">${over ? "Lebih " + fmt(a - b) : "Dalam anggaran"}</td>
    </tr>`;
  }).join("");
  return `
  <section class="hero"><p class="eyebrow">Perencana anggaran &middot; ${FAMILY.month}</p>
  <h1>Atur anggaran tiap kategori, totalnya harus pas ${fmt(TOTAL_INCOME)}.</h1>
  <p class="lede">Geser atau ketik angka — total dan peringatan dihitung langsung. Anggaran yang baik bukan yang paling kecil, tapi yang bisa dijalani sebulan penuh.</p></section>
  <section class="panel">
    <div class="budget-total ${diff === 0 ? "ok" : diff > 0 ? "under" : "over"}">
      <div><p class="card-label">Total anggaran</p><p class="card-num">${fmt(total)}</p></div>
      <div><p class="card-label">Penghasilan</p><p class="card-num">${fmt(TOTAL_INCOME)}</p></div>
      <div><p class="card-label">${diff === 0 ? "Pas!" : diff > 0 ? "Belum dialokasikan" : "Melewati penghasilan"}</p><p class="card-num">${fmt(Math.abs(diff))}</p></div>
    </div>
    <table class="table"><thead><tr><th>Kategori</th><th>Geser</th><th>Anggaran (Rp)</th><th>Realisasi</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="muted">Realisasi diambil dari daftar pengeluaran di halaman <a href="#/pengeluaran">Pengeluaran</a>. Tabungan dihitung sebagai setoran, bukan belanja.</p>
    <div class="actions"><button class="btn" data-action="reset-budget">Kembalikan ke anggaran awal</button></div>
  </section>
  <section class="panel"><h2>Cara membaginya</h2>
    <ul class="tips">
      <li><strong>Kebutuhan dulu:</strong> hunian, makanan, transportasi, utilitas, pendidikan, kesehatan — untuk keluarga ini ${fmt(6535000)} atau ${pct(6535000, TOTAL_INCOME)}% dari penghasilan.</li>
      <li><strong>Keinginan secukupnya:</strong> hiburan ${fmt(state.budget.hiburan)} (${pct(state.budget.hiburan, TOTAL_INCOME)}%).</li>
      <li><strong>Tabungan di awal:</strong> sisihkan ${fmt(state.budget.tabungan)} (${pct(state.budget.tabungan, TOTAL_INCOME)}%) begitu gajian, jangan menunggu sisa.</li>
    </ul>
  </section>`;
}

// ---------- 3. Pelacak pengeluaran ----------
export function viewTracker(state, filter = "semua", sort = "tanggal") {
  let list = [...state.expenses];
  if (filter !== "semua") list = list.filter((e) => e.category === filter);
  if (sort === "terbesar") list.sort((a, b) => b.amount - a.amount);
  else if (sort === "terkecil") list.sort((a, b) => a.amount - b.amount);
  else list.sort((a, b) => (a.date < b.date ? 1 : -1));
  const totalShown = list.reduce((a, e) => a + e.amount, 0);
  const totalAll = state.expenses.reduce((a, e) => a + e.amount, 0);
  const options = CATEGORIES.filter((c) => c.id !== "tabungan").map((c) => `<option value="${c.id}"${filter === c.id ? " selected" : ""}>${c.label}</option>`).join("");
  const rows = list.map((e) => `<tr>
    <td>${dateId(e.date)}</td>
    <td><span class="dot" style="background:${catColor(e.category)}"></span> ${catLabel(e.category)}</td>
    <td>${e.note}</td>
    <td>${fmt(e.amount)}</td>
    <td><button class="btn-small" data-action="delete-expense" data-id="${e.id}">Hapus</button></td>
  </tr>`).join("");
  return `
  <section class="hero"><p class="eyebrow">Pelacak pengeluaran &middot; ${FAMILY.month}</p>
  <h1>Setiap rupiah tercatat — totalnya ${fmt(totalAll)}.</h1>
  <p class="lede">Tambah pengeluaran baru di bawah; daftar, total, dan grafik di dasbor ikut berubah. Data tersimpan di peramban ini (localStorage) dan tetap ada walau luring.</p></section>
  <section class="panel"><h2>Tambah pengeluaran</h2>
    <form id="expense-form" class="form-grid">
      <label>Tanggal<input type="date" id="f-date" value="2026-11-26" required></label>
      <label>Kategori<select id="f-category">${CATEGORIES.filter((c) => c.id !== "tabungan").map((c) => `<option value="${c.id}">${c.label}</option>`).join("")}</select></label>
      <label>Jumlah (Rp)<input type="number" id="f-amount" min="1000" step="1000" placeholder="contoh: 150000" required></label>
      <label>Catatan<input type="text" id="f-note" maxlength="80" placeholder="contoh: Belanja mingguan — pasar" required></label>
      <button class="btn" type="submit">Tambah pengeluaran</button>
    </form>
    <p class="muted" id="form-msg" role="status"></p>
  </section>
  <section class="panel"><h2>Daftar pengeluaran <span class="muted">(${list.length} dari ${state.expenses.length} catatan)</span></h2>
    <div class="filters">
      <label>Filter kategori <select id="f-filter"><option value="semua">Semua kategori</option>${options}</select></label>
      <label>Urutkan <select id="f-sort">
        <option value="tanggal"${sort === "tanggal" ? " selected" : ""}>Tanggal terbaru</option>
        <option value="terbesar"${sort === "terbesar" ? " selected" : ""}>Jumlah terbesar</option>
        <option value="terkecil"${sort === "terkecil" ? " selected" : ""}>Jumlah terkecil</option>
      </select></label>
      <p class="filter-total">Total yang tampil: <strong>${fmt(totalShown)}</strong></p>
    </div>
    <table class="table"><thead><tr><th>Tanggal</th><th>Kategori</th><th>Catatan</th><th>Jumlah</th><th></th></tr></thead><tbody>${rows || `<tr><td colspan="5">Tidak ada pengeluaran di kategori ini.</td></tr>`}</tbody></table>
    <div class="actions"><button class="btn" data-action="reset-expenses">Kembalikan ke data contoh</button></div>
  </section>`;
}

// ---------- 4. Tagihan ----------
export function viewBills(state) {
  const paid = state.bills.filter((b) => b.paid);
  const unpaid = state.bills.filter((b) => !b.paid);
  const paidSum = paid.reduce((a, b) => a + b.amount, 0);
  const unpaidSum = unpaid.reduce((a, b) => a + b.amount, 0);
  const rows = state.bills.map((b) => `<tr>
    <td>${b.name}</td><td>${fmt(b.amount)}</td><td>Jatuh tempo ${b.due}</td>
    <td><button class="btn-small ${b.paid ? "paid" : ""}" data-action="toggle-bill" data-id="${b.id}">${b.paid ? "Lunas ✓" : "Tandai lunas"}</button></td>
  </tr>`).join("");
  return `
  <section class="hero"><p class="eyebrow">Tagihan &amp; rutin &middot; ${FAMILY.month}</p>
  <h1>Tagihan yang masih harus dibayar: ${fmt(unpaidSum)}.</h1>
  <p class="lede">Delapan tagihan rutin sebulan, total ${fmt(paidSum + unpaidSum)}. Ketuk tombol untuk menandai lunas — total di atas langsung berubah.</p></section>
  <section class="cards">
    <article class="card"><p class="card-label">Sudah dibayar</p><p class="card-num">${fmt(paidSum)}</p><p class="card-sub">${paid.length} dari ${state.bills.length} tagihan</p></article>
    <article class="card"><p class="card-label">Belum dibayar</p><p class="card-num">${fmt(unpaidSum)}</p><p class="card-sub">${unpaid.length} tagihan: ${unpaid.map((b) => b.name).join(", ") || "tidak ada"}</p></article>
    <article class="card"><p class="card-label">Total tagihan sebulan</p><p class="card-num">${fmt(paidSum + unpaidSum)}</p><p class="card-sub">${pct(paidSum + unpaidSum, TOTAL_INCOME)}% dari penghasilan</p></article>
  </section>
  <section class="panel"><h2>Semua tagihan</h2>
    <table class="table"><thead><tr><th>Tagihan</th><th>Jumlah</th><th>Jatuh tempo</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="muted">Tips: bayar tagihan tetap (sewa, SPP, internet) di awal bulan begitu gajian, supaya tidak terpakai untuk belanja lain.</p>
  </section>`;
}

// ---------- 5. Target tabungan ----------
export function viewGoals(state) {
  const totalSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = state.goals.reduce((a, g) => a + g.target, 0);
  const totalMonthly = state.goals.reduce((a, g) => a + g.monthly, 0);
  const cards = state.goals.map((g) => {
    const m = monthsToGoal(g);
    return `<article class="goal-card">
      <h3>${g.name}</h3><p class="muted">${g.note}</p>
      <p class="goal-nums"><strong>${fmt(g.saved)}</strong> dari ${fmt(g.target)} &middot; ${pct(g.saved, g.target)}%</p>
      ${progressBar(g.saved, g.target)}
      <p class="muted">Setoran ${fmt(g.monthly)}/bulan &middot; ${m === 0 ? "Target tercapai!" : "sekitar " + m + " bulan lagi"}</p>
      <div class="actions"><button class="btn-small" data-action="add-goal" data-id="${g.id}" data-amount="100000">+ Rp 100.000</button>
      <button class="btn-small" data-action="add-goal" data-id="${g.id}" data-amount="500000">+ Rp 500.000</button></div>
    </article>`;
  }).join("");
  return `
  <section class="hero"><p class="eyebrow">Target tabungan</p>
  <h1>Sudah terkumpul ${fmt(totalSaved)} dari ${fmt(totalTarget)}.</h1>
  <p class="lede">Empat target keluarga. Setoran bulanannya berjumlah ${fmt(totalMonthly)} — sama dengan anggaran tabungan ${fmt(state.budget.tabungan)}. Tekan tombol untuk mencatat setoran; progres dan perkiraan bulan langsung berubah.</p></section>
  <section class="cards">
    <article class="card"><p class="card-label">Total terkumpul</p><p class="card-num">${fmt(totalSaved)}</p><p class="card-sub">${pct(totalSaved, totalTarget)}% dari semua target</p></article>
    <article class="card"><p class="card-label">Setoran per bulan</p><p class="card-num">${fmt(totalMonthly)}</p><p class="card-sub">Dibagi ke 4 target</p></article>
    <article class="card"><p class="card-label">Dana darurat</p><p class="card-num">${fmt(state.goals[0].saved)}</p><p class="card-sub">Target ${fmt(state.goals[0].target)} — idealnya 6 bulan pengeluaran pokok (${fmt(6 * 6960000 / 6)} per bulan &times; 6 ≈ ${fmt(41760000)}; keluarga ini menargetkan ${fmt(state.goals[0].target)} dulu sebagai tahap pertama)</p></article>
  </section>
  <section class="goal-grid">${cards}</section>
  <section class="panel"><h2>Urutan yang disarankan</h2>
    <ol class="tips"><li><strong>Dana darurat dulu</strong> sampai 3 bulan pengeluaran pokok, baru kejar target lain.</li>
    <li><strong>Biaya sekolah</strong> berikutnya karena tanggalnya pasti (tahun ajaran baru).</li>
    <li><strong>Liburan dan motor</strong> boleh mundur — keduanya keinginan, bukan kebutuhan.</li></ol>
  </section>`;
}

// ---------- 6. Laporan ----------
export function viewReports(state) {
  const actual = actualByCategory(state);
  const spent = sumSpending(actual);
  const trend = TREND.map((t, i) => (i === TREND.length - 1 ? { ...t, total: spent } : t));
  const parts = CATEGORIES.filter((c) => c.id !== "tabungan").map((c) => ({ label: c.label, value: actual[c.id], color: c.color })).sort((a, b) => b.value - a.value);
  const foodShare = pct(actual.makanan, spent);
  const saveRate = pct(actual.tabungan, TOTAL_INCOME);
  const avg = Math.round(trend.reduce((a, t) => a + t.total, 0) / trend.length);
  const change = pct(spent - TREND[TREND.length - 2].total, TREND[TREND.length - 2].total);
  return `
  <section class="hero"><p class="eyebrow">Laporan &amp; wawasan &middot; Juni – ${FAMILY.month} 2026</p>
  <h1>Belanja naik ${Math.abs(change)}% dari bulan lalu — penyebabnya makanan.</h1>
  <p class="lede">Rata-rata belanja 6 bulan terakhir ${fmt(avg)} sebulan. November ${fmt(spent)}: makanan naik ${fmt(actual.makanan - ACTUAL_PREV.makanan)} dari Oktober, sementara kesehatan turun ${fmt(ACTUAL_PREV.kesehatan - actual.kesehatan)}.</p></section>
  <section class="panel"><h2>Tren belanja 6 bulan (tanpa tabungan)</h2>${trendLine(trend)}
    <p class="muted">Puncak Agustus ${fmt(6950000)} (biaya masuk sekolah), terendah Juni ${fmt(6620000)}.</p></section>
  <section class="split">
    <article class="panel"><h2>Kategori terbesar bulan ini</h2>
      <ol class="rank">${parts.map((p, i) => `<li><span class="rank-num">${i + 1}</span> ${p.label} — <strong>${fmt(p.value)}</strong> (${pct(p.value, spent)}% dari belanja)</li>`).join("")}</ol>
    </article>
    <article class="panel"><h2>Tiga hal yang bisa dilakukan</h2>
      <ul class="tips">
        <li><strong>Makanan ${foodShare}% dari belanja.</strong> Belanja mingguan dengan daftar tetap dan masak 4 kali seminggu menghemat sekitar Rp 400.000 sebulan.</li>
        <li><strong>Hiburan melewati anggaran ${fmt(actual.hiburan - state.budget.hiburan)}.</strong> Satu kali jalan-jalan sebulan, bukan dua, mengembalikan ${fmt(210000)} ke tabungan.</li>
        <li><strong>Tingkat tabungan ${saveRate}%.</strong> Patokan umum 20% — keluarga ini kurang ${fmt(Math.round(TOTAL_INCOME * 0.2) - actual.tabungan)} lagi. Naikkan setoran Rp 100.000 begitu ada penghasilan tambahan.</li>
      </ul>
    </article>
  </section>
  <section class="panel"><h2>Ringkasan angka</h2>
    <table class="table"><thead><tr><th></th><th>${FAMILY.prevMonth}</th><th>${FAMILY.month}</th><th>Selisih</th></tr></thead><tbody>
      <tr><td>Penghasilan</td><td>${fmt(TOTAL_INCOME)}</td><td>${fmt(TOTAL_INCOME)}</td><td>—</td></tr>
      <tr><td>Belanja</td><td>${fmt(sumSpending(ACTUAL_PREV))}</td><td>${fmt(spent)}</td><td>${spent > sumSpending(ACTUAL_PREV) ? "+" : ""}${fmt(spent - sumSpending(ACTUAL_PREV))}</td></tr>
      <tr><td>Tabungan</td><td>${fmt(ACTUAL_PREV.tabungan)}</td><td>${fmt(actual.tabungan)}</td><td>—</td></tr>
      <tr><td>Sisa</td><td>${fmt(TOTAL_INCOME - sumActual(ACTUAL_PREV))}</td><td>${fmt(TOTAL_INCOME - sumActual(actual))}</td><td>${fmt((TOTAL_INCOME - sumActual(actual)) - (TOTAL_INCOME - sumActual(ACTUAL_PREV)))}</td></tr>
    </tbody></table>
  </section>`;
}

// ---------- 7. Panduan ----------
export function viewGuide(state) {
  const needs = 1500000 + 2480000 + 760000 + 685000 + 900000 + 210000;
  const wants = 425000;
  const saved = 1500000;
  return `
  <section class="hero"><p class="eyebrow">Panduan mengelola uang rumah tangga</p>
  <h1>Aturan 50/30/20 — dan kenapa keluarga ini tidak persis mengikutinya.</h1>
  <p class="lede">Aturan 50/30/20 membagi penghasilan: 50% kebutuhan, 30% keinginan, 20% tabungan. Untuk penghasilan ${fmt(TOTAL_INCOME)}, patokannya kebutuhan ${fmt(4250000)}, keinginan ${fmt(2550000)}, tabungan ${fmt(1700000)}.</p></section>
  <section class="cards">
    <article class="card"><p class="card-label">Kebutuhan keluarga ini</p><p class="card-num">${fmt(needs)}</p><p class="card-sub">${pct(needs, TOTAL_INCOME)}% — di atas patokan 50%</p></article>
    <article class="card"><p class="card-label">Keinginan</p><p class="card-num">${fmt(wants)}</p><p class="card-sub">${pct(wants, TOTAL_INCOME)}% — jauh di bawah patokan 30%</p></article>
    <article class="card"><p class="card-label">Tabungan</p><p class="card-num">${fmt(saved)}</p><p class="card-sub">${pct(saved, TOTAL_INCOME)}% — mendekati patokan 20%</p></article>
  </section>
  <section class="panel"><h2>Kenapa 77% kebutuhan itu wajar di sini</h2>
    <p>Menurut Survei Sosial Ekonomi Nasional (Susenas) BPS, rumah tangga Indonesia masih mengalokasikan porsi besar pengeluarannya untuk makanan dan hunian — pada kelompok pengeluaran terbawah, makanan saja bisa lebih dari separuh total belanja. Keluarga berpenghasilan ${fmt(TOTAL_INCOME)} dengan dua anak memang wajar bila kebutuhan menelan sekitar tiga perempat penghasilan. Yang penting bukan mengejar angka 50% persis, melainkan: keinginan ditekan (keluarga ini hanya ${pct(wants, TOTAL_INCOME)}%), tabungan disisihkan di awal (${pct(saved, TOTAL_INCOME)}%), dan tidak ada utang konsumtif.</p>
    <p>Referensi umum lain: Otoritas Jasa Keuangan (OJK) dalam materi literasi keuangannya menganjurkan dana darurat 3–6 bulan pengeluaran dan mencatat setiap pengeluaran sebelum menyusun anggaran — persis cara kerja situs ini.</p>
  </section>
  <section class="panel"><h2>Cara memakai situs ini</h2>
    <ol class="tips">
      <li><strong>Dasbor</strong> — lihat kondisi bulan ini sekali pandang: penghasilan, belanja, tabungan, sisa, dan vonis sehat atau tidak.</li>
      <li><strong>Perencana</strong> — geser anggaran tiap kategori sampai totalnya pas dengan penghasilan.</li>
      <li><strong>Pengeluaran</strong> — catat setiap belanja begitu terjadi; jangan menunggu akhir bulan.</li>
      <li><strong>Tagihan</strong> — tandai lunas begitu dibayar, supaya tidak ada yang terlewat atau dibayar dua kali.</li>
      <li><strong>Tabungan</strong> — satu target satu tujuan; setor di awal bulan.</li>
      <li><strong>Laporan</strong> — tiap akhir bulan, bandingkan dengan bulan lalu dan cari satu kategori untuk dipangkas.</li>
    </ol>
  </section>
  <section class="panel"><h2>Catatan tentang data</h2>
    <p>Semua angka di situs ini adalah <strong>data contoh keluarga fiktif</strong> untuk demonstrasi — bukan data keluarga nyata. Angka-angkanya sengaja dibuat saling cocok (anggaran = penghasilan, daftar pengeluaran = total tiap kategori) supaya pengunjung bisa memeriksa sendiri. Perubahan yang Anda buat tersimpan di peramban ini saja dan tidak dikirim ke mana pun: situs ini bekerja sepenuhnya luring.</p>
  </section>`;
}

export const PAGES = {
  "/": { title: "Dasbor", render: viewDashboard },
  "/perencana": { title: "Perencana", render: viewPlanner },
  "/pengeluaran": { title: "Pengeluaran", render: viewTracker },
  "/tagihan": { title: "Tagihan", render: viewBills },
  "/tabungan": { title: "Tabungan", render: viewGoals },
  "/laporan": { title: "Laporan", render: viewReports },
  "/panduan": { title: "Panduan", render: viewGuide },
};

export const NAV = [
  { path: "#/", label: "Dasbor" },
  { path: "#/perencana", label: "Perencana" },
  { path: "#/pengeluaran", label: "Pengeluaran" },
  { path: "#/tagihan", label: "Tagihan" },
  { path: "#/tabungan", label: "Tabungan" },
  { path: "#/laporan", label: "Laporan" },
  { path: "#/panduan", label: "Panduan" },
];
