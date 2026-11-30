import { useRef, useState } from 'react';
import { ArrowLeft, ChevronRight, Plus } from 'lucide-react';
import { useGsapStagger } from '../../hooks/useGsapEntrance';
import { usePagination } from '../../hooks/usePagination';
import { formatCurrency } from '../../utils/formatters';
import Pagination from '../Pagination';

/**
 * Balances & Account Details views matching Figma frames 105 and 106.
 */
export default function BalancesView({
  accounts,
  selectedAccount,
  onSelectAccount,
  onBackToBalances,
  onRemoveAccount,
  onAddAccount,
  searchQuery,
}) {
  const gridRef = useRef(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAccount, setNewAccount] = useState({
    accountType: 'Savings',
    bankName: '',
    branchName: '',
    balance: '',
  });

  useGsapStagger(gridRef, '.balance-card', [accounts.length, selectedAccount?.id], {
    y: 12,
    duration: 0.36,
    stagger: 0.05,
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredAccounts = normalizedQuery
    ? accounts.filter((acc) =>
        [acc.accountType, acc.bankName, acc.branchName, acc.fullMaskedNumber, String(acc.balance)]
          .some((field) => String(field).toLowerCase().includes(normalizedQuery))
      )
    : accounts;

  const historyItems = selectedAccount ? selectedAccount.transactionsHistory || [] : [];
  const {
    currentPage,
    totalPages,
    totalItems,
    startItem,
    endItem,
    paginatedItems,
    goToPage,
  } = usePagination(historyItems, 4, [selectedAccount?.id]);

  const handleCreateAccount = (e) => {
    e.preventDefault();
    if (!newAccount.bankName.trim()) return;
    onAddAccount({
      accountType: newAccount.accountType,
      bankName: newAccount.bankName.trim(),
      branchName: newAccount.branchName.trim() || 'Main Corporate Branch',
      balance: Number(newAccount.balance) || 5000,
    });
    setNewAccount({ accountType: 'Savings', bankName: '', branchName: '', balance: '' });
    setShowAddForm(false);
  };

  // Frame 106: Account Details sub-view
  if (selectedAccount) {
    return (
      <div ref={gridRef} className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToBalances}
              className="p-2 rounded-lg bg-white border border-[#EAECEF] text-[#525256] hover:text-[#191919] transition-colors cursor-pointer"
              aria-label="Back to balances"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h2 className="text-[20px] font-normal text-[#878787]">Account Details</h2>
          </div>
        </div>

        <div className="balance-card bg-white rounded-lg p-6 shadow-[0_20px_25px_rgba(76,103,100,0.06)]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-[#9F9F9F]">Bank Name</p>
              <p className="text-base font-bold text-[#191919] mt-1">
                {selectedAccount.bankName}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9F9F9F]">Account Type</p>
              <p className="text-base font-bold text-[#191919] mt-1">
                {selectedAccount.accountType}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9F9F9F]">Balance</p>
              <p className="text-base font-bold text-[#191919] mt-1 tabular-nums">
                {formatCurrency(selectedAccount.balance)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9F9F9F]">Branch Name</p>
              <p className="text-base font-bold text-[#191919] mt-1">
                {selectedAccount.branchName}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9F9F9F]">Account Number</p>
              <p className="text-base font-bold text-[#191919] mt-1 font-mono">
                {selectedAccount.fullMaskedNumber}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-6 pt-5 border-t border-[#F3F3F3]">
            <button
              type="button"
              onClick={onBackToBalances}
              className="px-6 py-2.5 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              All Accounts
            </button>
            <button
              type="button"
              onClick={() => {
                onRemoveAccount(selectedAccount.id);
                onBackToBalances();
              }}
              className="px-4 py-2.5 text-sm font-medium text-[#525256] hover:text-[#E73D1C] transition-colors cursor-pointer"
            >
              Remove
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-[19px] font-normal text-[#878787] mb-3">Transactions History</h3>
          <div className="balance-card bg-white rounded-lg p-6 shadow-[0_20px_25px_rgba(76,103,100,0.06)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#F3F3F3] text-xs font-bold text-[#191919]">
                    <th className="py-3 pr-4">Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Transaction Type</th>
                    <th className="py-3 px-4">Receipt</th>
                    <th className="py-3 pl-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F5F7] text-sm">
                  {paginatedItems.map((row) => (
                    <tr key={row.id} className="hover:bg-[#FAFBFB] transition-colors">
                      <td className="py-4 pr-4 text-[#525256] tabular-nums whitespace-nowrap">
                        {row.date}
                      </td>
                      <td className="py-4 px-4 text-[#525256] whitespace-nowrap">{row.status}</td>
                      <td className="py-4 px-4 text-[#525256] whitespace-nowrap">{row.type}</td>
                      <td className="py-4 px-4 text-[#525256] font-mono text-xs whitespace-nowrap">
                        {row.receipt}
                      </td>
                      <td className="py-4 pl-4 text-right font-bold text-[#191919] tabular-nums whitespace-nowrap">
                        {formatCurrency(row.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              startItem={startItem}
              endItem={endItem}
              onPageChange={goToPage}
            />
          </div>
        </div>
      </div>
    );
  }

  // Frame 105: Balances Grid
  return (
    <div ref={gridRef} className="space-y-4">
      <h2 className="text-[20px] font-normal text-[#878787]">Balances</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAccounts.map((acc) => (
          <div
            key={acc.id}
            className="balance-card bg-white rounded-lg p-5 shadow-[0_20px_25px_rgba(76,103,100,0.06)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F3F3F3]">
                <span className="text-sm font-bold text-[#666666]">{acc.accountType}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#878787]">{acc.bankName}</span>
                  {acc.cardNetwork === 'mastercard' ? (
                    <span className="inline-flex items-center">
                      <span className="w-4 h-4 rounded-full bg-[#EB001B]" />
                      <span className="w-4 h-4 rounded-full bg-[#F79E1B]/90 -ml-1.5" />
                    </span>
                  ) : (
                    <span className="text-xs font-extrabold italic text-[#1A1F71]">VISA</span>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <p className="text-base font-extrabold text-[#191919] font-mono tracking-tight">
                    {acc.fullMaskedNumber}
                  </p>
                  <p className="text-xs text-[#9F9F9F] mt-0.5">Account Number</p>
                </div>

                <div>
                  <p className="text-lg font-extrabold text-[#191919] tabular-nums">
                    ${acc.balance.toLocaleString('en-US')}
                  </p>
                  <p className="text-xs text-[#9F9F9F] mt-0.5">Total amount</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 mt-5 pt-2">
              <button
                type="button"
                onClick={() => onRemoveAccount(acc.id)}
                className="text-sm font-medium text-[#299D91] hover:text-[#E73D1C] transition-colors cursor-pointer"
              >
                Remove
              </button>
              <button
                type="button"
                onClick={() => onSelectAccount(acc)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Details</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}

        {/* Add Accounts Card matching Frame 105 */}
        <div className="balance-card bg-white rounded-lg p-6 shadow-[0_20px_25px_rgba(76,103,100,0.06)] flex flex-col items-center justify-center min-h-[220px]">
          {!showAddForm ? (
            <div className="text-center space-y-3">
              <button
                type="button"
                onClick={() => setShowAddForm(true)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Accounts</span>
              </button>
              <p className="text-xs font-medium text-[#9F9F9F]">Link a new bank or card</p>
            </div>
          ) : (
            <form onSubmit={handleCreateAccount} className="w-full space-y-2.5">
              <select
                value={newAccount.accountType}
                onChange={(e) => setNewAccount({ ...newAccount, accountType: e.target.value })}
                className="w-full h-9 px-3 rounded-md border border-[#DCDFE4] text-xs text-[#191919]"
              >
                <option value="Savings">Savings</option>
                <option value="Checking">Checking</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Investment">Investment</option>
              </select>
              <input
                type="text"
                required
                placeholder="Bank name (e.g., Prime Bank)"
                value={newAccount.bankName}
                onChange={(e) => setNewAccount({ ...newAccount, bankName: e.target.value })}
                className="w-full h-9 px-3 rounded-md border border-[#DCDFE4] text-xs"
              />
              <input
                type="number"
                required
                placeholder="Initial balance ($)"
                value={newAccount.balance}
                onChange={(e) => setNewAccount({ ...newAccount, balance: e.target.value })}
                className="w-full h-9 px-3 rounded-md border border-[#DCDFE4] text-xs tabular-nums"
              />
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 h-9 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-xs font-semibold cursor-pointer"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 h-9 rounded-md border border-[#DCDFE4] text-xs text-[#525256] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
