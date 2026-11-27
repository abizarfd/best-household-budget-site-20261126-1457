# The Marlowe Ledger

A household budget site for one family — Maya & Tom Marlowe, Lena (14) and
Milo (9), at 47 Linden Lane — for November 2026. It answers the question the
household actually asks every morning: *how much can we spend today?*

**$131 a day.** That is the number on the front page: $524 is still sitting in
the seven envelopes with 4 days left in the month, so $131 a day lands every
envelope on zero — not over — on November 30.

## What it does

- **Dashboard** — safe-to-spend today, income $6,840 vs spent $4,751, the
  envelope bars, where the money went, the next three bills, and two goals.
- **Transactions** — all 44 November rows with real merchants and dates, plus
  a working add-transaction form and filters by envelope and search. Every
  category's rows add up exactly to its envelope's spent figure.
- **Budgets** — seven envelopes with a +$10 / −$10 budget control each, and
  the fixed bills already paid.
- **Goals** — Lena's braces ($1,740 of $2,400), the porch roof ($1,150 of
  $1,850), the emergency fund ($4,200 of $6,000) and Milo's bike ($85 of
  $160), each with a working Add $50 button.
- **Bills** — December's eight bills with due dates and a Mark paid button
  that moves each bill to the paid list.
- **Reports** — six months of income vs spending, a spending trend, the
  envelope shares, and three written insights (Saturday takeout is the leak:
  $212 this month, $86 of it after 8 pm).

Everything the household edits is stored in the browser's localStorage on
their own device. The site loads no network resource at all: plain HTML, CSS
and vanilla JavaScript under `app/`, no framework, no build step.

## Run it

```sh
node serve.ts            # http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit's `vendor/makefun-frontend.ts` library.

## Files

- `app/index.html` — page shell and navigation
- `app/style.css` — the ledger design: cream paper, ink, deep green
- `app/data.js` — the household's figures for November 2026
- `app/charts.js` — hand-drawn SVG donut, month bars and sparkline
- `app/views.js` — the six pages
- `app/app.js` — hash router, local state, every control's wiring
- `main.ts` — the hand-in program
- `serve.ts` — the local static server
- `screenshots/` — four real renders of the site (desktop ×3, phone ×1)

## License

MIT — see `LICENSE`.
