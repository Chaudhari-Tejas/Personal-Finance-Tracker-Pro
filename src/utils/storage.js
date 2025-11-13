const STORAGE_KEY = 'finance_tracker_transactions';
const BUDGET_KEY = 'finance_tracker_budget';
const SAVINGS_GOAL_KEY = 'finance_tracker_savings_goal';

/**
 * Load transactions from localStorage
 */
export const loadTransactions = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Error loading transactions:', error);
    return [];
  }
};

/**
 * Save transactions to localStorage
 */
export const saveTransactions = (transactions) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error('Error saving transactions:', error);
  }
};

/**
 * Load budget from localStorage
 */
export const loadBudget = () => {
  try {
    const saved = localStorage.getItem(BUDGET_KEY);
    return saved ? parseFloat(saved) : null;
  } catch (error) {
    console.error('Error loading budget:', error);
    return null;
  }
};

/**
 * Save budget to localStorage
 */
export const saveBudget = (budget) => {
  try {
    if (budget && budget > 0) {
      localStorage.setItem(BUDGET_KEY, budget.toString());
    } else {
      localStorage.removeItem(BUDGET_KEY);
    }
  } catch (error) {
    console.error('Error saving budget:', error);
  }
};

/**
 * Load savings goal from localStorage
 */
export const loadSavingsGoal = () => {
  try {
    const saved = localStorage.getItem(SAVINGS_GOAL_KEY);
    return saved ? parseFloat(saved) : 50000;
  } catch (error) {
    console.error('Error loading savings goal:', error);
    return 50000;
  }
};

/**
 * Save savings goal to localStorage
 */
export const saveSavingsGoal = (goal) => {
  try {
    if (goal && goal > 0) {
      localStorage.setItem(SAVINGS_GOAL_KEY, goal.toString());
    }
  } catch (error) {
    console.error('Error saving savings goal:', error);
  }
};

