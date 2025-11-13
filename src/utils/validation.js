/**
 * Validate transaction form data
 */
export const validateTransaction = (form) => {
  const errors = {};

  if (!form.amount || form.amount <= 0) {
    errors.amount = 'Amount must be greater than 0';
  }

  if (!form.category) {
    errors.category = 'Please select a category';
  }

  if (!form.date) {
    errors.date = 'Please select a date';
  }

  if (form.description && form.description.length > 200) {
    errors.description = 'Description must be less than 200 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate CSV import data
 */
export const validateCSVRow = (row, index) => {
  const errors = [];

  if (!row.date) {
    errors.push(`Row ${index + 1}: Missing date`);
  }

  if (!row.type || !['income', 'expense'].includes(row.type.toLowerCase())) {
    errors.push(`Row ${index + 1}: Invalid type (must be 'income' or 'expense')`);
  }

  if (!row.category) {
    errors.push(`Row ${index + 1}: Missing category`);
  }

  const amount = parseFloat(row.amount);
  if (isNaN(amount) || amount <= 0) {
    errors.push(`Row ${index + 1}: Invalid amount`);
  }

  return errors;
};

