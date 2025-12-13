import React, { useMemo, useState } from 'react';
import {
    ComposedChart,
    Bar,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { Transaction } from '../../../types';
import { formatCurrency } from '../../../utils/currency';

interface WalletMonthlyChangeChartProps {
    transactions: Transaction[];
    className?: string;
}

type TimeRange = '12_months' | 'this_year' | 'all_time';

const WalletMonthlyChangeChart: React.FC<WalletMonthlyChangeChartProps> = ({ transactions, className }) => {
    const [timeRange, setTimeRange] = useState<TimeRange>('12_months');

    const data = useMemo(() => {
        if (!transactions.length) return [];

        interface MonthlyStat {
            date: number;
            change: number;
        }

        const grouped = transactions.reduce((acc, t) => {
            const date = new Date(t.date);
            const key = `${date.getFullYear()}-${date.getMonth()}`;
            if (!acc[key]) {
                acc[key] = {
                    date: new Date(date.getFullYear(), date.getMonth(), 1).getTime(),
                    change: 0
                };
            }
            acc[key].change += t.amount;
            return acc;
        }, {} as Record<string, MonthlyStat>);

        const sorted = (Object.values(grouped) as MonthlyStat[]).sort((a, b) => a.date - b.date);

        const withPercentage = sorted.map((item, index) => {
            let percentageChange = 0;
            if (index > 0) {
                const prev = sorted[index - 1].change;
                if (prev !== 0) {
                    percentageChange = ((item.change - prev) / Math.abs(prev)) * 100;
                } else if (item.change !== 0) {
                    percentageChange = item.change > 0 ? 100 : -100;
                }
            }
            return {
                ...item,
                percentageChange
            };
        });

        const now = new Date();
        let filtered = withPercentage;

        if (timeRange === '12_months') {
            const cutoff = new Date(now.getFullYear(), now.getMonth() - 11, 1).getTime();
            filtered = withPercentage.filter(d => d.date >= cutoff);
        } else if (timeRange === 'this_year') {
            const cutoff = new Date(now.getFullYear(), 0, 1).getTime();
            filtered = withPercentage.filter(d => d.date >= cutoff);
        }

        return filtered;
    }, [transactions, timeRange]);

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white p-4 border border-slate-200 shadow-xl rounded-xl text-sm z-50">
                    <p className="text-slate-500 mb-2 text-xs font-medium uppercase tracking-wide">
                        {new Date(label).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}
                    </p>
                    <div className="space-y-1">
                        <p className={`text-lg font-bold ${data.change >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {data.change > 0 ? '+' : ''}{formatCurrency(data.change)}
                        </p>
                        <p className="text-xs text-slate-400">Monthly Change</p>
                    </div>
                    {payload[1] && (
                        <div className="mt-3 pt-3 border-t border-slate-100">
                            <p className={`text-sm font-semibold ${data.percentageChange >= 0 ? 'text-indigo-600' : 'text-indigo-400'}`}>
                                {data.percentageChange > 0 ? '+' : ''}{data.percentageChange.toFixed(1)}%
                            </p>
                            <p className="text-xs text-slate-400">vs Previous Month</p>
                        </div>
                    )}
                </div>
            );
        }
        return null;
    };

    return (
        <div className={`flex flex-col h-full ${className}`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
                <div>
                    <h3 className="font-bold text-slate-800">Monthly Performance</h3>
                </div>

                <div className="flex bg-slate-100 p-1 rounded-lg">
                    {(['12_months', 'this_year', 'all_time'] as TimeRange[]).map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${timeRange === range
                                ? 'bg-white text-slate-800 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            {range === '12_months' ? '12 Months' : range === 'this_year' ? 'This Year' : 'All Time'}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="positiveBar" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0.4} />
                            </linearGradient>
                            <linearGradient id="negativeBar" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.4} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeWidth={0.5} />
                        <XAxis
                            dataKey="date"
                            type="number"
                            scale="time"
                            domain={['auto', 'auto']}
                            tickFormatter={(unixTime) => new Date(unixTime).toLocaleDateString(undefined, { month: 'short', year: '2-digit' })}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            dy={10}
                            minTickGap={30}
                            padding={{ left: 30, right: 30 }}
                        />
                        <YAxis
                            yAxisId="left"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 11 }}
                            tickFormatter={(value) => {
                                if (Math.abs(value) >= 1000000000) return `${(value / 1000000000).toFixed(0)}B`;
                                if (Math.abs(value) >= 1000000) return `${(value / 1000000).toFixed(0)}M`;
                                if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(0)}k`;
                                return value;
                            }}
                            width={30}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#818cf8', fontSize: 11 }}
                            tickFormatter={(value) => `${value}%`}
                            width={40}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f1f5f9', opacity: 0.5 }} isAnimationActive={false} />

                        <Bar yAxisId="left" dataKey="change" radius={[4, 4, 0, 0]} maxBarSize={50} isAnimationActive={false}>
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.change >= 0 ? "url(#positiveBar)" : "url(#negativeBar)"}
                                />
                            ))}
                        </Bar>

                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="percentageChange"
                            stroke="#6366f1"
                            strokeWidth={2}
                            dot={{ fill: '#6366f1', r: 3, strokeWidth: 0 }}
                            activeDot={{ r: 5, strokeWidth: 0 }}
                            isAnimationActive={false}
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default WalletMonthlyChangeChart;
