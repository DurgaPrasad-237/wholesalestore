# Vasant Traders — Stock Ledger (Frontend)

React + Vite + Tailwind v4 frontend for a wholesale/retail inventory business.
Static build only — all data in `src/data/*.js` is mocked. Wire it to the
FastAPI backend by replacing those imports with fetch calls (e.g. React Query).

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
```

## Folder structure

```
src/
  components/      Reusable UI: Sidebar, Topbar, DataTable, StatCard,
                    StockGauge (signature "pallet gauge" stock indicator),
                    StatusPill
  layouts/         AppLayout.jsx — sidebar + <Outlet /> shell
  pages/           One file per route: Dashboard, Inventory, Sales,
                    Purchases, Customers
  data/            Mock data per domain (inventory.js, sales.js,
                    purchases.js, customers.js) — swap for API calls
  utils/           format.js — currency/date helpers
  index.css        Design tokens (@theme) + global styles
  App.jsx          Route table
  main.jsx         Entry point, router provider
```

## Design system

- Palette: ink (#14181f-#4a5568), paper (#f4f1ea), rust accent (#c96a41),
  plus indigo/moss/clay for status states — named tokens in `src/index.css`.
- Type: Fraunces (display headings), Space Grotesk (UI/body), IBM Plex Mono
  (all numeric data — IDs, prices, dates, stock counts).
- Signature element: `StockGauge` renders stock as 10 "crate slats" instead
  of a plain progress bar, tying the UI back to a warehouse/pallet motif.

## Next steps for backend integration

1. Add an `api/` folder with an Axios/fetch client pointed at the FastAPI base URL.
2. Replace the static imports in each page (`from "../data/..."`) with
   `useEffect`/React Query hooks that call `/inventory`, `/sales`,
   `/purchases`, `/customers` endpoints.
3. Add auth (login page + token storage) before exposing this beyond local use.
