import React from 'react';
import { Loader2 } from 'lucide-react';
import { useDashboardData } from '../hooks/useDashboardData';
import { NetWorthCard } from '../components/dashboard/NetWorthCard';
import { HighlightStats } from '../components/dashboard/HighlightStats';
import { CashFlowCard } from '../components/dashboard/CashFlowCard';
import { FinancialHealthCard } from '../components/dashboard/FinancialHealthCard';
import { EmptyDashboard } from '../components/dashboard/EmptyDashboard';
import { IncomeExpenseChart } from '../components/dashboard/IncomeExpenseChart';
import { CategoryPieChart } from '../components/dashboard/CategoryPieChart';
import { NetWorthChart } from '../components/dashboard/NetWorthChart';
import { RecentTransactionsTable } from '../components/dashboard/RecentTransactionsTable';

const DashboardPage: React.FC = () => {
  const { metrics, transactions, loading, isEmpty } = useDashboardData();

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-brand-600" />
      </div>
    );
  }

  if (isEmpty || !metrics) {
    return <EmptyDashboard />;
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of your financial performance.</p>
        </div>
      </div>

      {/* Row 1: Net Worth & Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <NetWorthCard
          totalBalance={metrics.totalBalance}
          walletBalances={metrics.walletBalances}
        />
        <HighlightStats
          topCategoryName={metrics.topCategoryName}
          topCategoryAmount={metrics.topCategoryAmount}
          biggestExpense={metrics.biggestExpense}
          mostFrequentCategoryName={metrics.mostFrequentCategoryName}
          mostFrequentCategoryCount={metrics.mostFrequentCategoryCount}
        />
      </div>

      {/* Row 2: Cashflow & Financial Health (Surprise) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <CashFlowCard
          title={`This month (${new Date().toLocaleString('default', { month: 'long' })})`}
          income={metrics.monthIncome}
          expense={metrics.monthExpense}
        />
        <CashFlowCard
          title={`This year (${new Date().getFullYear()})`}
          income={metrics.yearIncome}
          expense={metrics.yearExpense}
        />
        <FinancialHealthCard
          savingsRate={metrics.savingsRate}
          dailyAverageSpend={metrics.dailyAverageSpend}
          runwayMonths={metrics.runwayMonths}
          monthlyAverageSpendYear={metrics.monthlyAverageSpendYear}
        />
      </div>

      {/* Row 3: Income vs Expense Chart & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <IncomeExpenseChart transactions={transactions} />
        </div>
        <div>
          <CategoryPieChart transactions={transactions} />
        </div>
      </div>

      {/* Row 4: Net Worth Evolution */}
      <div className="grid grid-cols-1 gap-6">
        <NetWorthChart transactions={transactions} />
      </div>

      {/* Row 5: Recent Activity Table */}
      <div className="grid grid-cols-1 gap-6">
        <RecentTransactionsTable transactions={transactions} />
      </div>
    </div>
  );
};

export default DashboardPage;