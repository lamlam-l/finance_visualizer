import React from 'react';
import { Tag, AlertCircle, Repeat } from 'lucide-react';
import { Transaction } from '../../types';
import { formatCurrency } from '../../utils/currency';

interface HighlightStatsProps {
  topCategoryName: string;
  topCategoryAmount: number;
  biggestExpense: Transaction | null;
  mostFrequentCategoryName: string;
  mostFrequentCategoryCount: number;
}

export const HighlightStats: React.FC<HighlightStatsProps> = ({ 
  topCategoryName, 
  topCategoryAmount, 
  biggestExpense,
  mostFrequentCategoryName,
  mostFrequentCategoryCount
}) => {
  return (
    <div className="space-y-6 flex flex-col h-full">
      {/* Top Category Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex-1 flex flex-col justify-center group hover:border-brand-300 transition-colors">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-slate-500 font-medium text-xs uppercase tracking-wider mb-2">
              Top Spending Category
            </p>
            <h4 className="text-xl font-bold text-slate-900">{topCategoryName}</h4>
            <p className="text-rose-600 font-semibold mt-1">
              -{formatCurrency(topCategoryAmount)}
            </p>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl group-hover:bg-brand-50 transition-colors border border-slate-100 group-hover:border-brand-100">
             <Tag className="w-5 h-5 text-slate-600 group-hover:text-brand-600 transition-colors" />
          </div>
        </div>
      </div>

      {/* Biggest Expense Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex-1 flex flex-col justify-center group hover:border-rose-300 transition-colors">
         <div className="flex items-start justify-between">
          <div className="overflow-hidden">
            <p className="text-slate-500 font-medium text-xs uppercase tracking-wider mb-2">
              Biggest Single Expense
            </p>
            {biggestExpense ? (
              <>
                <h4 className="text-lg font-bold text-slate-900 truncate" title={biggestExpense.note || biggestExpense.category}>
                  {biggestExpense.note || biggestExpense.category}
                </h4>
                <p className="text-rose-600 font-semibold mt-1">
                  {formatCurrency(biggestExpense.amount)}
                </p>
                <p className="text-slate-400 text-xs mt-2">
                  {new Date(biggestExpense.date).toLocaleDateString()}
                </p>
              </>
            ) : (
              <p className="text-slate-400 mt-2 italic">No expenses yet</p>
            )}
          </div>
          <div className="bg-slate-50 p-3 rounded-xl group-hover:bg-rose-50 transition-colors border border-slate-100 group-hover:border-rose-100">
             <AlertCircle className="w-5 h-5 text-slate-600 group-hover:text-rose-600 transition-colors" />
          </div>
        </div>
      </div>

      {/* Most Frequent Category Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex-1 flex flex-col justify-center group hover:border-amber-300 transition-colors">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-slate-500 font-medium text-xs uppercase tracking-wider mb-2">
              Most Frequent Category
            </p>
            <h4 className="text-xl font-bold text-slate-900">{mostFrequentCategoryName}</h4>
            <p className="text-amber-600 font-semibold mt-1">
              {mostFrequentCategoryCount} transactions
            </p>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl group-hover:bg-amber-50 transition-colors border border-slate-100 group-hover:border-amber-100">
             <Repeat className="w-5 h-5 text-slate-600 group-hover:text-amber-600 transition-colors" />
          </div>
        </div>
      </div>
    </div>
  );
};