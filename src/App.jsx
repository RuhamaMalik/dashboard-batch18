import { useRef, useState } from 'react';
import {
  accountsData,
  expensesBreakdownData,
  initialGoalsData,
  notificationsData,
  statisticsData,
  transactionsData,
  upcomingBillsData,
  userProfileData,
} from './data/dashboardData';
import { useGsapStagger } from './hooks/useGsapEntrance';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TotalBalanceCard from './components/TotalBalanceCard';
import GoalsCard from './components/GoalsCard';
import UpcomingBillsCard from './components/UpcomingBillsCard';
import RecentTransactions from './components/RecentTransactions';
import StatisticsChart from './components/StatisticsChart';
import ExpensesBreakdown from './components/ExpensesBreakdown';
import GoalModal from './components/GoalModal';
import BalancesView from './components/views/BalancesView';
import TransactionsView from './components/views/TransactionsView';
import BillsView from './components/views/BillsView';
import ExpensesView from './components/views/ExpensesView';
import GoalsView from './components/views/GoalsView';
import SettingsView from './components/views/SettingsView';
import AuthModal from './components/views/AuthModal';

/**
 * Root Finebank Dashboard application.
 * Manages active navigation view, global search query, account/goal state,
 * and GSAP entrance animations via gsap.context().
 */
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [activeView, setActiveView] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Interactive dashboard state initialized from src/data/dashboardData.js
  const [user, setUser] = useState(userProfileData);
  const [accounts, setAccounts] = useState(accountsData);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [goals, setGoals] = useState(initialGoalsData);
  const [notifications, setNotifications] = useState(notificationsData);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [highlightedExpenseCategory, setHighlightedExpenseCategory] = useState(null);

  const overviewRef = useRef(null);

  // Staggered GSAP entrance animation for Overview cards
  useGsapStagger(overviewRef, '.dash-card', [activeView, isAuthenticated], {
    y: 16,
    duration: 0.45,
    stagger: 0.06,
  });

  const handleNavigate = (view) => {
    setActiveView(view);
    if (view !== 'account-details') {
      setSelectedAccount(null);
    }
    if (view !== 'expenses') {
      setHighlightedExpenseCategory(null);
    }
  };

  const handleOpenAccountDetails = (account) => {
    setSelectedAccount(account);
    setActiveView('account-details');
  };

  const handleRemoveAccount = (accountId) => {
    setAccounts((prev) => prev.filter((acc) => acc.id !== accountId));
  };

  const handleAddAccount = ({ accountType, bankName, branchName, balance }) => {
    const newEntry = {
      id: `ACC-${Date.now()}`,
      accountType,
      bankName,
      branchName,
      cardNetwork: accountType === 'Checking' ? 'visa' : 'mastercard',
      maskedNumber: `**** **** **** ${String(Math.floor(1000 + Math.random() * 9000))}`,
      fullMaskedNumber: `${Math.floor(100 + Math.random() * 899)} 456 880 ${Math.floor(1 + Math.random() * 8)}****`,
      balance,
      totalBalanceContribution: balance,
      status: 'Active',
      transactionsHistory: [],
    };
    setAccounts((prev) => [...prev, newEntry]);
  };

  const handleSaveGoal = ({ targetAmount, achievedAmount }) => {
    setGoals((prev) => ({
      ...prev,
      targetAmount,
      achievedAmount,
    }));
  };

  const handleUpdateCategoryGoal = (goalId, newTarget) => {
    setGoals((prev) => ({
      ...prev,
      categoryGoals: prev.categoryGoals.map((item) =>
        item.id === goalId ? { ...item, target: newTarget } : item
      ),
    }));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  if (!isAuthenticated) {
    return <AuthModal onAuthenticated={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen flex bg-[#F4F5F7] text-[#191919]">
      <Sidebar
        activeView={activeView}
        onNavigate={handleNavigate}
        user={user}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onLogout={() => setIsAuthenticated(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Header
          activeView={activeView}
          user={user}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {activeView === 'overview' && (
            <div ref={overviewRef} className="space-y-6">
              {/* Top 3 Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <TotalBalanceCard
                  accounts={accounts}
                  onViewAllAccounts={() => handleNavigate('balances')}
                  onSelectAccount={handleOpenAccountDetails}
                />

                <GoalsCard
                  goals={goals}
                  onEditGoal={() => setIsGoalModalOpen(true)}
                />

                <div className="md:col-span-2 xl:col-span-1 flex flex-col">
                  <UpcomingBillsCard
                    bills={upcomingBillsData}
                    onViewAllBills={() => handleNavigate('bills')}
                  />
                </div>
              </div>

              {/* Bottom Asymmetric Bento: Recent Transactions (4 cols) + Statistics & Expenses (8 cols) */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                <div className="xl:col-span-4 flex flex-col">
                  <RecentTransactions
                    transactions={transactionsData}
                    globalSearchQuery={searchQuery}
                    onClearGlobalSearch={() => setSearchQuery('')}
                    onViewAllTransactions={() => handleNavigate('transactions')}
                  />
                </div>

                <div className="xl:col-span-8 flex flex-col gap-6">
                  <StatisticsChart statistics={statisticsData} />
                  <ExpensesBreakdown
                    expenses={expensesBreakdownData}
                    onSelectCategory={(category) => {
                      setHighlightedExpenseCategory(category);
                      setActiveView('expenses');
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {(activeView === 'balances' || activeView === 'account-details') && (
            <BalancesView
              accounts={accounts}
              selectedAccount={selectedAccount}
              onSelectAccount={handleOpenAccountDetails}
              onBackToBalances={() => {
                setSelectedAccount(null);
                setActiveView('balances');
              }}
              onRemoveAccount={handleRemoveAccount}
              onAddAccount={handleAddAccount}
              searchQuery={searchQuery}
            />
          )}

          {activeView === 'transactions' && (
            <TransactionsView
              transactions={transactionsData}
              globalSearchQuery={searchQuery}
              onClearGlobalSearch={() => setSearchQuery('')}
            />
          )}

          {activeView === 'bills' && (
            <BillsView
              bills={upcomingBillsData}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
            />
          )}

          {activeView === 'expenses' && (
            <ExpensesView
              statistics={statisticsData}
              expenses={expensesBreakdownData}
              highlightedCategory={highlightedExpenseCategory}
            />
          )}

          {activeView === 'goals' && (
            <GoalsView
              goals={goals}
              onUpdateSavingsGoal={handleSaveGoal}
              onUpdateCategoryGoal={handleUpdateCategoryGoal}
            />
          )}

          {activeView === 'settings' && (
            <SettingsView
              user={user}
              onUpdateUser={(updates) => setUser((prev) => ({ ...prev, ...updates }))}
            />
          )}
        </main>
      </div>

      {/* Overview Goal Edit Modal (Figma Frame 104.1) */}
      <GoalModal
        isOpen={isGoalModalOpen}
        title="Update Savings Goal"
        initialTarget={goals.targetAmount}
        initialPresent={goals.achievedAmount}
        showPresentField
        onClose={() => setIsGoalModalOpen(false)}
        onSave={handleSaveGoal}
      />
    </div>
  );
}
