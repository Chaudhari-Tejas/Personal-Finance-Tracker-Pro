/**
 * Parse CSV file and convert to transaction array
 */
export const parseCSV = (csvText) => {
  const lines = csvText.split('\n').filter(line => line.trim());
  if (lines.length < 2) {
    throw new Error('CSV file must have at least a header row and one data row');
  }

  const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
  const transactions = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
    if (values.length !== headers.length) continue;

    const transaction = {};
    headers.forEach((header, index) => {
      transaction[header.toLowerCase()] = values[index];
    });

    // Normalize field names
    const normalized = {
      date: transaction.date || transaction.date,
      type: (transaction.type || '').toLowerCase(),
      category: transaction.category || '',
      amount: parseFloat(transaction.amount || 0),
      description: transaction.description || ''
    };

    if (normalized.date && normalized.type && normalized.category && normalized.amount > 0) {
      transactions.push({
        ...normalized,
        id: Date.now() + i,
        amount: normalized.amount
      });
    }
  }

  return transactions;
};

/**
 * Handle file upload and parse CSV
 */
export const importFromCSV = (file) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file selected'));
      return;
    }

    if (!file.name.endsWith('.csv')) {
      reject(new Error('Please select a CSV file'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const transactions = parseCSV(e.target.result);
        resolve(transactions);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(new Error('Error reading file'));
    reader.readAsText(file);
  });
};

