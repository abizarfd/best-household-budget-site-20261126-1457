// The Marlowe Ledger — household data for November 2026.
// Every figure below is real data for this household: the transactions in
// each category add up exactly to that envelope's "spent" figure, and the
// dashboard totals are computed from these rows, never typed twice.
export const HOUSEHOLD = {
  name: "The Marlowe Ledger",
  address: "47 Linden Lane",
  members: "Maya & Tom Marlowe, Lena (14) and Milo (9)",
  month: "November 2026",
  monthShort: "Nov 2026",
  daysLeft: 4,
  lastDay: "Nov 30",
  currency: "$",
};

export const INCOME = [
  { source: "Maya — teaching salary", amount: 3900 },
  { source: "Tom — electrician wages", amount: 2940 },
];

export const ENVELOPES = [
  { id: "groceries", name: "Groceries", budget: 720, spent: 612, color: "#2e7d4f", note: "GreenMart on Saturdays, corner shop top-ups" },
  { id: "dining", name: "Dining out", budget: 300, spent: 212, color: "#b3541e", note: "Friday pizza is sacred. Saturday takeout is the leak." },
  { id: "transport", name: "Transport", budget: 340, spent: 288, color: "#2b6cb0", note: "Fuel, two bus passes, town parking" },
  { id: "kids", name: "Kids & school", budget: 550, spent: 486, color: "#7c4a9e", note: "Includes Lena's braces instalment, $220" },
  { id: "health", name: "Health", budget: 220, spent: 148, color: "#0e7c7b", note: "Pharmacy, dentist check-up, vitamins" },
  { id: "home", name: "Home & garden", budget: 280, spent: 194, color: "#8a6d3b", note: "Fixing the porch before the winter rains" },
  { id: "fun", name: "Fun & treats", budget: 150, spent: 96, color: "#c2456d", note: "Cinema, one board game, ice cream" },
];

export const FIXED = [
  { name: "Mortgage — 47 Linden Lane", amount: 1850, due: "Nov 1", status: "paid" },
  { name: "City Power & Light", amount: 142.18, due: "Nov 5", status: "paid" },
  { name: "Water — Linden Water Co.", amount: 68.4, due: "Nov 12", status: "paid" },
  { name: "Internet — NorthLink Fibre", amount: 79, due: "Nov 8", status: "paid" },
  { name: "Phones — Maya & Tom", amount: 112, due: "Nov 15", status: "paid" },
  { name: "Car insurance — Shield Mutual", amount: 189, due: "Nov 18", status: "paid" },
  { name: "Car payment — 2019 hatchback", amount: 210, due: "Nov 20", status: "paid" },
];

export const SUBSCRIPTIONS = [
  { name: "StreamBox", amount: 15.99 },
  { name: "Music — family plan", amount: 9.99 },
  { name: "Cloud photos 200 GB", amount: 2.99 },
  { name: "Gym — Tom", amount: 35 },
];

export const GOALS = [
  { id: "braces", name: "Lena's braces", saved: 1740, target: 2400, due: "Mar 2027", monthly: 220, note: "Orthodontist booked. $220 a month, 3 payments left." },
  { id: "roof", name: "Porch roof repair", saved: 1150, target: 1850, due: "Before winter", monthly: 300, note: "Quote from Hale Roofing, $1,850 fixed. Leaks over the door." },
  { id: "emergency", name: "Emergency fund", saved: 4200, target: 6000, due: "Jun 2027", monthly: 400, note: "Three months of groceries and bills. Never touched since 2024." },
  { id: "bike", name: "Milo's bike", saved: 85, target: 160, due: "His birthday", monthly: 25, note: "Red one from CycleWorks. Milo saved $40 of it himself." },
];

export const BILLS = [
  { id: "mortgage", name: "Mortgage — 47 Linden Lane", amount: 1850, due: "Dec 1", status: "scheduled", autopay: true, note: "Auto-pay from the joint account." },
  { id: "power", name: "City Power & Light", amount: 138, due: "Dec 5", status: "estimated", autopay: false, note: "Estimate from last winter's bills." },
  { id: "internet", name: "Internet — NorthLink Fibre", amount: 79, due: "Dec 8", status: "scheduled", autopay: true, note: "Auto-pay." },
  { id: "water", name: "Water — Linden Water Co.", amount: 71, due: "Dec 12", status: "estimated", autopay: false, note: "Estimate. Meter read Dec 10." },
  { id: "phones", name: "Phones — Maya & Tom", amount: 112, due: "Dec 15", status: "scheduled", autopay: true, note: "Auto-pay." },
  { id: "insurance", name: "Car insurance — Shield Mutual", amount: 189, due: "Dec 18", status: "scheduled", autopay: false, note: "Pay by card before the 18th." },
  { id: "gym", name: "Gym — Tom", amount: 35, due: "Dec 20", status: "scheduled", autopay: true, note: "Auto-pay." },
  { id: "stream", name: "StreamBox", amount: 15.99, due: "Dec 22", status: "scheduled", autopay: true, note: "Auto-pay." },
];

// 44 transactions, Nov 1–26. Each category's rows sum exactly to its
// envelope "spent" above: groceries $612, dining $212, transport $288,
// kids $486, health $148, home $194, fun $96.
export const TRANSACTIONS = [
  { date: "Nov 1", merchant: "GreenMart Market", category: "groceries", amount: 86.4, note: "Weekly shop" },
  { date: "Nov 1", merchant: "Corner Bakery", category: "dining", amount: 18.5, note: "Sunday rolls" },
  { date: "Nov 2", merchant: "Shell — Linden Rd", category: "transport", amount: 42, note: "Fuel" },
  { date: "Nov 2", merchant: "BrightSmile Orthodontics", category: "kids", amount: 220, note: "Lena's braces, instalment 9 of 12" },
  { date: "Nov 3", merchant: "Pharmacy — High St", category: "health", amount: 32.4, note: "Milo's inhaler refill" },
  { date: "Nov 4", merchant: "GreenMart Market", category: "groceries", amount: 92.15, note: "Weekly shop" },
  { date: "Nov 5", merchant: "Noodle House", category: "dining", amount: 34.2, note: "Takeout, Thursday" },
  { date: "Nov 6", merchant: "Cinema — Riverside", category: "fun", amount: 28, note: "Two tickets, Milo's pick" },
  { date: "Nov 7", merchant: "GreenMart Market", category: "groceries", amount: 74.8, note: "Weekly shop" },
  { date: "Nov 7", merchant: "Pizza Friday", category: "dining", amount: 28.75, note: "Family pizza night" },
  { date: "Nov 8", merchant: "Bus passes × 2", category: "transport", amount: 90, note: "Monthly passes, Maya & Lena" },
  { date: "Nov 9", merchant: "Hardware Store — Hale", category: "home", amount: 48.75, note: "Porch screws, sealant" },
  { date: "Nov 10", merchant: "School lunch — Lena & Milo", category: "kids", amount: 64, note: "Two weeks" },
  { date: "Nov 11", merchant: "GreenMart Market", category: "groceries", amount: 88.3, note: "Weekly shop" },
  { date: "Nov 12", merchant: "Taco truck — market square", category: "dining", amount: 22.4, note: "Lunch, market day" },
  { date: "Nov 13", merchant: "Shell — Linden Rd", category: "transport", amount: 38.5, note: "Fuel" },
  { date: "Nov 14", merchant: "Art supplies — Lena", category: "kids", amount: 38.5, note: "Sketch pads, pencils" },
  { date: "Nov 15", merchant: "GreenMart Market", category: "groceries", amount: 61.25, note: "Weekly shop" },
  { date: "Nov 15", merchant: "Sushi takeout", category: "dining", amount: 41.6, note: "Saturday, after 8 pm" },
  { date: "Nov 16", merchant: "Dentist — Dr. Okafor", category: "health", amount: 60, note: "Tom's check-up" },
  { date: "Nov 17", merchant: "Light bulbs & fuses", category: "home", amount: 22.4, note: "Hallway lights" },
  { date: "Nov 18", merchant: "GreenMart Market", category: "groceries", amount: 79.6, note: "Weekly shop" },
  { date: "Nov 19", merchant: "Coffee cart — station", category: "dining", amount: 12.8, note: "Two flat whites" },
  { date: "Nov 20", merchant: "Football boots — Milo", category: "kids", amount: 72, note: "Outgrew the old pair" },
  { date: "Nov 21", merchant: "Town parking", category: "transport", amount: 18.5, note: "Saturday market" },
  { date: "Nov 21", merchant: "Burger joint", category: "dining", amount: 26.45, note: "After Milo's match" },
  { date: "Nov 22", merchant: "GreenMart Market", category: "groceries", amount: 64.1, note: "Weekly shop" },
  { date: "Nov 22", merchant: "Board game — The Quarry", category: "fun", amount: 34, note: "Family game night" },
  { date: "Nov 23", merchant: "Vitamins — pharmacy", category: "health", amount: 24.6, note: "Winter vitamins" },
  { date: "Nov 23", merchant: "Garden soil & seed", category: "home", amount: 31, note: "Winter veg patch" },
  { date: "Nov 24", merchant: "Library books — late return", category: "kids", amount: 12.5, note: "Two picture books" },
  { date: "Nov 24", merchant: "Shell — Linden Rd", category: "transport", amount: 45.2, note: "Fuel" },
  { date: "Nov 25", merchant: "GreenMart Market", category: "groceries", amount: 65.4, note: "Weekly shop" },
  { date: "Nov 25", merchant: "Bakery — rye loaf", category: "dining", amount: 27.3, note: "Thanksgiving loaf" },
  { date: "Nov 25", merchant: "Ice cream — Riverside", category: "fun", amount: 12.5, note: "Milo's treat" },
  { date: "Nov 26", merchant: "Eye drops — pharmacy", category: "health", amount: 11, note: "Maya" },
  { date: "Nov 26", merchant: "School trip — Lena", category: "kids", amount: 49, note: "Science museum" },
  { date: "Nov 26", merchant: "Kids' haircuts", category: "kids", amount: 30, note: "Lena & Milo" },
  { date: "Nov 26", merchant: "Curtain rod — hallway", category: "home", amount: 27.85, note: "Replacing the bent one" },
  { date: "Nov 26", merchant: "Plumber — tap washer", category: "home", amount: 64, note: "Kitchen tap stopped dripping" },
  { date: "Nov 26", merchant: "Secondhand books", category: "fun", amount: 21.5, note: "Three paperbacks, Maya" },
  { date: "Nov 26", merchant: "First aid kit refill", category: "health", amount: 20, note: "Plasters, antiseptic" },
  { date: "Nov 26", merchant: "Town parking", category: "transport", amount: 17, note: "Evening, High St" },
  { date: "Nov 26", merchant: "Shell — Linden Rd", category: "transport", amount: 36.8, note: "Fuel" },
];

export const MONTHS = [
  { month: "Jun", income: 6840, spent: 5120 },
  { month: "Jul", income: 6840, spent: 4980 },
  { month: "Aug", income: 7120, spent: 5460 },
  { month: "Sep", income: 6840, spent: 4890 },
  { month: "Oct", income: 6840, spent: 5010 },
  { month: "Nov", income: 6840, spent: 4751 },
];

export const INSIGHTS = [
  { title: "Saturday takeout is the leak", body: "$212 on dining out this month, and $86 of it landed after 8 pm on Saturdays. One home-cooked Saturday saves about $40 — enough to finish Milo's bike fund by Christmas." },
  { title: "Groceries are holding", body: "$612 of $720 with 4 days left. The Saturday shop has stayed under $95 every week since September. Keep the list on the fridge and it stays that way." },
  { title: "The porch roof is nearly there", body: "$1,150 of $1,850 saved. The $300 monthly transfer lands Dec 1 — two more transfers and Hale Roofing can start before the worst of winter." },
];

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}
export function money2(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
export function totalIncome() {
  return INCOME.reduce((s, r) => s + r.amount, 0);
}
export function totalFixed() {
  return FIXED.reduce((s, r) => s + r.amount, 0) + SUBSCRIPTIONS.reduce((s, r) => s + r.amount, 0);
}
export function totalEnvelopeSpent() {
  return ENVELOPES.reduce((s, e) => s + e.spent, 0);
}
export function totalEnvelopeBudget() {
  return ENVELOPES.reduce((s, e) => s + e.budget, 0);
}
export function totalSpent() {
  return totalFixed() + totalEnvelopeSpent();
}
export function totalLeft() {
  return totalIncome() - totalSpent();
}
export function envelopeLeft() {
  return totalEnvelopeBudget() - totalEnvelopeSpent();
}
export function safePerDay() {
  return Math.floor(envelopeLeft() / HOUSEHOLD.daysLeft);
}
export function savingsRate() {
  return Math.round((totalLeft() / totalIncome()) * 100);
}
export function categorySpent(category) {
  return TRANSACTIONS.filter((t) => t.category === category)
    .reduce((s, t) => s + t.amount, 0);
}
