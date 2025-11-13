import React, { useState, useMemo } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import StatsGrid from './components/StatsGrid';
import SavingsGoalCard from './components/SavingsGoalCard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import CategoryBreakdown from './components/CategoryBreakdown';
import BudgetCard from './components/BudgetCard';
import BudgetSettings from './components/BudgetSettings';
import FinancialInsights from './components/FinancialInsights';
import QuickStats from './components/QuickStats';
import TransactionSummary from './components/TransactionSummary';
import RechartsPieChart from './components/charts/RechartsPieChart';
import RechartsMonthlyTrend from './components/charts/RechartsMonthlyTrend';
import RechartsMonthlyComparison from './components/charts/RechartsMonthlyComparison';
import { useTransactions } from './hooks/useTransactions';
import { useTransactionForm } from './hooks/useTransactionForm';
import { useBudget } from './hooks/useBudget';
import { useSavingsGoal } from './hooks/useSavingsGoal';
import { 
  filterTransactions, 
  getExpensesByCategory, 
  calculateTotalExpense,
  getTransactionsByDateRange,
  searchTransactions
} from './utils/calculations';
import { exportToCSV } from './utils/export';
import { importFromCSV } from './utils/import';
import { validateTransaction } from './utils/validation';
import { FILTER_OPTIONS } from './constants/categories';
import toast from 'react-hot-toast';

function App() {
  const {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction
  } = useTransactions();

  const {
    form,
    editingId,
    updateForm,
    resetForm,
    setEditMode,
    cancelEdit,
    isEditing
  } = useTransactionForm();

  const { budget, updateBudget } = useBudget();
  const { savingsGoal, updateSavingsGoal } = useSavingsGoal();

  const [showBudgetSettings, setShowBudgetSettings] = useState(false);
  const [filter, setFilter] = useState(FILTER_OPTIONS.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSubmit = () => {
    const validation = validateTransaction(form);
    if (!validation.isValid) {
      Object.values(validation.errors).forEach(error => {
        toast.error(error);
      });
      return;
    }

    try {
      if (isEditing) {
        updateTransaction(editingId, form);
        toast.success('Transaction updated successfully!');
      } else {
        addTransaction(form);
        toast.success('Transaction added successfully!');
      }
      resetForm();
    } catch (error) {
      toast.error('Failed to save transaction');
    }
  };

  const handleEdit = (transaction) => {
    setEditMode(transaction);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
      toast.success('Transaction deleted successfully!');
    }
  };

  const handleExport = () => {
    try {
      exportToCSV(transactions);
      toast.success('Transactions exported successfully!');
    } catch (error) {
      toast.error('Failed to export transactions');
    }
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const importedTransactions = await importFromCSV(file);
      if (importedTransactions.length === 0) {
        toast.error('No valid transactions found in CSV file');
        return;
      }
      
      importedTransactions.forEach(transaction => {
        addTransaction(transaction);
      });
      
      toast.success(`Successfully imported ${importedTransactions.length} transaction(s)!`);
      e.target.value = '';
    } catch (error) {
      toast.error(`Import failed: ${error.message}`);
      e.target.value = '';
    }
  };

  const handleDateRangeClear = () => {
    setStartDate('');
    setEndDate('');
  };

  // Apply all filters
  const filteredTransactions = useMemo(() => {
    let result = transactions;
    
    // Filter by type
    result = filterTransactions(result, filter);
    
    // Filter by date range
    result = getTransactionsByDateRange(result, startDate, endDate);
    
    // Search
    result = searchTransactions(result, searchQuery);
    
    return result;
  }, [transactions, filter, startDate, endDate, searchQuery]);

  const expensesByCategory = getExpensesByCategory(transactions);
  const totalExpense = calculateTotalExpense(transactions);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 sm:p-6 lg:p-8 transition-colors">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--toast-bg)',
            color: 'var(--toast-color)',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <div className="max-w-7xl mx-auto">
        <Header />

        {/* Stats Cards with Savings Goal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <StatsGrid transactions={transactions} />
          <SavingsGoalCard 
            savingsGoal={savingsGoal} 
            onGoalChange={updateSavingsGoal}
            transactions={transactions}
          />
        </div>

        {/* Budget Section */}
        <div className="mb-8">
          {showBudgetSettings ? (
            <BudgetSettings 
              budget={budget} 
              onBudgetChange={(newBudget) => {
                updateBudget(newBudget);
                setShowBudgetSettings(false);
              }}
              onCancel={() => setShowBudgetSettings(false)}
            />
          ) : (
            <BudgetCard 
              budget={budget} 
              transactions={transactions}
              onSetBudgetClick={() => setShowBudgetSettings(true)}
            />
          )}
        </div>

        {/* Quick Stats and Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <QuickStats transactions={transactions} />
          <FinancialInsights transactions={transactions} budget={budget} />
        </div>

        {/* Charts Section - Recharts */}
        {transactions.length > 0 && (
          <>
            <div className="mb-8">
              <RechartsMonthlyTrend transactions={transactions} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {Object.keys(expensesByCategory).length > 0 && (
                <RechartsPieChart transactions={transactions} />
              )}
              <RechartsMonthlyComparison transactions={transactions} />
            </div>
          </>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Form and Category Breakdown */}
          <div className="lg:col-span-1 space-y-6">
            <TransactionForm
              form={form}
              updateForm={updateForm}
              onSubmit={handleSubmit}
              onCancel={cancelEdit}
              isEditing={isEditing}
            />

            {Object.keys(expensesByCategory).length > 0 && (
              <CategoryBreakdown
                expensesByCategory={expensesByCategory}
                totalExpense={totalExpense}
              />
            )}

            <TransactionSummary transactions={transactions} />
          </div>

          {/* Right Column - Transactions List */}
          <div className="lg:col-span-2">
            <TransactionList
              transactions={filteredTransactions}
              filter={filter}
              onFilterChange={setFilter}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onExport={handleExport}
              onImport={handleImport}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              startDate={startDate}
              endDate={endDate}
              onStartDateChange={setStartDate}
              onEndDateChange={setEndDate}
              onDateRangeClear={handleDateRangeClear}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
