# SpendWise: Personal Expense Tracker

Frontend-only React app. All data stays in the browser's LocalStorage.

## Run

Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Then open the address Vite prints (usually http://localhost:5173).
`/dev/components` shows the reusable components (development only).

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Progress

- [x] Phase 1: setup, theme, components, routing, layouts
- [x] Phase 2: authentication
- [x] Phase 3: data and transactions
- [x] Phase 4: budgets
- [x] Phase 5: dashboard and analytics
- [x] Phase 6: profile and settings
- [ ] Phase 7: polish and testing

## Notes

- Accounts are simulated in the browser. Passwords are hashed, but this is not real security.
- Use "Explore the demo account" on the login page for a quick demonstration.
- Data is tied to one browser and address; export a backup from Settings.
