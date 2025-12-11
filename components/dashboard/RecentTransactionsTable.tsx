import React from 'react';
import { Link } from 'react-router-dom';
import { History, ArrowRight, Tag, Wallet } from 'lucide-react';
import { Transaction } from '../../types';
import { formatCurrency } from '../../utils/currency';
import { getCategoryStyle } from '../../utils/categoryStyles';

interface RecentTransactionsTableProps {
  transactions: Transaction[];
}

export const RecentTransactionsTable: React.FC<RecentTransactionsTableProps> = ({ transactions }) => {
  // Sort by date desc and take top 10
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:border-brand-200 transition-colors animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div>
            <h3 className="font-bold text-slate-800">Recent Activity</h3>
            {/* Subtitle removed */}
        </div>
        <Link 
          to="/transactions" 
          className="group flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors bg-white border border-slate-200 hover:border-brand-200 hover:bg-brand-50 px-4 py-2 rounded-lg shadow-sm"
        >
          View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
            <tr>
              {/* Requested Order: Date, Category, Amount, Wallet, Description */}
              <th className="px-6 py-4 w-32">Date</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4 text-right">Amount</th>
              <th className="px-6 py-4 hidden md:table-cell">Wallet</th>
              <th className="px-6 py-4 hidden lg:table-cell">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {recentTransactions.map((t, idx) => {
               const date = new Date(t.date);
               const categoryStyle = getCategoryStyle(t.category);
               const CategoryIcon = categoryStyle.icon;

               return (
              <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                
                {/* 1. Date */}
                <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                   <div className="flex flex-col">
                      <span className="font-bold text-slate-700">{date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</span>
                      <span className="text-xs text-slate-400 font-medium">{date.getFullYear()}</span>
                   </div>
                </td>

                {/* 2. Category (Bigger text & Icon) */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${categoryStyle.bgClass} ${categoryStyle.colorClass} shadow-sm border border-black/5`}>
                      <CategoryIcon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-base text-slate-800">
                      {t.category}
                    </span>
                  </div>
                </td>

                {/* 3. Amount */}
                <td className="px-6 py-4 text-right whitespace-nowrap">
                   <span className={`font-bold text-base ${t.amount > 0 ? 'text-emerald-600' : 'text-slate-900'}`}>
                      {t.amount > 0 ? '+' : ''}{formatCurrency(t.amount)}
                   </span>
                </td>

                {/* 4. Wallet */}
                <td className="px-6 py-4 hidden md:table-cell text-slate-500">
                    <div className="flex items-center gap-2 justify-end md:justify-start">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                            <Wallet className="w-3 h-3" />
                        </div>
                        <span className="font-medium text-slate-600">{t.wallet}</span>
                    </div>
                </td>

                {/* 5. Description (Show '_' if empty) */}
                <td className="px-6 py-4 hidden lg:table-cell max-w-xs truncate text-slate-500" title={t.note}>
                    {t.note ? t.note : "_"}
                </td>

              </tr>
            )})}
            {recentTransactions.length === 0 && (
                <tr>
                    <td colSpan={5} className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center justify-center text-slate-400">
                            <div className="bg-slate-50 p-4 rounded-full mb-3">
                                <History className="w-8 h-8 opacity-50" />
                            </div>
                            <p className="font-medium text-slate-600">No transactions found</p>
                            <p className="text-sm mt-1">Import an Excel file to see your activity here.</p>
                        </div>
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {recentTransactions.length > 0 && (
          <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 text-center sm:text-right">
              <span className="text-xs text-slate-500 font-medium">Showing latest {recentTransactions.length} transactions</span>
          </div>
      )}
    </div>
  );
};