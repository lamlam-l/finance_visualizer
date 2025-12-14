import React, { useMemo } from 'react';
import { ResponsiveContainer, Sankey, Tooltip, Rectangle, Layer } from 'recharts';
import { CategoryData } from '../../../types';
import { formatCurrency } from '../../../utils/currency';

interface SankeyChartProps {
    data: {
        income: CategoryData[];
        expense: CategoryData[];
        totalIncome: number;
        totalExpense: number;
    };
    incomeColors: string[];
    expenseColors: string[];
}

const SankeyNode = ({ x, y, width, height, index, payload, containerWidth }: any) => {
    const isLeft = x < containerWidth / 2;
    // Determine text position
    // If it's a left node, text on left. Middle node, text above or hidden. Right node, text on right.
    // Simplifying: Text always outside the bar.

    // Check if node is too small
    if (height < 5) return <Layer key={`node-${index}`}><Rectangle x={x} y={y} width={width} height={height} fill={payload.color} fillOpacity={1} /></Layer>;

    return (
        <Layer key={`node-${index}`}>
            <Rectangle x={x} y={y} width={width} height={height} fill={payload.color} fillOpacity={1} />
            <text
                x={isLeft ? x - 6 : x + width + 6}
                y={y + height / 2}
                textAnchor={isLeft ? 'end' : 'start'}
                alignmentBaseline="middle"
                fontSize={12}
                fill="#1e293b" // slate-800
                fontWeight={500}
            >
                {payload.name}
            </text>
            <text
                x={isLeft ? x - 6 : x + width + 6}
                y={y + height / 2 + 14}
                textAnchor={isLeft ? 'end' : 'start'}
                alignmentBaseline="middle"
                fontSize={10}
                fill="#64748b" // slate-500
            >
                {formatCurrency(payload.value)}
            </text>
        </Layer>
    );
};

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const { source, target, value } = payload[0].payload;
        // Allows for both node hover and link hover if handled, but usually Sankey tooltip is for Links
        // Recharts Sankey Tooltip payload structure is distinct.
        // If hovering a link: source: Node, target: Node, value: number.

        if (source && target) {
            return (
                <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-lg text-sm">
                    <div className="text-slate-500 mb-1">
                        {source.name} <span className="mx-1">→</span> {target.name}
                    </div>
                    <div className="font-bold text-slate-800">
                        {formatCurrency(value)}
                    </div>
                </div>
            );
        }
    }
    return null;
};

const SankeyChart: React.FC<SankeyChartProps> = ({ data, incomeColors, expenseColors }) => {
    const chartData = useMemo(() => {
        if (!data.income.length && !data.expense.length) return { nodes: [], links: [] };

        const nodes: { name: string; color?: string; value?: number }[] = [];
        const links: { source: number; target: number; value: number }[] = [];

        // --- Nodes Construction ---

        // 1. Income Nodes
        data.income.forEach((cat, idx) => {
            nodes.push({ name: cat.name, color: incomeColors[idx % incomeColors.length], value: cat.value });
        });
        // 2. Calculate Totals & Deficit/NetIncome
        const netIncome = data.totalIncome - data.totalExpense;
        const isDeficit = netIncome < 0;

        // 3. Deficit Node (if needed) - Input Only
        let deficitNodeIndex = -1;
        if (isDeficit) {
            nodes.push({ name: "Deficit", color: "#ef4444", value: Math.abs(netIncome) });
            deficitNodeIndex = nodes.length - 1;
        }

        // 4. Budget Node (Central)
        const budgetTotal = Math.max(data.totalIncome, data.totalExpense);
        // Logic: 
        // If Surplus: Input = Total Income. Output = Expense + Net Income. All matches Total Income.
        // If Deficit: Input = Income + Deficit = Expense. Output = Expense. All matches Total Expense.

        nodes.push({ name: "Total Budget", color: "#64748b", value: budgetTotal });
        const budgetNodeIndex = nodes.length - 1;

        // 5. Net Income Node (if needed) - Output Only
        let netIncomeNodeIndex = -1;
        if (!isDeficit && netIncome > 0) {
            nodes.push({ name: "Net Income", color: "#10b981", value: netIncome });
            netIncomeNodeIndex = nodes.length - 1;
        }

        // 6. Expense Nodes
        const expenseStartIndex = nodes.length;
        data.expense.forEach((cat, idx) => {
            nodes.push({ name: cat.name, color: expenseColors[idx % expenseColors.length], value: cat.value });
        });

        // --- Links Construction ---

        // Income -> Budget
        data.income.forEach((cat, idx) => {
            if (cat.value > 0.01) { // Avoid tiny links
                links.push({
                    source: idx,
                    target: budgetNodeIndex,
                    value: cat.value
                });
            }
        });

        // Deficit -> Budget
        if (isDeficit && Math.abs(netIncome) > 0.01) {
            links.push({
                source: deficitNodeIndex,
                target: budgetNodeIndex,
                value: Math.abs(netIncome)
            });
        }

        // Budget -> Expenses
        data.expense.forEach((cat, idx) => {
            if (cat.value > 0.01) {
                links.push({
                    source: budgetNodeIndex,
                    target: expenseStartIndex + idx,
                    value: cat.value
                });
            }
        });

        // Budget -> Net Income
        if (!isDeficit && netIncome > 0.01) {
            links.push({
                source: budgetNodeIndex,
                target: netIncomeNodeIndex,
                value: netIncome
            });
        }

        return { nodes, links };
    }, [data, incomeColors, expenseColors]);

    if (chartData.nodes.length === 0) {
        return (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center min-h-[300px] text-slate-400">
                No data available for flow chart
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div>
                <h3 className="text-lg font-bold text-slate-800">Income & Expense Flow</h3>
            </div>

            <div className="h-[500px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <Sankey
                        data={chartData}
                        node={
                            <SankeyNode containerWidth={0} /> // containerWidth will be injected by ResponsiveContainer/Sankey clone? No, Sankey passes containerWidth usually or we might not get it in custom node easily.
                            // Actually Recharts Sankey passes `containerWidth` to the node content if it's a function or element.
                        }
                        nodePadding={50}
                        margin={{
                            top: 20,
                            right: 160,
                            bottom: 20,
                            left: 160,
                        }}
                        link={{ stroke: '#e2e8f0' }}
                    >
                        <Tooltip content={<CustomTooltip />} />
                    </Sankey>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default React.memo(SankeyChart);
