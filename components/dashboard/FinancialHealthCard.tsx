import React from 'react';
import { PiggyBank, CalendarClock, Calendar } from 'lucide-react';
import { formatCurrency } from '../../utils/currency';

interface FinancialHealthCardProps {
  savingsRate: number;
  dailyAverageSpend: number;
  runwayMonths: number;
  monthlyAverageSpendYear: number;
}

export const FinancialHealthCard: React.FC<FinancialHealthCardProps> = ({ 
  savingsRate, 
  dailyAverageSpend,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  runwayMonths,
  monthlyAverageSpendYear
}) => {
  // Determine health status based on savings rate
  const getHealthStatus = (rate: number) => {
    if (rate >= 50) return { text: 'Excellent', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200', ring: 'text-emerald-500' };
    if (rate >= 20) return { text: 'Good', color: 'text-brand-700', bg: 'bg-brand-50 border-brand-200', ring: 'text-brand-500' };
    if (rate > 0) return { text: 'Fair', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', ring: 'text-amber-500' };
    return { text: 'Attention', color: 'text-rose-700', bg: 'bg-rose-50 border-rose-200', ring: 'text-rose-500' };
  };

  const status = getHealthStatus(savingsRate);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between hover:border-brand-200 transition-colors">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-3">
             <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg">
               <PiggyBank className="w-5 h-5 text-slate-600" />
             </div>
             <div>
               <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Savings Rate (Last Month)</p>
               <p className="font-bold text-slate-800 text-lg">{savingsRate.toFixed(1)}%</p>
             </div>
           </div>
           
           <div className="relative w-12 h-12 flex-shrink-0">
             <svg className="w-full h-full transform -rotate-90" viewBox="0 0 48 48">
               <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-100" />
               <circle 
                 cx="24" cy="24" r="20" 
                 stroke="currentColor" strokeWidth="4" 
                 fill="transparent" 
                 className={`${status.ring}`} 
                 strokeDasharray={125.6}
                 strokeDashoffset={125.6 - (125.6 * Math.max(0, Math.min(100, savingsRate))) / 100}
                 strokeLinecap="round"
               />
             </svg>
           </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
           <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg">
             <CalendarClock className="w-5 h-5 text-slate-600" />
           </div>
           <div>
             <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Daily Avg Spend (Month)</p>
             <p className="font-bold text-slate-800 text-lg">{formatCurrency(dailyAverageSpend)}</p>
           </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
           <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg">
             <Calendar className="w-5 h-5 text-slate-600" />
           </div>
           <div>
             <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Monthly Avg Spend (Year)</p>
             <p className="font-bold text-slate-800 text-lg">{formatCurrency(monthlyAverageSpendYear)}</p>
           </div>
        </div>
      </div>
    </div>
  );
};