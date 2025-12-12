import React from 'react';
import { Loader2, List, TrendingDown, TrendingUp, DollarSign } from 'lucide-react';
import { useTransactions } from '../hooks/useTransactions';
import { TransactionFiltersComponent } from '../components/transactions/TransactionFilters';
import { TransactionsTable } from '../components/transactions/TransactionsTable';
import { Pagination } from '../components/transactions/Pagination';
import { formatCurrency } from '../utils/currency';

const TransactionsPage: React.FC = () => {
  const {
    transactions,
    allTransactions,
    loading,
    filters,
    setFilters,
    sortConfig,
    setSortConfig,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    totalPages,
    totalCount,
    categories,
    wallets,
  } = useTransactions();

  // Calculate summary statistics for filtered transactions
  const summaryStats = React.useMemo(() => {
    const totalIncome = allTransactions
      .filter(t => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = allTransactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const netAmount = totalIncome - totalExpense;

    return {
      totalIncome,
      totalExpense,
      netAmount,
      count: allTransactions.length,
    };
  }, [allTransactions]);

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-brand-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Transactions</h1>
          <p className="text-slate-500 mt-1">View and analyze all your financial transactions.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Count */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:border-brand-200 transition-colors animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-100 text-slate-600">
              <List className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Total Transactions</p>
              <p className="text-xl font-bold text-slate-900">{summaryStats.count}</p>
            </div>
          </div>
        </div>

        {/* Total Income */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:border-emerald-200 transition-colors animate-in fade-in slide-in-from-top-4 duration-500" style={{ animationDelay: '50ms' }}>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-600">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Total Income</p>
              <p className="text-xl font-bold text-emerald-600">
                {formatCurrency(summaryStats.totalIncome)}
              </p>
            </div>
          </div>
        </div>

        {/* Total Expense */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:border-rose-200 transition-colors animate-in fade-in slide-in-from-top-4 duration-500" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-100 text-rose-600">
              <TrendingDown className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Total Expense</p>
              <p className="text-xl font-bold text-rose-600">
                {formatCurrency(summaryStats.totalExpense)}
              </p>
            </div>
          </div>
        </div>

        {/* Net Amount */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:border-brand-200 transition-colors animate-in fade-in slide-in-from-top-4 duration-500" style={{ animationDelay: '150ms' }}>
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${summaryStats.netAmount >= 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Net Amount</p>
              <p className={`text-xl font-bold ${summaryStats.netAmount >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {summaryStats.netAmount >= 0 ? '+' : ''}{formatCurrency(summaryStats.netAmount)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <TransactionFiltersComponent
            filters={filters}
            setFilters={setFilters}
            categories={categories}
            wallets={wallets}
          />
        </div>

        {/* Table and Pagination */}
        <div className="lg:col-span-3 space-y-4">
          <TransactionsTable
            transactions={transactions}
            sortConfig={sortConfig}
            setSortConfig={setSortConfig}
          />

          {totalCount > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalCount={totalCount}
              itemsPerPage={itemsPerPage}
              setCurrentPage={setCurrentPage}
              setItemsPerPage={setItemsPerPage}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;