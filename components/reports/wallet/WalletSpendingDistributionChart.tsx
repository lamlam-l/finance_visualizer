import React, { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { Lightbulb } from 'lucide-react';
import { Transaction } from '../../../types';
import { formatCurrency } from '../../../utils/currency';

interface WalletSpendingDistributionChartProps {
    transactions: Transaction[];
}

const COLORS = [
    '#6366f1', // Indigo 500
    '#ec4899', // Pink 500
    '#8b5cf6', // Violet 500
    '#14b8a6', // Teal 500
    '#f59e0b', // Amber 500
    '#ef4444', // Red 500
    '#3b82f6', // Blue 500
    '#10b981', // Emerald 500
    '#64748b', // Slate 500
    '#f43f5e', // Rose 500
];

const WalletSpendingDistributionChart: React.FC<WalletSpendingDistributionChartProps> = ({ transactions }) => {
    const data = useMemo(() => {
        const spendingMap = new Map<string, number>();
        let totalSpending = 0;

        transactions.forEach(t => {
            if (t.amount < 0 && !t.excludeFromReport) {
                const amount = Math.abs(t.amount);
                spendingMap.set(t.category, (spendingMap.get(t.category) || 0) + amount);
                totalSpending += amount;
            }
        });

        let sortedCategories = Array.from(spendingMap.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([name, value]) => ({
                name,
                value,
                percentage: totalSpending > 0 ? (value / totalSpending) * 100 : 0
            }));

        if (sortedCategories.length > 6) {
            const topCategories = sortedCategories.slice(0, 6);
            const otherCategories = sortedCategories.slice(6);

            const otherValue = otherCategories.reduce((sum, item) => sum + item.value, 0);
            const otherPercentage = totalSpending > 0 ? (otherValue / totalSpending) * 100 : 0;

            topCategories.push({
                name: 'Other',
                value: otherValue,
                percentage: otherPercentage
            });

            sortedCategories = topCategories;
        }

        const chartData = sortedCategories.map((item, index) => ({
            ...item,
            color: item.name === 'Other' ? '#94a3b8' : COLORS[index % COLORS.length]
        }));

        return { chartData, totalSpending };
    }, [transactions]);

    const { chartData, totalSpending } = data;
    const largestCategory = chartData[0];

    if (chartData.length === 0) {
        return (
            <div className="flex items-center justify-center h-[300px] text-slate-400">
                No spending data available
            </div>
        );
    }

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white p-3 border border-slate-200 shadow-xl rounded-lg text-sm z-50 relative" style={{ zIndex: 100 }}>
                    <p className="font-semibold text-slate-800 mb-1">{data.name}</p>
                    <p className="font-bold text-indigo-600">{formatCurrency(data.value)}</p>
                    <p className="text-xs text-slate-500">{data.percentage.toFixed(1)}%</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Spending Distribution</h3>
                </div>
                {largestCategory && (
                    <div className="flex items-start sm:items-center gap-2 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium border border-indigo-100 max-w-[300px]">
                        <Lightbulb className="w-4 h-4 flex-shrink-0 text-indigo-500" />
                        <span>
                            Most spent on <span className="font-bold">{largestCategory.name}</span> ({largestCategory.percentage.toFixed(0)}%)
                        </span>
                    </div>
                )}
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8 flex-1">
                <div className="w-full md:w-1/2 h-[260px] relative">
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                        <div className="text-center">
                            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total</p>
                            <p className="text-lg font-bold text-slate-800">{formatCurrency(totalSpending)}</p>
                        </div>
                    </div>

                    <div className="relative w-full h-full z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80} // Increased from 60
                                    outerRadius={110} // Increased from 80
                                    paddingAngle={2}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="w-full md:w-1/2 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                    <div className="space-y-3">
                        {chartData.map((item, index) => (
                            <div key={index} className="flex items-center justify-between group p-2 hover:bg-slate-50 rounded-lg transition-colors">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-3 h-3 rounded-full flex-shrink-0"
                                        style={{ backgroundColor: item.color }}
                                    />
                                    <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors truncate max-w-[120px]" title={item.name}>
                                        {item.name}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-bold text-slate-700">
                                        {formatCurrency(item.value)}
                                    </div>
                                    <div className="text-xs text-slate-400 font-medium">
                                        {item.percentage.toFixed(1)}%
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WalletSpendingDistributionChart;
