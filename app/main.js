// Router hash + pengawatan kontrol — semua interaksi memperbarui state,
// menyimpan ke localStorage, lalu menggambar ulang halaman yang sedang dibuka.
import { loadState, saveState, resetState, FAMILY } from "./data.js";
import { PAGES, NAV } from "./views.js";

let state = loadState();
let trackerFilter = "semua";
let trackerSort = "tanggal";

const app = document.getElementById("app");
const nav = document.getElementById("nav");

function renderNav(current) {
  nav.innerHTML = NAV.map((n) => {
    const active = n.path === "#" + current;
    return `<a href="${n.path}"${active ? ' aria-current="page"' : ""}>${n.label}</a>`;
  }).join("");
}

function render() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const path = hash.split("?")[0];
  const page = PAGES[path] || PAGES["/"];
  renderNav(path);
  if (path === "/pengeluaran") {
    app.innerHTML = page.render(state, trackerFilter, trackerSort);
  } else {
    app.innerHTML = page.render(state);
  }
  document.title = page.title + " — Rumah Tangga";
  wirePage(path);
  window.scrollTo(0, 0);
}

function rerender() {
  saveState(state);
  render();
}

function wirePage(path) {
  // Form tambah pengeluaran.
  const form = document.getElementById("expense-form");
  if (form) {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const date = document.getElementById("f-date").value;
      const category = document.getElementById("f-category").value;
      const amount = Number(document.getElementById("f-amount").value);
      const note = document.getElementById("f-note").value.trim();
      const msg = document.getElementById("form-msg");
      if (!date || !amount || amount <= 0 || !note) {
        msg.textContent = "Lengkapi tanggal, jumlah, dan catatan dulu.";
        return;
      }
      state.expenses.push({ id: state.nextExpenseId++, date, category, amount: Math.round(amount), note });
      msg.textContent = "Ditambahkan: " + note + " — Rp " + Math.round(amount).toLocaleString("id-ID") + ".";
      form.reset();
      document.getElementById("f-date").value = "2026-11-26";
      rerender();
      document.getElementById("form-msg").textContent = msg.textContent;
    });
    const filter = document.getElementById("f-filter");
    if (filter) filter.addEventListener("change", () => { trackerFilter = filter.value; render(); });
    const sort = document.getElementById("f-sort");
    if (sort) sort.addEventListener("change", () => { trackerSort = sort.value; render(); });
  }

  // Slider + input angka anggaran (keduanya saling mengikuti).
  document.querySelectorAll("[data-budget]").forEach((slider) => {
    slider.addEventListener("input", () => {
      state.budget[slider.dataset.budget] = Number(slider.value);
      const num = document.querySelector(`[data-budget-num="${slider.dataset.budget}"]`);
      if (num) num.value = slider.value;
      saveState(state);
      updatePlannerTotals();
    });
    slider.addEventListener("change", () => render());
  });
  document.querySelectorAll("[data-budget-num]").forEach((num) => {
    num.addEventListener("change", () => {
      const v = Math.max(0, Math.round(Number(num.value) || 0));
      state.budget[num.dataset.budgetNum] = v;
      rerender();
    });
  });
}

function updatePlannerTotals() {
  // Perbarui angka total tanpa menggambar ulang seluruh halaman saat slider digeser.
  const total = Object.values(state.budget).reduce((a, b) => a + b, 0);
  const box = document.querySelector(".budget-total");
  if (!box) return;
  const nums = box.querySelectorAll(".card-num");
  if (nums[0]) nums[0].textContent = "Rp " + total.toLocaleString("id-ID");
  const diff = 8500000 - total;
  if (nums[2]) nums[2].textContent = "Rp " + Math.abs(diff).toLocaleString("id-ID");
  const label = box.querySelectorAll(".card-label")[2];
  if (label) label.textContent = diff === 0 ? "Pas!" : diff > 0 ? "Belum dialokasikan" : "Melewati penghasilan";
  box.classList.remove("ok", "under", "over");
  box.classList.add(diff === 0 ? "ok" : diff > 0 ? "under" : "over");
}

// Klik tombol aksi (delegasi di tingkat dokumen).
document.addEventListener("click", (ev) => {
  const btn = ev.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === "toggle-bill") {
    const bill = state.bills.find((b) => b.id === Number(btn.dataset.id));
    if (bill) { bill.paid = !bill.paid; rerender(); }
  } else if (action === "add-goal") {
    const goal = state.goals.find((g) => g.id === Number(btn.dataset.id));
    if (goal) {
      goal.saved = Math.min(goal.target, goal.saved + Number(btn.dataset.amount));
      rerender();
    }
  } else if (action === "delete-expense") {
    state.expenses = state.expenses.filter((e) => e.id !== Number(btn.dataset.id));
    rerender();
  } else if (action === "reset-budget") {
    // Hanya anggaran yang dikembalikan; pengeluaran, tagihan, dan target tetap.
    state.budget = defaultState().budget;
    rerender();
  } else if (action === "reset-expenses") {
    // Hanya daftar pengeluaran yang dikembalikan; anggaran dan target tetap.
    const fresh = defaultState();
    state.expenses = fresh.expenses;
    state.nextExpenseId = fresh.nextExpenseId;
    rerender();
  }
});

document.getElementById("reset-all").addEventListener("click", () => {
  state = resetState();
  trackerFilter = "semua";
  trackerSort = "tanggal";
  rerender();
});

document.getElementById("year").textContent = String(new Date().getFullYear());
document.querySelector(".brand-sub").textContent = FAMILY.name + " · " + FAMILY.city;

window.addEventListener("hashchange", render);
render();
