import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { formatCurrency } from '../../../utils/currency';
import { formatCompact } from '../../../utils/formatters';

interface DonutChartProps {
    data: any[];
    colors: string[];
    title: string;
    total: number;
    colorClass: string;
    size?: number;
}

const ChartLabel = ({ value, label, color }: { value: number, label: string, color: string }) => (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{label}</span>
        <span className={`text-2xl font-bold ${color}`}>{formatCompact(value)}</span>
    </div>
);

const DonutChart: React.FC<DonutChartProps> = ({ data, colors, title, total, colorClass, size = 280 }) => (
    <div className="flex flex-col items-center relative" style={{ width: '100%', height: size }}>
        <ChartLabel value={total} label={title} color={colorClass} />
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={size * 0.25}
                    outerRadius={size * 0.4}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                    isAnimationActive={false}
                >
                    {data.map((_: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                </Pie>
                <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    wrapperStyle={{ zIndex: 100 }}
                    isAnimationActive={false}
                />
            </PieChart>
        </ResponsiveContainer>
    </div>
);

export default React.memo(DonutChart);
