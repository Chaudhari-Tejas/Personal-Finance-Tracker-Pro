import React from 'react';
import { FileText, Download } from 'lucide-react';
import { exportToCSV } from '../utils/export';
import toast from 'react-hot-toast';

const TransactionSummary = ({ transactions }) => {
  const handleExportJSON = () => {
    try {
      const dataStr = JSON.stringify(transactions, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = window.URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `transactions_${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      window.URL.revokeObjectURL(url);
      toast.success('Transactions exported as JSON!');
    } catch (error) {
      toast.error('Failed to export JSON');
    }
  };
  
  const handleExportCSV = () => {
    try {
      exportToCSV(transactions);
      toast.success('Transactions exported as CSV!');
    } catch (error) {
      toast.error('Failed to export CSV');
    }
  };
  
  const totalTransactions = transactions.length;
  const incomeCount = transactions.filter(t => t.type === 'income').length;
  const expenseCount = transactions.filter(t => t.type === 'expense').length;
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
        <FileText className="text-indigo-600 dark:text-indigo-400" size={24} />
        Transaction Summary
      </h2>
      
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">{totalTransactions}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Total</p>
          </div>
          <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{incomeCount}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Income</p>
          </div>
          <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">{expenseCount}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Expenses</p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={handleExportCSV}
            className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-medium transition"
          >
            <Download size={18} />
            Export CSV
          </button>
          <button
            onClick={handleExportJSON}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition"
          >
            <Download size={18} />
            Export JSON
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionSummary;

