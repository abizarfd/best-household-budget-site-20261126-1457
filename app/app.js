// The Marlowe Ledger — router and household state.
// State the family edits (added transactions, bill payments, goal top-ups,
// budget tweaks) lives in localStorage on this device and nowhere else.
import { ENVELOPES } from "./data.js";
import {
  viewDashboard, viewTransactions, viewBudgets, viewGoals, viewBills, viewReports,
} from "./views.js";

const STORE_KEY = "marlowe-ledger-v1";

function loadState() {
  const blank = { added: [], paid: {}, topups: {}, adjust: {} };
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return blank;
    const parsed = JSON.parse(raw);
    return {
      added: Array.isArray(parsed.added) ? parsed.added : [],
      paid: parsed.paid || {},
      topups: parsed.topups || {},
      adjust: parsed.adjust || {},
    };
  } catch {
    return blank;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or storage full: the page still works for this visit.
  }
}

const state = loadState();
const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll("#nav a")];

function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  return hash.split("/")[0] || "";
}

function render() {
  const r = route();
  navLinks.forEach((a) => a.classList.toggle("active", (a.dataset.route || "") === r));
  const filter = { cat: "", q: "" };
  if (r === "transactions") app.innerHTML = viewTransactions(state, filter);
  else if (r === "budgets") app.innerHTML = viewBudgets(state);
  else if (r === "goals") app.innerHTML = viewGoals(state);
  else if (r === "bills") app.innerHTML = viewBills(state);
  else if (r === "reports") app.innerHTML = viewReports(state);
  else app.innerHTML = viewDashboard(state);
  window.scrollTo(0, 0);
}

// One delegated listener covers every control on every page:
// goal top-ups, budget tweaks, bill payments, transaction filters.
document.addEventListener("click", (ev) => {
  const topup = ev.target.closest("[data-topup]");
  if (topup) {
    const [id, delta] = topup.dataset.topup.split("|");
    const d = delta ? parseInt(delta, 10) : 50;
    state.topups[id] = Math.max(0, (state.topups[id] || 0) + d);
    saveState(state);
    render();
    return;
  }
  const adjust = ev.target.closest("[data-adjust]");
  if (adjust) {
    const [id, delta] = adjust.dataset.adjust.split("|");
    const d = parseInt(delta, 10);
    const env = ENVELOPES.find((e) => e.id === id);
    if (env) {
      const next = (state.adjust[id] || 0) + d;
      // A budget never drops below what is already spent.
      if (env.budget + next >= env.spent) state.adjust[id] = next;
      saveState(state);
      render();
    }
    return;
  }
  const pay = ev.target.closest("[data-pay]");
  if (pay) {
    state.paid[pay.dataset.pay] = true;
    saveState(state);
    render();
    return;
  }
  if (ev.target.id === "f-clear") {
    const cat = document.getElementById("f-cat");
    const q = document.getElementById("f-q");
    if (cat) cat.value = "";
    if (q) q.value = "";
    render();
  }
});

document.addEventListener("submit", (ev) => {
  if (ev.target.id !== "add-tx") return;
  ev.preventDefault();
  const merchant = document.getElementById("tx-merchant").value.trim();
  const amount = parseFloat(document.getElementById("tx-amount").value);
  const category = document.getElementById("tx-category").value;
  const date = document.getElementById("tx-date").value.trim() || "Nov 27";
  const msg = document.getElementById("add-msg");
  if (!merchant || !(amount > 0)) {
    if (msg) msg.textContent = "Give the spending a name and an amount over $0.";
    return;
  }
  state.added.push({ date, merchant, category, amount, note: "Added by the household" });
  saveState(state);
  render();
  const after = document.getElementById("add-msg");
  if (after) after.textContent = `${merchant} — $${amount.toFixed(2)} added to ${category}. The envelopes and dashboard already show it.`;
});

document.addEventListener("change", (ev) => {
  // Transaction filters re-render the table without losing the form.
  if (ev.target.id === "f-cat" || ev.target.id === "f-q") {
    const cat = document.getElementById("f-cat").value;
    const q = document.getElementById("f-q").value;
    const keepFocus = ev.target.id;
    app.innerHTML = viewTransactions(state, { cat, q });
    const again = document.getElementById(keepFocus);
    if (again) {
      again.focus();
      if (again.tagName === "INPUT") again.setSelectionRange(again.value.length, again.value.length);
    }
  }
});

window.addEventListener("hashchange", render);
render();
