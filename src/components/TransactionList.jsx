import React from 'react';
import { Download, Upload } from 'lucide-react';
import TransactionItem from './TransactionItem';
import SearchBar from './SearchBar';
import DateRangeFilter from './DateRangeFilter';
import { FILTER_OPTIONS } from '../constants/categories';

const TransactionList = ({ 
  transactions, 
  filter, 
  onFilterChange, 
  onEdit, 
  onDelete, 
  onExport,
  onImport,
  searchQuery,
  onSearchChange,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onDateRangeClear
}) => {
  const filterButtons = [
    { value: FILTER_OPTIONS.ALL, label: 'All' },
    { value: FILTER_OPTIONS.INCOME, label: 'Income' },
    { value: FILTER_OPTIONS.EXPENSE, label: 'Expense' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Recent Transactions</h2>
        <div className="flex gap-2 flex-wrap">
          <label className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all duration-300 cursor-pointer">
            <Upload size={18} />
            Import CSV
            <input
              type="file"
              accept=".csv"
              onChange={onImport}
              className="hidden"
            />
          </label>
          <button
            onClick={onExport}
            disabled={transactions.length === 0}
            className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="space-y-4 mb-4">
        <SearchBar
          value={searchQuery}
          onChange={onSearchChange}
        />
        <DateRangeFilter
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={onStartDateChange}
          onEndDateChange={onEndDateChange}
          onClear={onDateRangeClear}
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {filterButtons.map(btn => (
          <button
            key={btn.value}
            onClick={() => onFilterChange(btn.value)}
            className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
              filter === btn.value
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {btn.label}
          </button>
        ))}
        <span className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl text-gray-600 dark:text-gray-300 font-medium">
          {transactions.length} transactions
        </span>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {transactions.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-12">
            <p className="text-lg mb-2">No transactions found</p>
            <p className="text-sm">
              {searchQuery || startDate || endDate 
                ? 'Try adjusting your search or filters'
                : 'Add your first transaction to get started!'}
            </p>
          </div>
        ) : (
          transactions.map(transaction => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TransactionList;

