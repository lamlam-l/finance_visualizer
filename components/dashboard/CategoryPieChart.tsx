import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Transaction, CategoryData } from '../../types';
import { getCategoryStatistics } from '../../services/analytics';
import { formatCurrency } from '../../utils/currency';
import Modal from '../Modal';
import { getCategoryStyle } from '../../utils/categoryStyles';

interface CategoryPieChartProps {
  transactions: Transaction[];
}

type FilterType = 'month' | 'year' | 'all';

// Palette generation for vibrant but consistent charts
const EXPENSE_COLORS = [
  '#f43f5e', '#fb7185', '#fda4af', '#e11d48', '#be123c', '#9f1239', '#881337', // Rose/Pink
  '#fb923c', '#fdba74', '#f97316' // Orange accents
];
const INCOME_COLORS = [
  '#10b981', '#34d399', '#6ee7b7', '#059669', '#047857', '#065f46', '#064e3b', // Emerald
  '#2dd4bf', '#5eead4' // Teal accents
];

const formatCompact = (num: number) => {
  if (num >= 1000000000) return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + 'b';
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'm';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return num.toString();
};

const groupSmallCategories = (data: CategoryData[], total: number) => {
    if (data.length <= 5) return data;
    const top = data.slice(0, 4);
    const others = data.slice(4);
    const otherValue = others.reduce((sum, item) => sum + item.value, 0);
    return [
        ...top, 
        { 
            name: 'Other', 
            value: otherValue, 
            percentage: total > 0 ? (otherValue / total) * 100 : 0, 
            count: others.length 
        }
    ];
};

export const CategoryPieChart: React.FC<CategoryPieChartProps> = ({ transactions }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Filter States
  const [filterType, setFilterType] = useState<FilterType>('month');
  const [currentDate, setCurrentDate] = useState(new Date());

  const stats = useMemo(() => {
    return getCategoryStatistics(transactions, filterType, currentDate);
  }, [transactions, filterType, currentDate]);

  const chartIncomeData = useMemo(() => groupSmallCategories(stats.income, stats.totalIncome), [stats.income, stats.totalIncome]);
  const chartExpenseData = useMemo(() => groupSmallCategories(stats.expense, stats.totalExpense), [stats.expense, stats.totalExpense]);

  // Extract top 3 expenses
  const top3Expenses = useMemo(() => {
      return stats.expense.slice(0, 3);
  }, [stats.expense]);

  const handlePrev = () => {
    const newDate = new Date(currentDate);
    if (filterType === 'month') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else if (filterType === 'year') {
      newDate.setFullYear(newDate.getFullYear() - 1);
    }
    setCurrentDate(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(currentDate);
    if (filterType === 'month') {
      newDate.setMonth(newDate.getMonth() + 1);
    } else if (filterType === 'year') {
      newDate.setFullYear(newDate.getFullYear() + 1);
    }
    setCurrentDate(newDate);
  };

  const getDateLabel = () => {
    if (filterType === 'all') return 'All Time';
    if (filterType === 'year') return currentDate.getFullYear().toString();
    return currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  };

  const ChartLabel = ({ value, label, color }: { value: number, label: string, color: string }) => (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
       <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{label}</span>
       <span className={`text-2xl font-bold ${color}`}>{formatCompact(value)}</span>
    </div>
  );

  const DonutChart = ({ data, colors, title, total, colorClass, size = 200 }: any) => (
    <div className="flex flex-col items-center relative" style={{ width: '100%', height: size }}>
       {/* Placed before ResponsiveContainer to ensure Tooltip (which renders inside ResponsiveContainer portal) sits on top */}
       <ChartLabel value={total} label={title} color={colorClass} />
       <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={size * 0.25}
            outerRadius={size * 0.4}
            paddingAngle={2}
            dataKey="value"
            stroke="none"
            isAnimationActive={false}
          >
            {data.map((entry: any, index: number) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip 
             formatter={(value: number) => formatCurrency(value)}
             contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
             wrapperStyle={{ zIndex: 100 }}
             isAnimationActive={false}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );

  const CategoryList = ({ data, colors, type }: { data: any[], colors: string[], type: 'income' | 'expense' }) => (
    <div className="space-y-3">
      <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2 ${type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
        {type === 'income' ? 'Income Sources' : 'Expense Categories'}
        <span className="ml-auto text-xs normal-case bg-slate-100 px-2 py-0.5 rounded-full text-slate-500">
           {data.length} Categories
        </span>
      </h4>
      {data.length === 0 && <div className="text-slate-400 italic text-sm text-center py-4">No data available</div>}
      {data.map((item, index) => {
        const style = getCategoryStyle(item.name);
        const Icon = style.icon;

        return (
        <div key={item.name} className="relative overflow-hidden rounded-lg bg-slate-50 border border-slate-100 group hover:border-slate-300 transition-colors">
          {/* Progress Bar Background */}
          <div 
            className={`absolute top-0 left-0 bottom-0 opacity-10 transition-all duration-500 ease-out`}
            style={{ 
              width: `${item.percentage}%`, 
              backgroundColor: colors[index % colors.length] 
            }}
          />
          
          <div className="relative z-10 p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className={`p-1.5 rounded-md ${style.bgClass} ${style.colorClass} bg-opacity-70 flex-shrink-0`}>
                  <Icon className="w-4 h-4" />
               </div>
               <span className="font-medium text-slate-700 text-sm truncate max-w-[120px] sm:max-w-xs" title={item.name}>
                 {item.name}
               </span>
            </div>
            <div className="text-right">
               <div className="font-bold text-slate-800 text-sm">{formatCurrency(item.value)}</div>
               <div className="text-xs text-slate-500">{item.percentage.toFixed(1)}%</div>
            </div>
          </div>
        </div>
      )})}
    </div>
  );

  return (
    <>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 group hover:border-brand-200 transition-colors h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            Categories
          </h3>
          <button
            onClick={() => setIsModalOpen(true)}
            className="p-2 bg-slate-100 rounded-lg transition-all text-slate-600 hover:text-brand-600 hover:bg-brand-100 cursor-pointer"
          >
             <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 grid grid-cols-2 gap-2 items-center">
           <DonutChart 
              data={chartIncomeData} 
              colors={INCOME_COLORS} 
              title="Income" 
              total={stats.totalIncome} 
              colorClass="text-emerald-600"
              size={160}
           />
           <DonutChart 
              data={chartExpenseData} 
              colors={EXPENSE_COLORS} 
              title="Expense" 
              total={stats.totalExpense} 
              colorClass="text-rose-600"
              size={160}
           />
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100">
             {top3Expenses.length > 0 ? (
                 <div className="flex flex-col gap-3">
                     {top3Expenses.map((cat) => {
                         const style = getCategoryStyle(cat.name);
                         const Icon = style.icon;
                         return (
                            <div key={cat.name} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${style.bgClass} ${style.colorClass} flex-shrink-0`}>
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <p className="text-sm font-bold text-slate-700 truncate max-w-[110px]" title={cat.name}>
                                        {cat.name}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-slate-900">{formatCompact(cat.value)}</p>
                                    <p className="text-xs text-slate-500">{cat.percentage.toFixed(1)}%</p>
                                </div>
                            </div>
                         );
                     })}
                 </div>
             ) : (
                <div className="text-center py-4">
                   <p className="text-xs text-slate-400 font-medium">No expense data</p>
                </div>
             )}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Category Analysis"
      >
        <div className="relative min-h-[500px]">
           {/* Sticky Filter Header */}
           <div className="sticky -top-6 -mx-6 px-6 py-4 bg-white/95 backdrop-blur-sm z-20 border-b border-slate-100 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center bg-slate-100 rounded-lg p-1 border border-slate-200">
                 {(['month', 'year', 'all'] as FilterType[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setFilterType(t)}
                      className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
                        filterType === t 
                          ? 'bg-white text-brand-600 shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                      }`}
                    >
                      {t}
                    </button>
                 ))}
              </div>

              {filterType !== 'all' && (
                 <div className="flex items-center gap-2">
                    <button 
                        onClick={handlePrev} 
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-slate-700 border border-transparent hover:border-slate-200"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="font-bold text-slate-800 min-w-[140px] text-center text-lg">
                       {getDateLabel()}
                    </span>
                    <button 
                        onClick={handleNext} 
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-slate-700 border border-transparent hover:border-slate-200"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                 </div>
              )}
           </div>

           <div className="space-y-8">
               {/* Large Charts */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-emerald-50/30 p-6 rounded-2xl border border-emerald-100/50 flex flex-col items-center justify-center">
                     <DonutChart 
                        data={chartIncomeData} 
                        colors={INCOME_COLORS} 
                        title="Total Income" 
                        total={stats.totalIncome} 
                        colorClass="text-emerald-600"
                        size={280}
                     />
                  </div>
                  <div className="bg-rose-50/30 p-6 rounded-2xl border border-rose-100/50 flex flex-col items-center justify-center">
                     <DonutChart 
                        data={chartExpenseData} 
                        colors={EXPENSE_COLORS} 
                        title="Total Expense" 
                        total={stats.totalExpense} 
                        colorClass="text-rose-600"
                        size={280}
                     />
                  </div>
               </div>

               {/* Detailed Lists */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <CategoryList data={stats.income} colors={INCOME_COLORS} type="income" />
                  <CategoryList data={stats.expense} colors={EXPENSE_COLORS} type="expense" />
               </div>
           </div>
        </div>
      </Modal>
    </>
  );
};
