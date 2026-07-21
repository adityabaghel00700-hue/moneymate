# MoneyMate — Personal Finance Manager

A mobile app to track personal income, expenses, loans/EMIs, savings, and
overall financial health in one place. Built with React Native (Expo) +
TypeScript.

![platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android%20%7C%20Web-informational)
![tests](https://img.shields.io/badge/tests-11%2F11%20passing-brightgreen)

## Features

- **Dashboard** — monthly income, expense, savings, active loans, total
  outstanding debt, monthly EMI total, next EMI due date, and a Financial
  Health Score (0–100).
- **Income Tracker** — date, source, category, amount, notes.
- **Expense Tracker** — date, category, amount, payment mode, notes.
- **Loans & EMI Tracker** — lender, principal, outstanding balance, interest
  rate, EMI amount, tenure, next due date, repayment progress bar.
- **Savings Tracker** — savings entries (RD/FD/SIP/stocks/cash) tied to
  named goals, with goal progress bars.
- **Reports** — 6-month income vs. expense trend, net savings trend, and a
  summary of your financial health score.

All data is stored locally on-device (`AsyncStorage`) — nothing leaves your
phone.

## Tech Stack

| Layer            | Choice                                   |
|-------------------|-------------------------------------------|
| Framework         | React Native + Expo (SDK 51)              |
| Language          | TypeScript (strict mode)                  |
| Navigation        | React Navigation (bottom tabs)            |
| Local storage     | `@react-native-async-storage/async-storage` |
| Charts            | `react-native-chart-kit` + `react-native-svg` |
| Testing           | Jest + ts-jest                            |
| CI-ready build     | EAS Build (`eas.json`)                    |

## Project Structure

```
moneymate/
├── App.tsx                     # Entry point
├── app.json                    # Expo app config
├── eas.json                    # EAS Build profiles
├── package.json
├── tsconfig.json
├── src/
│   ├── theme/colors.ts         # "Ledger" design tokens
│   ├── types/index.ts          # Shared TypeScript interfaces
│   ├── utils/
│   │   ├── finance.ts          # Core calculation engine (unit tested)
│   │   └── format.ts           # Currency/date/id helpers
│   ├── storage/
│   │   ├── db.ts               # AsyncStorage read/write helpers
│   │   └── FinanceContext.tsx  # App-wide state + persistence
│   ├── data/sampleData.ts      # First-run seed data
│   ├── navigation/BottomTabs.tsx
│   ├── components/             # StatCard, Gauge, LedgerRow
│   └── screens/                # Dashboard, Transactions, Loans, Savings, Reports
└── __tests__/finance.test.ts   # 11 unit tests for the calculation engine
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the unit tests
npm test

# 3. Start the Expo dev server
npm start
# then press `i` for iOS simulator, `a` for Android emulator,
# or scan the QR code with the Expo Go app on your phone
```

## Financial Health Score

A weighted composite (0–100) of four ratios computed from your current
month's data:

- **Savings rate** (40%) — `(income − expense − EMI) / income`
- **Expense discipline** (25%) — `1 − (expense / income)`
- **EMI burden** (20%) — `1 − (EMI / income)`
- **Debt load** (15%) — `1 − (outstanding debt / annual income)`, capped

| Score  | Label     |
|--------|-----------|
| 70–100 | Strong    |
| 45–69  | Stable    |
| 20–44  | Fragile   |
| 0–19   | At Risk   |

See `src/utils/finance.ts` for the exact implementation and
`__tests__/finance.test.ts` for the test cases that pin down its behavior.

## Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — app architecture and data flow
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — build & publish to TestFlight / Play Store
- [`docs/QA_TEST_PLAN.md`](docs/QA_TEST_PLAN.md) — manual test plan & results
- [`docs/USER_GUIDE.md`](docs/USER_GUIDE.md) — how to use the app

## License

MIT — see [`LICENSE`](LICENSE).
