// Data contoh "Rumah Tangga" — keluarga fiktif untuk demonstrasi.
// Semua angka saling cocok: anggaran berjumlah sama dengan penghasilan,
// daftar pengeluaran berjumlah sama dengan total belanja tiap kategori,
// dan grafik digambar dari angka yang sama dengan tabel.
export const FAMILY = {
  name: "Keluarga Santoso",
  members: "2 dewasa + 2 anak",
  city: "Jakarta",
  month: "November 2026",
  prevMonth: "Oktober 2026",
};

export const INCOME = [
  { source: "Gaji ayah (karyawan swasta)", amount: 7500000 },
  { source: "Usaha sampingan ibu (jualan online)", amount: 1000000 },
];
export const TOTAL_INCOME = 8500000;

export const CATEGORIES = [
  { id: "hunian", label: "Hunian", color: "#2f6b4f" },
  { id: "makanan", label: "Makanan", color: "#d97706" },
  { id: "transportasi", label: "Transportasi", color: "#2563eb" },
  { id: "utilitas", label: "Utilitas", color: "#0e7490" },
  { id: "pendidikan", label: "Pendidikan", color: "#7c3aed" },
  { id: "kesehatan", label: "Kesehatan", color: "#dc2626" },
  { id: "hiburan", label: "Hiburan", color: "#db2777" },
  { id: "tabungan", label: "Tabungan", color: "#15803d" },
];

// Anggaran bulanan — jumlahnya tepat Rp 8.500.000 = penghasilan.
export const BUDGET = {
  hunian: 1500000,
  makanan: 2400000,
  transportasi: 800000,
  utilitas: 650000,
  pendidikan: 900000,
  kesehatan: 350000,
  hiburan: 400000,
  tabungan: 1500000,
};

// Realisasi bulan lalu (Oktober 2026) — jumlahnya Rp 8.210.000.
export const ACTUAL_PREV = {
  hunian: 1500000,
  makanan: 2350000,
  transportasi: 720000,
  utilitas: 640000,
  pendidikan: 900000,
  kesehatan: 180000,
  hiburan: 420000,
  tabungan: 1500000,
};

// Tren belanja 6 bulan terakhir (tanpa tabungan) — November = jumlah daftar pengeluaran.
export const TREND = [
  { month: "Jun", total: 6620000 },
  { month: "Jul", total: 6780000 },
  { month: "Agu", total: 6950000 },
  { month: "Sep", total: 6880000 },
  { month: "Okt", total: 6710000 },
  { month: "Nov", total: 6960000 },
];

// Daftar pengeluaran November 2026 — jumlah per kategori sama dengan realisasi bulan ini.
// Hunian 1.500.000 | Makanan 2.480.000 | Transportasi 760.000 | Utilitas 685.000
// Pendidikan 900.000 | Kesehatan 210.000 | Hiburan 425.000 | Total belanja 6.960.000
export const EXPENSES = [
  { id: 1, date: "2026-11-01", category: "hunian", amount: 1500000, note: "Sewa rumah November" },
  { id: 2, date: "2026-11-02", category: "makanan", amount: 420000, note: "Belanja mingguan — pasar" },
  { id: 3, date: "2026-11-03", category: "transportasi", amount: 200000, note: "Bensin motor" },
  { id: 4, date: "2026-11-05", category: "utilitas", amount: 280000, note: "Listrik PLN" },
  { id: 5, date: "2026-11-06", category: "makanan", amount: 150000, note: "Beras 10 kg + minyak goreng" },
  { id: 6, date: "2026-11-08", category: "pendidikan", amount: 450000, note: "SPP anak pertama" },
  { id: 7, date: "2026-11-09", category: "makanan", amount: 385000, note: "Belanja mingguan — supermarket" },
  { id: 8, date: "2026-11-10", category: "utilitas", amount: 120000, note: "Air PDAM" },
  { id: 9, date: "2026-11-10", category: "pendidikan", amount: 350000, note: "SPP anak kedua" },
  { id: 10, date: "2026-11-11", category: "kesehatan", amount: 130000, note: "Obat & vitamin keluarga" },
  { id: 11, date: "2026-11-12", category: "transportasi", amount: 180000, note: "Bensin motor" },
  { id: 12, date: "2026-11-13", category: "makanan", amount: 300000, note: "Sayur & buah harian" },
  { id: 13, date: "2026-11-14", category: "hiburan", amount: 65000, note: "Langganan streaming" },
  { id: 14, date: "2026-11-15", category: "utilitas", amount: 185000, note: "Internet rumah" },
  { id: 15, date: "2026-11-16", category: "makanan", amount: 410000, note: "Belanja mingguan — pasar" },
  { id: 16, date: "2026-11-17", category: "transportasi", amount: 120000, note: "Tol + parkir" },
  { id: 17, date: "2026-11-18", category: "makanan", amount: 180000, note: "Uang jajan anak (2 minggu)" },
  { id: 18, date: "2026-11-19", category: "pendidikan", amount: 100000, note: "Buku & alat tulis" },
  { id: 19, date: "2026-11-20", category: "transportasi", amount: 160000, note: "Ojek online" },
  { id: 20, date: "2026-11-21", category: "hiburan", amount: 210000, note: "Jalan-jalan akhir pekan" },
  { id: 21, date: "2026-11-22", category: "kesehatan", amount: 80000, note: "Periksa gigi anak" },
  { id: 22, date: "2026-11-23", category: "makanan", amount: 395000, note: "Belanja mingguan — supermarket" },
  { id: 23, date: "2026-11-24", category: "makanan", amount: 240000, note: "Makan di luar sekeluarga" },
  { id: 24, date: "2026-11-25", category: "utilitas", amount: 100000, note: "Pulsa & paket data" },
  { id: 25, date: "2026-11-26", category: "transportasi", amount: 100000, note: "Servis motor ringan" },
  { id: 26, date: "2026-11-26", category: "hiburan", amount: 150000, note: "Mainan anak" },
];

// Tagihan rutin — lunas Rp 2.535.000, belum bayar Rp 650.000, total Rp 3.185.000.
export const BILLS = [
  { id: 1, name: "Sewa rumah", amount: 1500000, due: "1 Nov", paid: true },
  { id: 2, name: "Listrik PLN", amount: 280000, due: "5 Nov", paid: true },
  { id: 3, name: "Air PDAM", amount: 120000, due: "10 Nov", paid: true },
  { id: 4, name: "Internet rumah", amount: 185000, due: "15 Nov", paid: true },
  { id: 5, name: "SPP anak pertama", amount: 450000, due: "10 Nov", paid: true },
  { id: 6, name: "SPP anak kedua", amount: 350000, due: "10 Nov", paid: false },
  { id: 7, name: "Asuransi kesehatan", amount: 250000, due: "20 Nov", paid: false },
  { id: 8, name: "Iuran RT", amount: 50000, due: "25 Nov", paid: false },
];

// Target tabungan — setoran bulanan berjumlah Rp 1.500.000 = anggaran tabungan.
export const GOALS = [
  { id: 1, name: "Dana darurat", target: 10000000, saved: 6250000, monthly: 500000, note: "6 bulan pengeluaran pokok" },
  { id: 2, name: "Liburan keluarga", target: 5000000, saved: 2100000, monthly: 400000, note: "Liburan ke Yogyakarta" },
  { id: 3, name: "Motor baru", target: 18000000, saved: 4800000, monthly: 400000, note: "Ganti motor lama" },
  { id: 4, name: "Biaya sekolah anak", target: 3000000, saved: 1350000, monthly: 200000, note: "Tahun ajaran baru" },
];

// ---- State: dimuat dari localStorage bila ada, kalau tidak pakai data contoh ----
const KEY = "rumahtangga-v1";

function clone(x) {
  return JSON.parse(JSON.stringify(x));
}

export function defaultState() {
  return {
    budget: clone(BUDGET),
    expenses: clone(EXPENSES),
    bills: clone(BILLS),
    goals: clone(GOALS),
    nextExpenseId: 27,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    if (!s || !s.budget || !Array.isArray(s.expenses)) return defaultState();
    return s;
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan penuh atau tidak tersedia: situs tetap jalan di memori.
  }
}

export function resetState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Abaikan.
  }
  return defaultState();
}

// ---- Hitungan turunan (satu sumber kebenaran untuk semua halaman) ----
export function actualByCategory(state) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const e of state.expenses) {
    if (out[e.category] !== undefined) out[e.category] += e.amount;
  }
  out.tabungan = state.budget.tabungan;
  return out;
}

export function sumBudget(budget) {
  return Object.values(budget).reduce((a, b) => a + b, 0);
}

export function sumActual(actual) {
  return Object.values(actual).reduce((a, b) => a + b, 0);
}

export function sumSpending(actual) {
  // Belanja = semua kategori kecuali tabungan.
  return Object.entries(actual)
    .filter(([k]) => k !== "tabungan")
    .reduce((a, [, v]) => a + v, 0);
}

export function fmt(n) {
  return "Rp " + Math.round(n).toLocaleString("id-ID");
}

export function fmtShort(n) {
  if (n >= 1000000) return "Rp " + (n / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 2 }) + " jt";
  if (n >= 1000) return "Rp " + Math.round(n / 1000) + " rb";
  return fmt(n);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

export function dateId(d) {
  // "2026-11-05" -> "5 Nov 2026"
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const [y, m, day] = d.split("-").map(Number);
  return day + " " + months[m - 1] + " " + y;
}

export function monthsToGoal(goal) {
  const rest = goal.target - goal.saved;
  if (rest <= 0) return 0;
  if (!goal.monthly) return null;
  return Math.ceil(rest / goal.monthly);
}
