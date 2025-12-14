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
import { ReportChartData } from './IncomeExpenseReportChart';
import Modal from '../../Modal';

interface IncomeExpenseWaterflowChartProps {
    data: ReportChartData[];
}

interface WaterflowChartData extends ReportChartData {
    open: number;
    close: number;
    high: number;
    low: number;
    range: [number, number];
}

const CandleShape = (props: any) => {
    const { x, y, width, height, payload } = props;
    const { open, close, high, low } = payload as WaterflowChartData;

    const rangeVal = high - low;
    if (rangeVal === 0) return null;

    const getPixel = (val: number) => {
        const ratio = (high - val) / rangeVal;
        return y + (height * ratio);
    };

    const yOpen = getPixel(open);
    const yClose = getPixel(close);

    const isPositive = close >= open;
    const color = isPositive ? '#10b981' : '#f43f5e';

    const bodyTop = Math.min(yOpen, yClose);
    const bodyHeight = Math.max(2, Math.abs(yOpen - yClose));

    const cx = x + width / 2;

    return (
        <g>
            <line
                x1={cx}
                y1={y}
                x2={cx}
                y2={y + height}
                stroke={color}
                strokeWidth={2}
                opacity={0.6}
            />
            <rect
                x={x}
                y={bodyTop}
                width={width}
                height={bodyHeight}
                fill={color}
                fillOpacity={0.8}
                rx={2}
                ry={2}
                stroke={color}
                strokeWidth={1}
            />
        </g>
    );
};

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload as WaterflowChartData;
        const isPositive = data.close >= data.open;

        return (
            <div className="bg-white p-4 border border-slate-200 shadow-xl rounded-xl text-sm z-50">
                <p className="font-bold text-slate-800 mb-2">{label}</p>

                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs mb-3 text-slate-500">
                    <div>Open: <span className="font-mono text-slate-700">{formatCurrency(data.open)}</span></div>
                    <div>Close: <span className="font-mono text-slate-700">{formatCurrency(data.close)}</span></div>
                    <div>High: <span className="font-mono text-slate-700">{formatCurrency(data.high)}</span></div>
                    <div>Low: <span className="font-mono text-slate-700">{formatCurrency(data.low)}</span></div>
                </div>

                <div className="space-y-1 border-t border-slate-100 pt-2">
                    <div className="flex items-center justify-between gap-4">
                        <span className="text-slate-500">Income:</span>
                        <span className="font-medium text-emerald-600">
                            +{formatCurrency(data.income)}
                        </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                        <span className="text-slate-500">Expense:</span>
                        <span className="font-medium text-rose-600">
                            -{formatCurrency(data.expense)}
                        </span>
                    </div>
                    <div className="border-t border-slate-100 mt-1 pt-1 flex items-center justify-between gap-4">
                        <span className="text-slate-500 font-medium">Net Change:</span>
                        <span className={`font-bold ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {isPositive ? '+' : ''}{formatCurrency(data.net)}
                        </span>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

export const IncomeExpenseWaterflowChart: React.FC<IncomeExpenseWaterflowChartProps> = ({ data }) => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    if (data.length === 0) {
        return null;
    }

    let currentBalance = 0;
    const chartData = data.map(d => {
        const open = currentBalance;
        const close = open + d.income - d.expense;

        const high = open + d.income;
        const low = open - d.expense;

        currentBalance = close;

        return {
            ...d,
            open,
            close,
            high,
            low,
            range: [low, high] as [number, number]
        };
    });

    const ChartVisuals = ({ height = 400 }: { height?: number | string }) => (
        <ResponsiveContainer width="100%" height={height}>
            <BarChart
                data={chartData}
                margin={{ top: 20, right: 10, left: 10, bottom: 20 }}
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
                    hide={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    tickFormatter={(value) => {
                        const absValue = Math.abs(value);
                        const prefix = value < 0 ? '-' : '';
                        if (absValue >= 1000000) return `${prefix}${(absValue / 1000000).toFixed(1)}M`;
                        if (absValue >= 1000) return `${prefix}${(absValue / 1000).toFixed(0)}k`;
                        return `${value}`;
                    }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} isAnimationActive={false} />
                <Bar
                    dataKey="range"
                    shape={<CandleShape />}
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
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">Cashflow Trajectory</h3>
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
                title="Cashflow Trajectory Analysis"
                maxWidth="max-w-7xl"
            >
                <div className="h-[70vh] w-full">
                    <ChartVisuals height={'100%'} />
                </div>
            </Modal>
        </>
    );
};
