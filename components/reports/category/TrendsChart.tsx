import React from 'react';
import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar } from 'recharts';
import { formatCurrency } from '../../../utils/currency';
import { formatCompact } from '../../../utils/formatters';

interface TrendsChartProps {
    data: any[];
    categories: string[];
    colors: string[];
}

const TrendsChart: React.FC<TrendsChartProps> = ({ data, categories, colors }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-800">Spending Trends</h3>
            </div>

            <div>
                {data.length > 0 ? (
                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={data}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12 }}
                                    tickFormatter={(val) => `$${formatCompact(val)}`}
                                />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value: number) => formatCurrency(value)}
                                    isAnimationActive={false}
                                />
                                <Legend iconType="circle" />

                                {categories.map((cat, index) => (
                                    <Bar
                                        key={cat}
                                        dataKey={cat}
                                        stackId="a"
                                        fill={colors[index % colors.length]}
                                        radius={[0, 0, 0, 0]}
                                        isAnimationActive={false}
                                    />
                                ))}
                                <Bar
                                    dataKey="Other"
                                    stackId="a"
                                    fill="#cbd5e1"
                                    radius={[4, 4, 0, 0]}
                                    isAnimationActive={false}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <div className="h-[400px] flex items-center justify-center text-slate-400">
                        No trend data available for this period
                    </div>
                )}
            </div>
        </div>
    );
};

export default React.memo(TrendsChart);
