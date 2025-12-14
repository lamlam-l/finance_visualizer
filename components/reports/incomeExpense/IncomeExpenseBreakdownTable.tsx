import React, { useMemo } from 'react';
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Maximize2 } from 'lucide-react';
import { formatCurrency } from '../../../utils/currency';
import { ReportChartData } from './IncomeExpenseReportChart';
import Modal from '../../Modal';

interface IncomeExpenseBreakdownTableProps {
    data: ReportChartData[];
}

export const IncomeExpenseBreakdownTable: React.FC<IncomeExpenseBreakdownTableProps> = ({ data }) => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const tableData = useMemo(() => {
        return data.map(item => ({
            period: item.label,
            income: item.income,
            spending: item.expense,
            difference: item.net,
            savingsRate: item.income > 0 ? (item.net / item.income) * 100 : 0
        }));
    }, [data]);

    const totals = useMemo(() => {
        return tableData.reduce((acc, item) => ({
            income: acc.income + item.income,
            spending: acc.spending + item.spending,
            difference: acc.difference + item.difference
        }), { income: 0, spending: 0, difference: 0 });
    }, [tableData]);

    if (tableData.length === 0) {
        return null;
    }

    const TableContent = () => {
        const displayData = tableData;

        return (
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b-2 border-slate-200">
                            <th className="text-left py-4 px-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                                Period
                            </th>
                            <th className="text-right py-4 px-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                                Income
                            </th>
                            <th className="text-right py-4 px-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                                Spending
                            </th>
                            <th className="text-right py-4 px-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                                Difference
                            </th>
                            <th className="text-right py-4 px-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                                Savings Rate
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayData.map((row, index) => {
                            const isPositive = row.difference >= 0;
                            const isLastRow = index === displayData.length - 1;

                            return (
                                <tr
                                    key={row.period}
                                    className={`border-b border-slate-100 transition-all hover:bg-slate-50 ${isLastRow ? '' : ''
                                        }`}
                                >
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1 h-8 rounded-full bg-gradient-to-b from-brand-400 to-brand-600"></div>
                                            <span className="font-semibold text-slate-800">{row.period}</span>
                                        </div>
                                    </td>
                                    <td className="text-right py-4 px-4">
                                        <div className="inline-flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-lg">
                                            <ArrowDownRight className="w-4 h-4 text-emerald-600" />
                                            <span className="font-semibold text-emerald-700">
                                                {formatCurrency(row.income)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="text-right py-4 px-4">
                                        <div className="inline-flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-lg">
                                            <ArrowUpRight className="w-4 h-4 text-rose-600" />
                                            <span className="font-semibold text-rose-700">
                                                {formatCurrency(row.spending)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="text-right py-4 px-4">
                                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${isPositive
                                            ? 'bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200'
                                            : 'bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200'
                                            }`}>
                                            {isPositive ? (
                                                <TrendingUp className="w-4 h-4 text-emerald-600" />
                                            ) : (
                                                <TrendingDown className="w-4 h-4 text-rose-600" />
                                            )}
                                            <span className={`font-bold ${isPositive ? 'text-emerald-700' : 'text-rose-700'
                                                }`}>
                                                {isPositive ? '+' : ''}{formatCurrency(row.difference)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="text-right py-4 px-4">
                                        <div className="inline-flex items-center gap-1">
                                            <div className="relative w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                                                <div
                                                    className={`absolute top-0 left-0 h-full rounded-full transition-all ${row.savingsRate >= 0 ? 'bg-emerald-500' : 'bg-rose-500'
                                                        }`}
                                                    style={{ width: `${Math.min(Math.abs(row.savingsRate), 100)}%` }}
                                                ></div>
                                            </div>
                                            <span className={`text-sm font-semibold ml-2 ${row.savingsRate >= 0 ? 'text-emerald-600' : 'text-rose-600'
                                                }`}>
                                                {row.savingsRate.toFixed(1)}%
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}

                        {/* Totals Row */}
                        <tr className="bg-gradient-to-r from-slate-50 to-slate-100 border-t-2 border-slate-300">
                            <td className="py-4 px-4">
                                <span className="font-bold text-slate-800 text-sm uppercase tracking-wide">Total</span>
                            </td>
                            <td className="text-right py-4 px-4">
                                <span className="font-bold text-emerald-700 text-base">
                                    {formatCurrency(totals.income)}
                                </span>
                            </td>
                            <td className="text-right py-4 px-4">
                                <span className="font-bold text-rose-700 text-base">
                                    {formatCurrency(totals.spending)}
                                </span>
                            </td>
                            <td className="text-right py-4 px-4">
                                <span className={`font-bold text-base ${totals.difference >= 0 ? 'text-emerald-700' : 'text-rose-700'
                                    }`}>
                                    {totals.difference >= 0 ? '+' : ''}{formatCurrency(totals.difference)}
                                </span>
                            </td>
                            <td className="text-right py-4 px-4">
                                <span className={`font-bold text-base ${totals.difference >= 0 ? 'text-emerald-600' : 'text-rose-600'
                                    }`}>
                                    {totals.income > 0 ? ((totals.difference / totals.income) * 100).toFixed(1) : '0.0'}%
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">Cashflow Breakdown</h3>
                            <p className="text-sm text-slate-500 mt-1">Detailed income and expense analysis</p>
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="p-2 bg-white rounded-lg transition-all text-slate-600 hover:text-brand-600 hover:bg-brand-50 border border-slate-200 hover:border-brand-300 cursor-pointer shadow-sm"
                        >
                            <Maximize2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
                <TableContent />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Complete Cashflow Breakdown"
                maxWidth="max-w-7xl"
            >
                <div className="space-y-6">
                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-5 rounded-xl border border-emerald-200">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-emerald-200 rounded-lg">
                                    <ArrowDownRight className="w-5 h-5 text-emerald-700" />
                                </div>
                                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide">Total Income</p>
                            </div>
                            <p className="text-2xl font-bold text-emerald-800">{formatCurrency(totals.income)}</p>
                        </div>

                        <div className="bg-gradient-to-br from-rose-50 to-rose-100 p-5 rounded-xl border border-rose-200">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-rose-200 rounded-lg">
                                    <ArrowUpRight className="w-5 h-5 text-rose-700" />
                                </div>
                                <p className="text-xs font-bold text-rose-700 uppercase tracking-wide">Total Spending</p>
                            </div>
                            <p className="text-2xl font-bold text-rose-800">{formatCurrency(totals.spending)}</p>
                        </div>

                        <div className={`bg-gradient-to-br p-5 rounded-xl border ${totals.difference >= 0
                            ? 'from-emerald-50 to-emerald-100 border-emerald-200'
                            : 'from-rose-50 to-rose-100 border-rose-200'
                            }`}>
                            <div className="flex items-center gap-3 mb-2">
                                <div className={`p-2 rounded-lg ${totals.difference >= 0 ? 'bg-emerald-200' : 'bg-rose-200'
                                    }`}>
                                    {totals.difference >= 0 ? (
                                        <TrendingUp className="w-5 h-5 text-emerald-700" />
                                    ) : (
                                        <TrendingDown className="w-5 h-5 text-rose-700" />
                                    )}
                                </div>
                                <p className={`text-xs font-bold uppercase tracking-wide ${totals.difference >= 0 ? 'text-emerald-700' : 'text-rose-700'
                                    }`}>
                                    Net Difference
                                </p>
                            </div>
                            <p className={`text-2xl font-bold ${totals.difference >= 0 ? 'text-emerald-800' : 'text-rose-800'
                                }`}>
                                {totals.difference >= 0 ? '+' : ''}{formatCurrency(totals.difference)}
                            </p>
                            <p className={`text-sm font-semibold mt-1 ${totals.difference >= 0 ? 'text-emerald-600' : 'text-rose-600'
                                }`}>
                                {totals.income > 0 ? ((totals.difference / totals.income) * 100).toFixed(1) : '0.0'}% savings rate
                            </p>
                        </div>
                    </div>

                    {/* Full Table */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <TableContent />
                    </div>
                </div>
            </Modal>
        </>
    );
};
