import React from 'react';
import { Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../utils/currency';

interface CashFlowCardProps {
  title: string;
  subtitle?: string;
  income: number;
  expense: number;
}

export const CashFlowCard: React.FC<CashFlowCardProps> = ({ title, subtitle, income, expense }) => {
  const netFlow = income + expense; // expense is negative
  const expenseAbs = Math.abs(expense);
  const expensePercentage = income > 0 ? Math.min((expenseAbs / income) * 100, 100) : 0;
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-brand-200 transition-colors">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          {title}
        </h3>
        {subtitle && (
          <span className="text-xs font-semibold px-2 py-1 bg-slate-50 text-slate-500 rounded border border-slate-200">
            {subtitle}
          </span>
        )}
      </div>
      
      <div className="space-y-6">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-500 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
              Income
            </span>
            <span className="font-semibold text-emerald-600">{formatCurrency(income)}</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-500 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
              Expense
            </span>
            <span className="font-semibold text-rose-600">{formatCurrency(expense)}</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-rose-500 rounded-full" 
              style={{ width: income > 0 ? `${expensePercentage}%` : '0%' }}
            ></div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
          <span className="text-sm text-slate-500 font-medium">Net Flow</span>
          <span className={`text-lg font-bold ${netFlow >= 0 ? 'text-brand-600' : 'text-rose-600'}`}>
            {netFlow > 0 ? '+' : ''}
            {formatCurrency(netFlow)}
          </span>
        </div>
      </div>
    </div>
  );
};