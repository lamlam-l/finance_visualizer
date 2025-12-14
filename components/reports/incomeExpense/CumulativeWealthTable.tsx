import React, { useMemo } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { Maximize2, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../../utils/currency';
import { ReportChartData } from './IncomeExpenseReportChart';
import Modal from '../../Modal';

interface CumulativeWealthTableProps {
    data: ReportChartData[];
}

interface WealthDataPoint {
    label: string;
    value: number;
    date: number;
    change: number;
    changePercent: number;
}

export const CumulativeWealthTable: React.FC<CumulativeWealthTableProps> = ({ data }) => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const wealthData = useMemo(() => {
        if (data.length === 0) return [];

        let cumulativeWealth = 0;
        const result: WealthDataPoint[] = [];

        data.forEach((item, index) => {
            const previousWealth = cumulativeWealth;
            cumulativeWealth += item.net;

            const change = item.net;
            const changePercent = previousWealth !== 0
                ? (change / Math.abs(previousWealth)) * 100
                : 0;

            result.push({
                label: item.label,
                value: cumulativeWealth,
                date: Date.now() + index,
                change,
                changePercent
            });
        });

        return result;
    }, [data]);

    if (wealthData.length === 0) {
        return null;
    }

    const startValue = wealthData[0]?.value || 0;
    const endValue = wealthData[wealthData.length - 1]?.value || 0;
    const totalChange = endValue - startValue;
    const totalChangePercent = startValue !== 0 ? (totalChange / Math.abs(startValue)) * 100 : 0;
    const isPositive = totalChange >= 0;

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            const dataPoint = payload[0].payload as WealthDataPoint;
            return (
                <div className="bg-white p-4 border border-slate-200 shadow-xl rounded-xl text-sm z-50">
                    <p className="text-slate-500 mb-1 text-xs font-medium uppercase tracking-wide">
                        {label}
                    </p>
                    <p className="text-lg font-bold text-brand-700">
                        {formatCurrency(dataPoint.value)}
                    </p>
                    <div className="mt-2 pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-xs text-slate-500">Period Change:</span>
                            <span className={`text-xs font-semibold ${dataPoint.change >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {dataPoint.change >= 0 ? '+' : ''}{formatCurrency(dataPoint.change)}
                            </span>
                        </div>
                        {dataPoint.changePercent !== 0 && (
                            <div className="flex items-center justify-between gap-3 mt-1">
                                <span className="text-xs text-slate-500">Change %:</span>
                                <span className={`text-xs font-semibold ${dataPoint.changePercent >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                    {dataPoint.changePercent >= 0 ? '+' : ''}{dataPoint.changePercent.toFixed(2)}%
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            );
        }
        return null;
    };

    const ChartVisuals = ({ height = 300 }: { height?: number | string }) => (
        <ResponsiveContainer width="100%" height={height}>
            <AreaChart
                data={wealthData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
                <defs>
                    <linearGradient id="colorWealth" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                    strokeWidth={0.5}
                />
                <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    dy={10}
                />
                <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 11 }}
                    tickFormatter={(value) => {
                        if (Math.abs(value) >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
                        if (Math.abs(value) >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                        if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(0)}k`;
                        return value;
                    }}
                    width={45}
                    domain={['auto', 'auto']}
                />
                <Tooltip content={<CustomTooltip />} isAnimationActive={false} />
                <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#4f46e5"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorWealth)"
                    isAnimationActive={false}
                />
            </AreaChart>
        </ResponsiveContainer>
    );

    return (
        <>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="mb-6 flex items-center justify-between">
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-slate-800">Cumulative Wealth</h3>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="p-2 bg-slate-100 rounded-lg transition-all text-slate-600 hover:text-brand-600 hover:bg-brand-100 cursor-pointer self-start ml-4"
                    >
                        <Maximize2 className="w-4 h-4" />
                    </button>
                </div>

                <ChartVisuals />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Cumulative Wealth Analysis"
                maxWidth="max-w-7xl"
            >
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-xl border border-slate-200">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Starting Wealth</p>
                            <p className="text-xl font-bold text-slate-800">{formatCurrency(startValue)}</p>
                        </div>
                        <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-xl border border-slate-200">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Current Wealth</p>
                            <p className="text-xl font-bold text-brand-700">{formatCurrency(endValue)}</p>
                        </div>
                        <div className={`bg-gradient-to-br ${isPositive ? 'from-emerald-50 to-emerald-100 border-emerald-200' : 'from-rose-50 to-rose-100 border-rose-200'} p-4 rounded-xl border`}>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Total Change</p>
                            <div className="flex items-center gap-2">
                                {isPositive ? (
                                    <TrendingUp className="w-5 h-5 text-emerald-600" />
                                ) : (
                                    <TrendingDown className="w-5 h-5 text-rose-600" />
                                )}
                                <div>
                                    <p className={`text-xl font-bold ${isPositive ? 'text-emerald-700' : 'text-rose-700'}`}>
                                        {isPositive ? '+' : ''}{formatCurrency(totalChange)}
                                    </p>
                                    <p className={`text-xs font-semibold ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                                        {isPositive ? '+' : ''}{totalChangePercent.toFixed(2)}%
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-[60vh] w-full">
                        <ChartVisuals height={'100%'} />
                    </div>
                </div>
            </Modal>
        </>
    );
};
