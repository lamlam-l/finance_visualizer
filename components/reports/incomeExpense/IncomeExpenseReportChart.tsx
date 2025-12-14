import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { Maximize2 } from 'lucide-react';
import { formatCurrency } from '../../../utils/currency';
import Modal from '../../Modal';

export interface ReportChartData {
    label: string;
    income: number;
    expense: number;
    net: number;
    dateKey: string;
}

interface IncomeExpenseReportChartProps {
    data: ReportChartData[];
}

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

export const IncomeExpenseReportChart: React.FC<IncomeExpenseReportChartProps> = ({ data }) => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    if (data.length === 0) {
        return (
            <div className="h-[400px] flex items-center justify-center text-slate-400 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
                No data available for the selected period
            </div>
        );
    }

    const ChartVisuals = ({ height = "100%" }: { height?: number | string }) => (
        <ResponsiveContainer width="100%" height={height} minHeight={typeof height === 'number' ? height : 400}>
            <BarChart
                data={data}
                margin={{ top: 20, right: 10, left: 0, bottom: 20 }}
            >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    dy={10}
                    interval="preserveStartEnd"
                />
                <YAxis
                    hide={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    tickFormatter={(value) => {
                        if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                        if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
                        return `${value}`;
                    }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} isAnimationActive={false} />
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
    );

    return (
        <>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-800">Income vs Expense</h3>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="p-2 bg-slate-100 rounded-lg transition-all text-slate-600 hover:text-brand-600 hover:bg-brand-100 cursor-pointer"
                    >
                        <Maximize2 className="w-4 h-4" />
                    </button>
                </div>

                <ChartVisuals />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Income vs Expense Analysis"
                maxWidth="max-w-7xl"
            >
                <div className="h-[70vh] w-full">
                    <ChartVisuals height={'100%'} />
                </div>
            </Modal>
        </>
    );
};
