# Finance Tracker Pro

A personal finance dashboard built with React. Record income and expenses, set a budget and a savings goal, and see where your money goes through charts and summary cards. Everything runs in the browser and is saved to `localStorage`, so there is no backend and no sign-up.

> Screenshots: _coming soon_

## Features

**Transactions**
- Add, edit, and delete income and expense transactions with amount, category, date, and an optional note
- Built-in categories: 6 for income (Salary, Freelance, Investment, ...) and 9 for expenses (Food & Dining, Transport, Bills & Utilities, ...)
- Form validation (amount must be greater than 0, category and date required, note up to 200 characters)
- Search by category, description, or amount
- Filter by type (All / Income / Expense) and by date range
- Transactions are listed newest first

**Dashboard**
- Summary cards for total balance, total income, and total expenses, with this month's figures
- Savings goal card with a progress bar (editable goal, default ₹50,000)
- Budget card showing spent, remaining, and percentage used; the bar turns yellow at 80% and red when you go over
- Quick stats for this month: income, expenses, balance, and average expense
- Rule-based financial insights, such as high spending rate, good savings rate, near or over budget, top spending category, and negative balance
- Expense breakdown by category with percentages

**Charts** (Recharts)
- 6-month trend line chart of income, expenses, and savings
- Pie chart of expenses by category
- Bar chart comparing monthly income and expenses for the last 6 months

**Data and UI**
- Import transactions from CSV
- Export transactions to CSV or JSON
- Light and dark mode toggle; your choice is remembered
- Toast notifications for actions and errors
- Responsive layout for mobile, tablet, and desktop

## Tech stack

| Area | Tools |
|------|-------|
| UI | React 18 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 (class-based dark mode) |
| Charts | Recharts |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Storage | Browser `localStorage` |

## Getting started

### Prerequisites

- Node.js 18 or newer (tested with Node.js 24)
- npm

### Install and run

```bash
git clone https://github.com/Chaudhari-Tejas/Personal-Finance-Tracker-Pro.git
cd Personal-Finance-Tracker-Pro
npm install --legacy-peer-deps
npm run dev
```

Then open the URL that Vite prints (usually `http://localhost:5173`).

> `--legacy-peer-deps` is needed because of a peer-dependency conflict between `apexcharts` and `react-apexcharts` in `package.json`.

### Build for production

```bash
npm run build     # outputs to dist/
npm run preview   # serves the production build locally
```

## CSV import format

The first row must be a header. Column names are not case-sensitive.

```csv
Date,Type,Category,Amount,Description
2025-11-01,income,Salary,50000,November salary
2025-11-03,expense,Food & Dining,450,Lunch
```

- `Type` must be `income` or `expense`
- `Amount` must be greater than 0
- Rows with missing fields are skipped
- Values must not contain commas, because the parser splits on every comma

The file produced by **Export CSV** uses this same format, so you can import it back.

## Project structure

```
src/
├── components/        UI components (cards, form, list, filters)
│   └── charts/        Recharts chart components
├── constants/         Categories and filter options
├── context/           Theme (light/dark) context
├── hooks/             useTransactions, useTransactionForm, useBudget, useSavingsGoal
├── utils/             Calculations, CSV import/export, localStorage, validation
├── App.jsx            Page layout and state wiring
└── main.jsx           Entry point
```

## Data and privacy

All data stays in your browser's `localStorage`. Nothing is sent to a server. Clearing your browser data will delete your transactions, so use **Export** to keep a backup.

## Author

**Tejas Chaudhari**: [GitHub](https://github.com/Chaudhari-Tejas) · [LinkedIn](https://www.linkedin.com/in/tejas-chaudhari-19735b2b0)
