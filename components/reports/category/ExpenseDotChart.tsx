import React from 'react';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, TooltipProps, Cell } from 'recharts';
import { CategoryData } from '../../../types';
import { formatCurrency } from '../../../utils/currency';

interface ExpenseDotChartProps {
    data: CategoryData[];
    colors: string[];
}

const CustomTooltip = ({ active, payload }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload as CategoryData;
        return (
            <div className="bg-white p-3 border border-slate-100 shadow-lg rounded-lg">
                <p className="font-bold text-slate-800 mb-1">{data.name}</p>
                <div className="text-sm text-slate-600 space-y-1">
                    <p>Total: <span className="font-medium text-rose-600">{formatCurrency(data.value)}</span></p>
                    <p>Transactions: <span className="font-medium text-slate-800">{data.count}</span></p>
                    <p>Avg: <span className="font-medium text-slate-500">{formatCurrency(data.value / data.count)}</span></p>
                </div>
            </div>
        );
    }
    return null;
};

const ExpenseDotChart: React.FC<ExpenseDotChartProps> = ({ data, colors }) => {
    if (data.length === 0) {
        return (
            <div className="h-[300px] flex items-center justify-center text-slate-400 italic">
                No expense data available
            </div>
        );
    }

    return (
        <div className="w-full bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-800">Expense Analysis</h3>
            </div>
            <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart
                        margin={{
                            top: 20,
                            right: 20,
                            bottom: 20,
                            left: 20,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                            type="number"
                            dataKey="count"
                            name="Transactions"
                            unit=""
                            label={{ value: 'Number of Transactions', position: 'insideBottom', offset: -10 }}
                        />
                        <YAxis
                            type="number"
                            dataKey="value"
                            name="Total Value"
                            unit=""
                            tickFormatter={(val) => formatCurrency(val)}
                            width={80}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                        <Scatter name="Expenses" data={data} fill="#8884d8">
                            {data.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                            ))}
                        </Scatter>
                    </ScatterChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default React.memo(ExpenseDotChart);
