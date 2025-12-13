import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Calendar, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { Transaction } from '../../../types';
import { formatCurrency } from '../../../utils/currency';

interface WalletTransactionPatternChartProps {
    transactions: Transaction[];
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const WalletTransactionPatternChart: React.FC<WalletTransactionPatternChartProps> = ({ transactions }) => {
    const data = useMemo(() => {
        const dayStats = DAYS.map(day => ({
            day: day.substring(0, 3),
            fullDay: day,
            income: 0,
            expense: 0,
            count: 0
        }));

        transactions.forEach(t => {
            if (t.excludeFromReport) return;

            const date = new Date(t.date);
            const dayIndex = date.getDay();

            dayStats[dayIndex].count++;
            if (t.amount > 0) {
                dayStats[dayIndex].income += t.amount;
            } else {
                dayStats[dayIndex].expense += Math.abs(t.amount);
            }
        });

        const maxIncome = Math.max(...dayStats.map(d => d.income));
        const maxExpense = Math.max(...dayStats.map(d => d.expense));
        const maxCount = Math.max(...dayStats.map(d => d.count));

        const busiestDay = dayStats.reduce((max, day) => day.count > max.count ? day : max, dayStats[0]);
        const highestIncomeDay = dayStats.reduce((max, day) => day.income > max.income ? day : max, dayStats[0]);
        const highestExpenseDay = dayStats.reduce((max, day) => day.expense > max.expense ? day : max, dayStats[0]);

        return {
            dayStats,
            busiestDay,
            highestIncomeDay,
            highestExpenseDay,
            maxIncome,
            maxExpense,
            maxCount
        };
    }, [transactions]);

    const { dayStats, busiestDay, highestIncomeDay, highestExpenseDay } = data;

    if (transactions.length === 0) {
        return (
            <div className="flex items-center justify-center h-[300px] text-slate-400">
                No transaction data available
            </div>
        );
    }

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const income = payload.find((p: any) => p.dataKey === 'income')?.value || 0;
            const expense = payload.find((p: any) => p.dataKey === 'expense')?.value || 0;
            const count = payload[0]?.payload?.count || 0;

            return (
                <div className="bg-white p-4 border border-slate-200 shadow-xl rounded-lg text-sm">
                    <p className="font-bold text-slate-800 mb-2">{payload[0]?.payload?.fullDay}</p>
                    <div className="space-y-1">
                        <div className="flex items-center justify-between gap-4">
                            <span className="text-emerald-600 flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                Income:
                            </span>
                            <span className="font-bold text-emerald-600">{formatCurrency(income)}</span>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <span className="text-rose-600 flex items-center gap-1">
                                <TrendingDown className="w-3 h-3" />
                                Expense:
                            </span>
                            <span className="font-bold text-rose-600">{formatCurrency(expense)}</span>
                        </div>
                        <div className="flex items-center justify-between gap-4 pt-1 border-t border-slate-100">
                            <span className="text-slate-500 flex items-center gap-1">
                                <Activity className="w-3 h-3" />
                                Transactions:
                            </span>
                            <span className="font-bold text-slate-700">{count}</span>
                        </div>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="flex flex-col h-full">
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-slate-800">Transaction Patterns by Day</h3>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                    <ResponsiveContainer width="100%">
                        <BarChart data={dayStats} margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                            <defs>
                                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                                    <stop offset="100%" stopColor="#059669" stopOpacity={0.7} />
                                </linearGradient>
                                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.9} />
                                    <stop offset="100%" stopColor="#e11d48" stopOpacity={0.7} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                            <XAxis
                                dataKey="day"
                                tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                                axisLine={{ stroke: '#cbd5e1' }}
                            />
                            <YAxis
                                tick={{ fill: '#64748b', fontSize: 12 }}
                                axisLine={{ stroke: '#cbd5e1' }}
                                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                            />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }} />
                            <Legend
                                iconType="circle"
                                wrapperStyle={{ paddingTop: '20px' }}
                                formatter={(value) => (
                                    <span className="text-sm font-medium text-slate-700">
                                        {value.charAt(0).toUpperCase() + value.slice(1)}
                                    </span>
                                )}
                            />
                            <Bar
                                dataKey="income"
                                fill="url(#incomeGradient)"
                                radius={[6, 6, 0, 0]}
                                maxBarSize={50}
                            />
                            <Bar
                                dataKey="expense"
                                fill="url(#expenseGradient)"
                                radius={[6, 6, 0, 0]}
                                maxBarSize={50}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="lg:w-80 space-y-3">
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 border border-indigo-100">
                        <div className="flex items-center gap-2 mb-2">
                            <Activity className="w-4 h-4 text-indigo-600" />
                            <h4 className="font-bold text-slate-800 text-sm">Most Active Day</h4>
                        </div>
                        <p className="text-2xl font-bold text-indigo-600">{busiestDay.fullDay}</p>
                        <p className="text-xs text-slate-600 mt-1">
                            {busiestDay.count} transaction{busiestDay.count !== 1 ? 's' : ''}
                        </p>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-4 border border-emerald-100">
                        <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="w-4 h-4 text-emerald-600" />
                            <h4 className="font-bold text-slate-800 text-sm">Highest Income Day</h4>
                        </div>
                        <p className="text-2xl font-bold text-emerald-600">{highestIncomeDay.fullDay}</p>
                        <p className="text-xs text-slate-600 mt-1">
                            {formatCurrency(highestIncomeDay.income)} earned
                        </p>
                    </div>

                    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg p-4 border border-rose-100">
                        <div className="flex items-center gap-2 mb-2">
                            <TrendingDown className="w-4 h-4 text-rose-600" />
                            <h4 className="font-bold text-slate-800 text-sm">Highest Expense Day</h4>
                        </div>
                        <p className="text-2xl font-bold text-rose-600">{highestExpenseDay.fullDay}</p>
                        <p className="text-xs text-slate-600 mt-1">
                            {formatCurrency(highestExpenseDay.expense)} spent
                        </p>
                    </div>

                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-4 border border-amber-100">
                        <div className="flex items-center gap-2 mb-2">
                            <Calendar className="w-4 h-4 text-amber-600" />
                            <h4 className="font-bold text-slate-800 text-sm">Weekly Pattern</h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                            {busiestDay.fullDay === highestExpenseDay.fullDay
                                ? `You're most active and spend the most on ${busiestDay.fullDay}s.`
                                : `You're busiest on ${busiestDay.fullDay}s but spend most on ${highestExpenseDay.fullDay}s.`
                            }
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WalletTransactionPatternChart;
