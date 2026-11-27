// Views for The Marlowe Ledger. Each page is a function of the household
// data plus the small local state (added transactions, paid bills, goal
// top-ups) that the household edits in the browser.
import {
  HOUSEHOLD, INCOME, ENVELOPES, FIXED, SUBSCRIPTIONS, GOALS, BILLS,
  TRANSACTIONS, MONTHS, INSIGHTS,
  money, money2, totalIncome, totalFixed, totalSpent, totalLeft,
  totalEnvelopeBudget, totalEnvelopeSpent, envelopeLeft, safePerDay,
  savingsRate, categorySpent,
} from "./data.js";
import { donut, monthBars, sparkline } from "./charts.js";

// A/B: the dashboard hero. "safe" leads with the spend-today number,
// "glance" leads with the month totals, "envelopes" leads with the
// tightest envelope. The winner is picked by screenshot comparison.
export const HERO_VARIANT = "safe"; // A/B winner (3 variants screenshotted 27 Nov): the $131/day number answers the household's question at a glance; "glance" was a generic balance, "envelopes" a percentage.

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function envelopeBar(e) {
  const pct = Math.min(Math.round((e.spent / e.budget) * 100), 100);
  const left = e.budget - e.spent;
  const cls = pct >= 95 ? "over" : pct >= 80 ? "warn" : "";
  return `<div class="bar-row">
    <div class="bar-top"><b>${esc(e.name)}</b><span class="num">${money(e.spent)} of ${money(e.budget)} · ${left >= 0 ? money(left) + " left" : money(-left) + " over"}</span></div>
    <div class="bar"><i class="${cls}" style="width:${pct}%"></i></div>
    <div class="bar-note">${esc(e.note)}</div>
  </div>`;
}

function heroSafe() {
  return `<section class="hero" aria-label="Safe to spend">
    <div>
      <div class="safe-label">Safe to spend today</div>
      <div class="safe-amount num"><small>$</small>${safePerDay()}</div>
      <p class="safe-note">${money(envelopeLeft())} is still in the envelopes with ${HOUSEHOLD.daysLeft} days left in November.
      Spend up to $${safePerDay()} a day and every envelope lands on zero — not over — on ${HOUSEHOLD.lastDay}.</p>
    </div>
    <div class="hero-numbers">
      <div class="hn"><b class="num">${money(totalIncome())}</b><span>in this month</span></div>
      <div class="hn"><b class="num">${money(totalSpent())}</b><span>spent so far</span></div>
      <div class="hn"><b class="num">${money(totalLeft())}</b><span>left, ${savingsRate()}% saved</span></div>
      <div class="hn"><b class="num">${money(envelopeLeft())}</b><span>left in envelopes</span></div>
    </div>
  </section>`;
}

function heroGlance() {
  return `<section class="hero" aria-label="November at a glance">
    <div>
      <div class="safe-label">November at a glance</div>
      <div class="safe-amount num"><small>$</small>${totalLeft().toLocaleString("en-US")}</div>
      <p class="safe-note">Left of ${money(totalIncome())} coming in, after ${money(totalSpent())} spent.
      ${money(envelopeLeft())} sits in the envelopes and $${safePerDay()} a day is safe to spend until ${HOUSEHOLD.lastDay}.</p>
    </div>
    <div class="hero-numbers">
      <div class="hn"><b class="num">${money(totalEnvelopeSpent())}</b><span>in envelopes</span></div>
      <div class="hn"><b class="num">${money(totalFixed())}</b><span>fixed bills paid</span></div>
      <div class="hn"><b class="num">$700</b><span>moved to goals</span></div>
      <div class="hn"><b class="num">${savingsRate()}%</b><span>saved this month</span></div>
    </div>
  </section>`;
}

function heroEnvelopes() {
  const tight = [...ENVELOPES].sort((a, b) => (b.spent / b.budget) - (a.spent / a.budget))[0];
  const pct = Math.round((tight.spent / tight.budget) * 100);
  return `<section class="hero" aria-label="Tightest envelope">
    <div>
      <div class="safe-label">Tightest envelope</div>
      <div class="safe-amount num" style="font-size:48px">${esc(tight.name)} · ${pct}%</div>
      <p class="safe-note">${money(tight.spent)} of ${money(tight.budget)} spent — ${money(tight.budget - tight.spent)} left for
      ${HOUSEHOLD.daysLeft} days. ${esc(tight.note)} Overall, $${safePerDay()} a day is still safe to spend.</p>
    </div>
    <div class="hero-numbers">
      <div class="hn"><b class="num">${money(totalIncome())}</b><span>in this month</span></div>
      <div class="hn"><b class="num">${money(totalSpent())}</b><span>spent so far</span></div>
      <div class="hn"><b class="num">${money(totalLeft())}</b><span>left</span></div>
      <div class="hn"><b class="num">${money(envelopeLeft())}</b><span>left in envelopes</span></div>
    </div>
  </section>`;
}

function hero() {
  if (HERO_VARIANT === "glance") return heroGlance();
  if (HERO_VARIANT === "envelopes") return heroEnvelopes();
  return heroSafe();
}

function recentTransactions(n) {
  return TRANSACTIONS.slice(-n).reverse();
}

function txTable(rows, showNote) {
  return `<table>
    <thead><tr><th>Date</th><th>What</th><th class="hide-s">Category</th><th class="amount">Amount</th></tr></thead>
    <tbody>${rows.map((t) => `<tr>
      <td class="num">${esc(t.date)}</td>
      <td><b>${esc(t.merchant)}</b>${showNote && t.note ? `<br><span class="muted">${esc(t.note)}</span>` : ""}</td>
      <td class="hide-s"><span class="tag">${esc(t.category)}</span></td>
      <td class="amount num">${money2(t.amount)}</td>
    </tr>`).join("")}</tbody>
  </table>`;
}

export function viewDashboard(state) {
  const all = [...TRANSACTIONS, ...state.added]; // already chronological, added go last
  const extra = state.added.reduce((s, t) => s + t.amount, 0);
  const spent = totalSpent() + extra;
  const left = totalIncome() - spent;
  const donutParts = ENVELOPES.map((e) => ({ label: e.name, value: e.spent, color: e.color }));
  const upcoming = BILLS.filter((b) => b.status !== "paid").slice(0, 3);
  return `
  ${hero()}
  <div class="grid cols-4" style="margin-bottom:16px">
    <div class="card stat"><span>Income</span><b class="num">${money(totalIncome())}</b><div class="delta">Maya ${money(3900)} · Tom ${money(2940)}</div></div>
    <div class="card stat"><span>Spent</span><b class="num">${money(spent)}</b><div class="delta">Fixed ${money(totalFixed())} · envelopes ${money(totalEnvelopeSpent() + extra)}</div></div>
    <div class="card stat"><span>Left</span><b class="num">${money(left)}</b><div class="delta"><span class="good">${savingsRate()}% saved</span> · $${safePerDay()} a day is safe</div></div>
    <div class="card stat"><span>Goals this month</span><b class="num">$700</b><div class="delta">Roof $300 · emergency $400</div></div>
  </div>
  <div class="grid main-side">
    <div>
      <div class="card" style="margin-bottom:16px">
        <h2>Envelopes — November</h2>
        <p class="sub">${money(totalEnvelopeSpent())} of ${money(totalEnvelopeBudget())} spent. Four days left.</p>
        ${ENVELOPES.map(envelopeBar).join("")}
        <p class="foot"><a href="#/budgets">Open all budgets →</a></p>
      </div>
      <div class="card">
        <h2>Latest spending</h2>
        <p class="sub">The newest of ${all.length} transactions this month.</p>
        ${txTable(recentTransactions(8), false)}
        <p class="foot"><a href="#/transactions">See all ${all.length} transactions →</a></p>
      </div>
    </div>
    <div>
      <div class="card" style="margin-bottom:16px">
        <h2>Where it went</h2>
        <div style="display:flex;justify-content:center">${donut(donutParts, 190)}</div>
        <ul class="legend">${donutParts.map((p) => `<li><span><i class="sw" style="background:${p.color}"></i>${esc(p.label)}</span><b class="num">${money(p.value)}</b></li>`).join("")}</ul>
      </div>
      <div class="card" style="margin-bottom:16px">
        <h2>Coming up</h2>
        ${upcoming.map((b) => `<div class="bill"><div class="row1"><b>${esc(b.name)}</b><span class="num">${money2(b.amount)}</span></div><div class="due">Due ${esc(b.due)}${b.autopay ? " · auto-pay" : ""}</div></div>`).join("")}
        <p class="foot"><a href="#/bills">All December bills →</a></p>
      </div>
      <div class="card">
        <h2>Goals</h2>
        ${GOALS.slice(0, 2).map((g) => {
          const saved = g.saved + (state.topups[g.id] || 0);
          const pct = Math.round((saved / g.target) * 100);
          return `<div class="goal"><div class="row1"><b>${esc(g.name)}</b><span class="pct num">${pct}%</span></div>
          <div class="bar"><i style="width:${Math.min(pct, 100)}%"></i></div>
          <div class="bar-note num">${money(saved)} of ${money(g.target)} · due ${esc(g.due)}</div></div>`;
        }).join("")}
        <p class="foot"><a href="#/goals">All four goals →</a></p>
      </div>
    </div>
  </div>`;
}

export function viewTransactions(state, filter) {
  const all = [...TRANSACTIONS, ...state.added]; // already chronological, added go last
  const cats = [...new Set(all.map((t) => t.category))].sort();
  const q = (filter.q || "").toLowerCase();
  const rows = all.filter((t) =>
    (!filter.cat || t.category === filter.cat) &&
    (!q || t.merchant.toLowerCase().includes(q) || (t.note || "").toLowerCase().includes(q))
  ).reverse();
  const total = rows.reduce((s, t) => s + t.amount, 0);
  return `
  <div class="page-head"><h1>Transactions</h1>
  <p>Every dollar out in November — ${all.length} rows, ${money2(total)} shown here. Add one and the envelopes, the dashboard and the reports all move.</p></div>
  <div class="card" style="margin-bottom:16px">
    <form id="add-tx">
      <div class="inline-form">
        <div><label for="tx-merchant">What was it?</label><input id="tx-merchant" type="text" required maxlength="80" placeholder="e.g. GreenMart Market"></div>
        <div><label for="tx-amount">Amount ($)</label><input id="tx-amount" type="number" required min="0.01" step="0.01" placeholder="0.00"></div>
        <div><label for="tx-category">Envelope</label><select id="tx-category">${ENVELOPES.map((e) => `<option value="${e.id}">${esc(e.name)}</option>`).join("")}</select></div>
        <div><label for="tx-date">Date</label><input id="tx-date" type="text" value="Nov 27" maxlength="12"></div>
        <div><button type="submit">Add transaction</button></div>
      </div>
    </form>
    <p class="foot" id="add-msg" aria-live="polite"></p>
  </div>
  <div class="card">
    <div class="inline-form" style="margin-bottom:12px">
      <div><label for="f-cat">Envelope</label><select id="f-cat"><option value="">All envelopes</option>${cats.map((c) => `<option value="${c}"${filter.cat === c ? " selected" : ""}>${esc(c)}</option>`).join("")}</select></div>
      <div><label for="f-q">Search</label><input id="f-q" type="text" value="${esc(filter.q || "")}" placeholder="merchant or note"></div>
      <div><button type="button" class="ghost" id="f-clear">Clear filters</button></div>
    </div>
    ${txTable(rows, true)}
    <p class="foot num">${rows.length} transactions · ${money2(total)}</p>
  </div>`;
}

export function viewBudgets(state) {
  return `
  <div class="page-head"><h1>Budgets — the envelopes</h1>
  <p>Seven envelopes, ${money(totalEnvelopeBudget())} for November. Tap + or − to move $10 between a budget and the month's spare ${money(envelopeLeft())} — the dashboard updates with it.</p></div>
  <div class="grid cols-2">
  ${ENVELOPES.map((e) => {
    const adj = state.adjust[e.id] || 0;
    const budget = e.budget + adj;
    const spent = e.spent + (state.added.filter((t) => t.category === e.id).reduce((s, t) => s + t.amount, 0));
    const left = budget - spent;
    const pct = Math.min(Math.round((spent / budget) * 100), 100);
    const cls = pct >= 95 ? "over" : pct >= 80 ? "warn" : "";
    return `<div class="card">
      <h2>${esc(e.name)}</h2>
      <p class="sub">${esc(e.note)}</p>
      <div class="bar-row"><div class="bar-top"><b class="num">${money(spent)} spent</b><span class="num">${money(budget)} budget · ${money(left)} left</span></div>
      <div class="bar"><i class="${cls}" style="width:${pct}%"></i></div></div>
      <p class="foot num">${pct}% used · ${HOUSEHOLD.daysLeft} days left</p>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button type="button" class="small ghost" data-adjust="${e.id}|-10">− $10 budget</button>
        <button type="button" class="small ghost" data-adjust="${e.id}|10">+ $10 budget</button>
      </div>
    </div>`;
  }).join("")}
  </div>
  <div class="card" style="margin-top:16px">
    <h2>Fixed bills — already paid</h2>
    <p class="sub">These leave the account before the envelopes are touched: ${money(totalFixed())} in November, subscriptions included.</p>
    <table><thead><tr><th>Bill</th><th>Due</th><th class="amount">Amount</th><th>Status</th></tr></thead>
    <tbody>${FIXED.map((f) => `<tr><td><b>${esc(f.name)}</b></td><td class="num">${esc(f.due)}</td><td class="amount num">${money2(f.amount)}</td><td><span class="tag green">Paid</span></td></tr>`).join("")}
    ${SUBSCRIPTIONS.map((s) => `<tr><td>${esc(s.name)}</td><td class="num">monthly</td><td class="amount num">${money2(s.amount)}</td><td><span class="tag green">Paid</span></td></tr>`).join("")}</tbody></table>
  </div>`;
}

export function viewGoals(state) {
  return `
  <div class="page-head"><h1>Goals</h1>
  <p>Four things the Marlowes are saving for, with the next transfer written on each. Add $50 to any goal and watch its bar move — it stays saved on this device.</p></div>
  <div class="grid cols-2">
  ${GOALS.map((g) => {
    const saved = g.saved + (state.topups[g.id] || 0);
    const pct = Math.round((saved / g.target) * 100);
    const left = g.target - saved;
    return `<div class="card">
      <h2>${esc(g.name)}</h2>
      <p class="sub">${esc(g.note)}</p>
      <div class="bar-row"><div class="bar-top"><b class="num">${money(saved)} saved</b><span class="num">${money(g.target)} target</span></div>
      <div class="bar"><i style="width:${Math.min(pct, 100)}%"></i></div></div>
      <p class="foot num">${pct}% · ${money(left)} to go · ${money(g.monthly)} a month · due ${esc(g.due)}</p>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button type="button" class="small" data-topup="${g.id}">Add $50</button>
        <button type="button" class="small ghost" data-topup="${g.id}|-50">Take $50 back</button>
      </div>
    </div>`;
  }).join("")}
  </div>
  <div class="card" style="margin-top:16px">
    <h2>How the goals get paid</h2>
    <p>$700 moves to goals on the 1st of every month — $300 to the porch roof, $400 to the emergency fund — before any envelope is filled. Lena's braces are paid straight from the kids envelope, $220 a month, instalment 9 of 12 landed Nov 2.</p>
    <p class="foot">Total saved across all goals: <b class="num">${money(GOALS.reduce((s, g) => s + g.saved + (state.topups[g.id] || 0), 0))}</b> of <b class="num">${money(GOALS.reduce((s, g) => s + g.target, 0))}</b>.</p>
  </div>`;
}

export function viewBills(state) {
  const paid = BILLS.filter((b) => state.paid[b.id]);
  const due = BILLS.filter((b) => !state.paid[b.id]);
  const dueTotal = due.reduce((s, b) => s + b.amount, 0);
  const paidTotal = paid.reduce((s, b) => s + b.amount, 0);
  return `
  <div class="page-head"><h1>Bills — December</h1>
  <p>${due.length} bills still to come in December, ${money2(dueTotal)} in all. Mark one paid when the money leaves — it moves to the paid list and the total drops.</p></div>
  <div class="grid main-side">
    <div class="card">
      <h2>Still to pay — ${money2(dueTotal)}</h2>
      ${due.length ? due.map((b) => `<div class="bill">
        <div class="row1"><b>${esc(b.name)}</b><span class="num">${money2(b.amount)}</span></div>
        <div class="due">Due ${esc(b.due)} — ${esc(b.note)}</div>
        <div style="margin-top:8px"><button type="button" class="small" data-pay="${b.id}">Mark paid</button></div>
      </div>`).join("") : `<p class="sub">All December bills are paid. Nothing left to chase.</p>`}
    </div>
    <div class="card">
      <h2>Paid — ${money2(paidTotal)}</h2>
      ${paid.length ? paid.map((b) => `<div class="bill"><div class="row1"><b>${esc(b.name)}</b><span class="num">${money2(b.amount)}</span></div><div class="due">Paid · was due ${esc(b.due)}</div></div>`).join("") : `<p class="sub">Nothing marked paid yet. November's bills — mortgage $1,850, power $142.18, water $68.40 and the rest — are all paid; see Budgets for the full list.</p>`}
      <p class="foot">November fixed bills paid: <b class="num">${money(totalFixed())}</b>.</p>
    </div>
  </div>`;
}

export function viewReports(state) {
  const extra = state.added.reduce((s, t) => s + t.amount, 0);
  const months = MONTHS.map((m) => m.month === "Nov" ? { ...m, spent: m.spent + Math.round(extra) } : m);
  const avg = Math.round(months.reduce((s, m) => s + m.spent, 0) / months.length);
  return `
  <div class="page-head"><h1>Reports</h1>
  <p>Six months of the Marlowe money, June to November 2026. Spending averages ${money(avg)} a month against ${money(totalIncome())} coming in.</p></div>
  <div class="card" style="margin-bottom:16px">
    <h2>Income vs spending</h2>
    ${monthBars(months, 760, 260)}
    <p class="foot">November is counted to the 26th. August ran high — Tom's overtime ($280 extra in) went straight to the porch roof and a new washing machine.</p>
  </div>
  <div class="grid cols-2">
    <div class="card">
      <h2>Spending trend</h2>
      ${sparkline(months.map((m) => m.spent), 520, 90, "#2e7d4f")}
      <p class="foot num">Jun ${money(5120)} → Nov ${money(4751)}: down ${money(5120 - 4751)} since June. The Saturday list did that.</p>
    </div>
    <div class="card">
      <h2>Envelope check</h2>
      <table><thead><tr><th>Envelope</th><th class="amount">Spent</th><th class="amount">Share</th></tr></thead>
      <tbody>${ENVELOPES.map((e) => `<tr><td>${esc(e.name)}</td><td class="amount num">${money(e.spent)}</td><td class="amount num">${Math.round((e.spent / totalEnvelopeSpent()) * 100)}%</td></tr>`).join("")}
      <tr class="total"><td>All envelopes</td><td class="amount num">${money(totalEnvelopeSpent())}</td><td class="amount num">100%</td></tr></tbody></table>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <h2>What the numbers say</h2>
    ${INSIGHTS.map((ins) => `<div class="insight"><h3>${esc(ins.title)}</h3><p>${esc(ins.body)}</p></div>`).join("")}
  </div>`;
}
