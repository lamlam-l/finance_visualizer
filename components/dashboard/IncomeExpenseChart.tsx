import React, { useState, useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Maximize2, BarChart3 } from 'lucide-react';
import { Transaction, TimeFilter } from '../../types';
import { processChartData } from '../../services/analytics';
import { formatCurrency } from '../../utils/currency';
import Modal from '../Modal';

interface IncomeExpenseChartProps {
  transactions: Transaction[];
}

export const IncomeExpenseChart: React.FC<IncomeExpenseChartProps> = ({ transactions }) => {
  const [filter, setFilter] = useState<TimeFilter>('this_year');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const data = useMemo(() => processChartData(transactions, filter), [transactions, filter]);

  const FilterControls = () => (
    <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
      {(['this_year', '12_months', 'all_time'] as TimeFilter[]).map((f) => (
        <button
          key={f}
          onClick={(e) => { e.stopPropagation(); setFilter(f); }}
          className={`
            px-3 py-1 text-xs font-medium rounded-md transition-all duration-200
            ${filter === f 
              ? 'bg-white text-brand-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-900'
            }
          `}
        >
          {f === 'this_year' ? 'This Year' : f === '12_months' ? '12 Months' : 'All Time'}
        </button>
      ))}
    </div>
  );

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-slate-200 shadow-xl rounded-xl text-sm z-50">
          <p className="font-bold text-slate-800 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 mb-1">
              <div 
                className="w-2 h-2 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-slate-500 capitalize">{entry.name}:</span>
              <span className="font-medium ml-auto">
                {formatCurrency(entry.value)}
              </span>
            </div>
          ))}
          <div className="border-t border-slate-100 mt-2 pt-2 flex items-center justify-between gap-4">
             <span className="text-slate-500">Net:</span>
             <span className={`font-bold ${payload[0].payload.net >= 0 ? 'text-brand-600' : 'text-rose-600'}`}>
               {formatCurrency(payload[0].payload.net)}
             </span>
          </div>
        </div>
      );
    }
    return null;
  };

  const ChartVisuals = ({ height = 300 }: { height?: number }) => (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 10, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="label" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 12 }} 
            dy={10}
          />
          <YAxis 
            hide={true} 
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} isAnimationActive={false} />
          {/* Legend removed */}
          <Bar 
            name="Income"
            dataKey="income" 
            fill="#10b981" // Emerald 500
            radius={[4, 4, 0, 0]} 
            barSize={20}
            isAnimationActive={false}
          />
          <Bar 
            name="Expense"
            dataKey="expense" 
            fill="#f43f5e" // Rose 500
            radius={[4, 4, 0, 0]}
            barSize={20}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <>
      <div 
        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 group hover:border-brand-200 transition-colors relative"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            Income vs Expense
          </h3>
          <div className="flex items-center gap-3">
            <FilterControls />
            <button
              onClick={() => setIsModalOpen(true)}
              className="p-2 bg-slate-100 rounded-lg transition-all text-slate-600 hover:text-brand-600 hover:bg-brand-100 cursor-pointer"
            >
               <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <ChartVisuals />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Income vs Expense Analysis"
      >
        <div className="space-y-8">
           <div className="flex justify-end">
             <FilterControls />
           </div>

           <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
             <ChartVisuals height={400} />
           </div>

           <div>
             <h4 className="text-lg font-bold text-slate-800 mb-4">Detailed Breakdown</h4>
             <div className="overflow-x-auto border border-slate-200 rounded-xl">
               <table className="w-full text-sm text-left">
                 <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                   <tr>
                     <th className="px-6 py-4">Period</th>
                     <th className="px-6 py-4 text-emerald-600">Income</th>
                     <th className="px-6 py-4 text-rose-600">Expense</th>
                     <th className="px-6 py-4 text-right">Net Flow</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {data.map((row, i) => (
                     <tr key={i} className="hover:bg-slate-50 transition-colors">
                       <td className="px-6 py-4 font-medium text-slate-700">{row.label}</td>
                       <td className="px-6 py-4 text-emerald-600 font-medium">+{formatCurrency(row.income)}</td>
                       <td className="px-6 py-4 text-rose-600 font-medium">-{formatCurrency(row.expense)}</td>
                       <td className={`px-6 py-4 text-right font-bold ${row.net >= 0 ? 'text-brand-600' : 'text-rose-600'}`}>
                         {row.net > 0 ? '+' : ''}{formatCurrency(row.net)}
                       </td>
                     </tr>
                   ))}
                 </tbody>
                 <tfoot className="bg-slate-50 font-bold border-t border-slate-200">
                    <tr>
                      <td className="px-6 py-4">Total</td>
                      <td className="px-6 py-4 text-emerald-600">
                        {formatCurrency(data.reduce((acc, curr) => acc + curr.income, 0))}
                      </td>
                      <td className="px-6 py-4 text-rose-600">
                        {formatCurrency(data.reduce((acc, curr) => acc + curr.expense, 0))}
                      </td>
                      <td className="px-6 py-4 text-right text-slate-800">
                        {formatCurrency(data.reduce((acc, curr) => acc + curr.net, 0))}
                      </td>
                    </tr>
                 </tfoot>
               </table>
             </div>
           </div>
        </div>
      </Modal>
    </>
  );
};