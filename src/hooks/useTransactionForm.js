import { useState } from 'react';

const getInitialForm = () => ({
  type: 'expense',
  amount: '',
  category: '',
  description: '',
  date: new Date().toISOString().split('T')[0]
});

/**
 * Custom hook for managing transaction form state
 */
export const useTransactionForm = () => {
  const [form, setForm] = useState(getInitialForm);
  const [editingId, setEditingId] = useState(null);

  const updateForm = (updates) => {
    setForm(prev => ({ ...prev, ...updates }));
  };

  const resetForm = () => {
    setForm(getInitialForm());
    setEditingId(null);
  };

  const setEditMode = (transaction) => {
    setForm({
      type: transaction.type,
      amount: transaction.amount.toString(),
      category: transaction.category,
      description: transaction.description || '',
      date: transaction.date
    });
    setEditingId(transaction.id);
  };

  const cancelEdit = () => {
    resetForm();
  };

  return {
    form,
    editingId,
    updateForm,
    resetForm,
    setEditMode,
    cancelEdit,
    isEditing: editingId !== null
  };
};

