/**
 * Formatting and client-side search filtering utilities for Finebank.
 */

export function formatCurrency(amount, options = {}) {
  const { decimals = 2 } = options;
  const numeric = Number(amount) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(numeric);
}

/**
 * Case-insensitive multi-field search filter for transactions.
 * Matches item title, merchant/shopName, category, status, id, paymentMethod, or amount.
 */
export function filterTransactions(transactions, query, activeTab = 'All') {
  const normalizedQuery = query.trim().toLowerCase();

  return transactions.filter((tx) => {
    // Filter by segment tab ('All' | 'Revenue' | 'Expenses')
    if (activeTab !== 'All' && tx.type !== activeTab) {
      return false;
    }

    if (!normalizedQuery) return true;

    const searchableFields = [
      tx.id,
      tx.item,
      tx.shopName,
      tx.category,
      tx.status,
      tx.type,
      tx.paymentMethod,
      tx.date,
      String(tx.amount),
      tx.amount.toFixed(2),
      `$${tx.amount.toFixed(2)}`,
    ];

    return searchableFields.some((field) =>
      String(field).toLowerCase().includes(normalizedQuery)
    );
  });
}

/**
 * Case-insensitive search filter for upcoming bills.
 */
export function filterBills(bills, query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return bills;

  return bills.filter((bill) =>
    [bill.id, bill.brand, bill.title, bill.planTitle, bill.category, bill.status, bill.lastCharge, String(bill.amount)]
      .some((field) => String(field).toLowerCase().includes(normalizedQuery))
  );
}
