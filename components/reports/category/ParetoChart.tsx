import React, { useMemo } from 'react';
import {
    ComposedChart,
    Bar,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { CategoryData } from '../../../types';
import { formatCurrency } from '../../../utils/currency';

interface ParetoChartProps {
    data: CategoryData[];
    colors: string[];
}

const ParetoChart: React.FC<ParetoChartProps> = ({ data, colors }) => {
    const chartData = useMemo(() => {
        // Sort data by value descending (Pareto principle)
        const sortedData = [...data].sort((a, b) => b.value - a.value);

        const totalValue = sortedData.reduce((sum, item) => sum + item.value, 0);
        let accumulatedValue = 0;

        return sortedData.map(item => {
            accumulatedValue += item.value;
            return {
                ...item,
                cumulativePercentage: totalValue > 0 ? (accumulatedValue / totalValue) * 100 : 0
            };
        });
    }, [data]);

    if (data.length === 0) return null;

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div>
                <h3 className="text-lg font-bold text-slate-800">Expense Pareto Chart</h3>
            </div>

            <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                        data={chartData}
                        margin={{
                            top: 20,
                            right: 20,
                            bottom: 20,
                            left: 20,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            interval={0}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                        />
                        <YAxis
                            yAxisId="left"
                            orientation="left"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            tickFormatter={(value) => `$${value}`}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            axisLine={false}
                            tickLine={false}
                            unit="%"
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            domain={[0, 100]}
                        />
                        <Tooltip
                            formatter={(value: number, name: string) => {
                                if (name === 'Cumulative %') return [`${value.toFixed(1)}%`, name];
                                return [formatCurrency(value), name];
                            }}
                            contentStyle={{
                                backgroundColor: '#fff',
                                borderRadius: '8px',
                                border: '1px solid #e2e8f0',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                            }}
                            itemStyle={{
                                color: '#1e293b',
                                fontSize: '14px',
                                fontWeight: 500,
                            }}
                            cursor={{ fill: '#f1f5f9' }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                        <Bar
                            yAxisId="left"
                            dataKey="value"
                            name="Amount"
                            barSize={32}
                            radius={[4, 4, 0, 0]}
                        >
                            {chartData.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                            ))}
                        </Bar>
                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="cumulativePercentage"
                            name="Cumulative %"
                            stroke="#f59e0b"
                            strokeWidth={3}
                            dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4, stroke: '#fff' }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default React.memo(ParetoChart);
