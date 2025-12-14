import React from 'react';
import {
    ComposedChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { Maximize2 } from 'lucide-react';
import { formatCurrency } from '../../../utils/currency';
import { ReportChartData } from './IncomeExpenseReportChart';
import Modal from '../../Modal';

interface IncomeExpenseDifferenceChartProps {
    data: ReportChartData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-4 border border-slate-200 shadow-xl rounded-xl text-sm z-50">
                <p className="font-bold text-slate-800 mb-2">{label}</p>
                {payload.map((entry: any, index: number) => {
                    if (entry.dataKey === 'net') {
                        return (
                            <div key={index} className="flex items-center gap-2 mb-1">
                                <div
                                    className="w-2 h-2 rounded-full"
                                    style={{ backgroundColor: entry.payload.net >= 0 ? '#10b981' : '#f43f5e' }}
                                />
                                <span className="text-slate-500">Net:</span>
                                <span className={`font-medium ml-auto ${entry.payload.net >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                    {formatCurrency(entry.value)}
                                </span>
                            </div>
                        );
                    }
                    return null;
                })}
            </div>
        );
    }
    return null;
};

export const IncomeExpenseDifferenceChart: React.FC<IncomeExpenseDifferenceChartProps> = ({ data }) => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    if (data.length === 0) {
        return (
            <div className="h-[400px] flex items-center justify-center text-slate-400 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
                No data available
            </div>
        );
    }

    const ChartVisuals = ({ height = "100%" }: { height?: number | string }) => (
        <div style={{ height }}>
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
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
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#64748b', fontSize: 12 }}
                        tickFormatter={(value) => {
                            if (Math.abs(value) >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                            if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(0)}k`;
                            return `${value}`;
                        }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} isAnimationActive={false} />
                    <Bar name="Net Income" dataKey="net" barSize={20} radius={[4, 4, 0, 0]} isAnimationActive={false}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.net >= 0 ? '#10b981' : '#f43f5e'} />
                        ))}
                    </Bar>
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );

    return (
        <>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-800">Net Income</h3>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="p-2 bg-slate-100 rounded-lg transition-all text-slate-600 hover:text-brand-600 hover:bg-brand-100 cursor-pointer"
                    >
                        <Maximize2 className="w-4 h-4" />
                    </button>
                </div>

                <div className="h-[400px]">
                    <ChartVisuals />
                </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Net Income Analysis"
                maxWidth="max-w-7xl"
            >
                <div className="h-[70vh] w-full">
                    <ChartVisuals height={'100%'} />
                </div>
            </Modal>
        </>
    );
};
