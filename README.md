# 💰 Personal Finance Tracker

A professional, full-featured React application for comprehensive personal finance management with advanced analytics, budgeting, and data visualization capabilities.

## 🚀 Live Demo

[Add your deployed link here]

## ✨ Key Features

### Core Functionality
- **Transaction Management**: Full CRUD operations for income and expense tracking
- **Real-time Statistics**: Live calculation of balance, total income, and expenses
- **Category Management**: Organized categorization for better financial insights
- **Data Persistence**: LocalStorage integration for offline-first experience

### Advanced Features
- **Budget Tracking**: Set monthly budgets with visual progress indicators and alerts
- **Search & Filter**: Powerful search functionality and date range filtering
- **Data Import/Export**: CSV import and export for data portability
- **Dark Mode**: Complete dark theme support with system preference detection
- **Interactive Charts**: 
  - Expense breakdown (Donut chart)
  - Income breakdown (Donut chart)
  - Transaction trends over time (Area chart)
  - Monthly comparison (Bar chart)
- **Toast Notifications**: User-friendly feedback for all actions
- **Responsive Design**: Fully responsive layout for all device sizes

### Technical Highlights
- **Component-Based Architecture**: Modular, reusable components
- **Custom Hooks**: Reusable state management logic
- **Error Handling**: Comprehensive validation and error management
- **Performance Optimized**: Memoization and efficient rendering
- **Accessibility**: ARIA labels and keyboard navigation support

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with Dark Mode
- **Charts**: ApexCharts
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Date Utilities**: date-fns
- **State Management**: React Hooks (Context API)
- **Data Persistence**: LocalStorage

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone [your-repo-url]
cd personal-finance-tracker
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── charts/         # Chart visualization components
│   │   ├── ExpenseChart.jsx
│   │   ├── IncomeChart.jsx
│   │   ├── TransactionTrendChart.jsx
│   │   └── MonthlyComparisonChart.jsx
│   ├── BudgetCard.jsx
│   ├── BudgetSettings.jsx
│   ├── CategoryBreakdown.jsx
│   ├── DateRangeFilter.jsx
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── StatsCard.jsx
│   ├── StatsGrid.jsx
│   ├── ThemeToggle.jsx
│   ├── TransactionForm.jsx
│   ├── TransactionItem.jsx
│   └── TransactionList.jsx
├── context/            # React Context providers
│   └── ThemeContext.jsx
├── constants/          # Application constants
│   └── categories.js
├── hooks/              # Custom React hooks
│   ├── useBudget.js
│   ├── useTransactionForm.js
│   └── useTransactions.js
├── utils/              # Utility functions
│   ├── calculations.js
│   ├── export.js
│   ├── import.js
│   ├── storage.js
│   └── validation.js
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── index.css           # Global styles
```

## 🎯 Usage Guide

### Adding Transactions
1. Select transaction type (Income/Expense)
2. Enter amount, category, date, and optional description
3. Click "Add Transaction"

### Setting Budget
1. Click "Set Budget" button
2. Enter your monthly budget amount
3. Monitor progress in the budget card

### Filtering & Search
- Use the search bar to find transactions by category, description, or amount
- Select date range to filter by specific periods
- Use type filters (All/Income/Expense) for quick filtering

### Data Management
- **Export**: Click "Export CSV" to download all transactions
- **Import**: Click "Import CSV" to bulk import transactions from CSV files

### Dark Mode
- Click the theme toggle in the header to switch between light and dark modes
- Preference is saved automatically

## 🔧 Key Components

### Custom Hooks
- **useTransactions**: Manages transaction state and CRUD operations
- **useTransactionForm**: Handles form state and edit mode
- **useBudget**: Manages budget state and persistence

### Utility Functions
- **calculations.js**: Financial calculations (totals, balances, filtering, search)
- **export.js**: CSV export functionality
- **import.js**: CSV import and parsing
- **storage.js**: LocalStorage operations
- **validation.js**: Form and data validation

## 🎨 Design Features

- Modern gradient backgrounds with dark mode support
- Smooth transitions and hover effects
- Responsive grid layouts
- Beautiful chart visualizations
- Intuitive user interface
- Professional color scheme
- Accessible design patterns

## 📊 Features Breakdown

### Budget Management
- Set and track monthly budgets
- Visual progress indicators
- Budget alerts (over budget, near limit)
- Remaining budget calculation

### Analytics & Insights
- Real-time financial statistics
- Category-wise expense breakdown
- Income vs Expense trends
- Monthly comparison charts
- Interactive data visualizations

### Data Management
- CSV import/export
- LocalStorage persistence
- Data validation
- Error handling

## 🚀 Performance Optimizations

- React.memo for component optimization
- useMemo for expensive calculations
- Efficient filtering and search algorithms
- Lazy loading for charts
- Optimized re-renders

## 🔒 Data Privacy

All data is stored locally in your browser's LocalStorage. No data is sent to external servers, ensuring complete privacy.

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

[Your Name]
- Portfolio: [Your Portfolio]
- LinkedIn: [Your LinkedIn]
- Email: [Your Email]

## 🙏 Acknowledgments

- ApexCharts for beautiful visualizations
- Lucide React for icons
- Tailwind CSS for styling
- React Hot Toast for notifications

---

**Built with ❤️ using React and modern web technologies**
