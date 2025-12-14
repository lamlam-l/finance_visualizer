import React, { useMemo } from 'react';
import { formatCurrency } from '../../../utils/currency';
import { TrendingUp, TrendingDown, Wallet, Activity, ArrowRight, DollarSign } from 'lucide-react';

interface ReportChartData {
    label: string;
    income: number;
    expense: number;
    net: number;
    dateKey: string;
}

interface IncomeExpenseHeaderProps {
    data: ReportChartData[];
}

export const IncomeExpenseHeader: React.FC<IncomeExpenseHeaderProps> = ({ data }) => {
    const totals = useMemo(() => {
        const result = data.reduce(
            (acc, curr) => ({
                income: acc.income + curr.income,
                expense: acc.expense + curr.expense,
                net: acc.net + curr.net,
            }),
            { income: 0, expense: 0, net: 0 }
        );
        return result;
    }, [data]);

    const totalVolume = totals.income + totals.expense;
    const incomePercent = totalVolume > 0 ? (totals.income / totalVolume) * 100 : 50;
    const expensePercent = totalVolume > 0 ? (totals.expense / totalVolume) * 100 : 50;

    const savingsRate = totals.income > 0
        ? ((totals.income - totals.expense) / totals.income) * 100
        : 0;

    const isPositive = totals.net >= 0;

    const avgIncome = data.length > 0 ? totals.income / data.length : 0;
    const avgExpense = data.length > 0 ? totals.expense / data.length : 0;

    return (
        <div className="w-full mb-8 relative font-sans bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="relative h-48 w-full flex">

                <div
                    className="h-full flex flex-col justify-center px-8 relative overflow-hidden transition-all duration-700 ease-in-out"
                    style={{
                        width: `${incomePercent}%`,
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                    }}
                >
                    <div className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                            backgroundSize: '24px 24px'
                        }}>
                    </div>

                    <div className="absolute top-4 right-10 w-20 h-20 bg-white opacity-5 rounded-full blur-xl"></div>
                    <div className="absolute bottom-4 left-10 w-32 h-32 bg-emerald-300 opacity-10 rounded-full blur-2xl"></div>

                    <div className="relative z-10 text-emerald-50 whitespace-nowrap">
                        <div className="flex items-center gap-2 mb-1 text-emerald-100/90 text-sm font-medium uppercase tracking-wider">
                            <TrendingUp className="w-4 h-4" />
                            <span>Total Income</span>
                        </div>
                        <div className="text-2xl md:text-3xl font-black tracking-tight text-white mb-2 drop-shadow-md">
                            {formatCurrency(totals.income)}
                        </div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-800/20 backdrop-blur-sm rounded-full text-xs font-medium text-emerald-50 border border-emerald-500/30">
                            <span>avg. {formatCurrency(avgIncome)} / period</span>
                        </div>
                    </div>
                </div>

                <div
                    className="h-full flex flex-col justify-center items-end px-8 relative overflow-hidden transition-all duration-700 ease-in-out"
                    style={{
                        width: `${expensePercent}%`,
                        background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)'
                    }}
                >
                    <div className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage: 'linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 50%, #ffffff 50%, #ffffff 75%, transparent 75%, transparent)',
                            backgroundSize: '24px 24px'
                        }}>
                    </div>

                    <div className="absolute top-10 left-10 w-24 h-24 bg-white opacity-5 rounded-full blur-xl"></div>
                    <div className="absolute bottom-4 right-20 w-16 h-16 bg-rose-300 opacity-10 rounded-full blur-xl"></div>

                    <div className="relative z-10 text-rose-50 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2 mb-1 text-rose-100/90 text-sm font-medium uppercase tracking-wider">
                            <span>Total Expense</span>
                            <TrendingDown className="w-4 h-4" />
                        </div>
                        <div className="text-2xl md:text-3xl font-black tracking-tight text-white mb-2 drop-shadow-md">
                            {formatCurrency(totals.expense)}
                        </div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-900/20 backdrop-blur-sm rounded-full text-xs font-medium text-rose-50 border border-rose-500/30">
                            <span>avg. {formatCurrency(avgExpense)} / period</span>
                        </div>
                    </div>
                </div>

                <div
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center group transition-all duration-700 ease-in-out`}
                    style={{ left: `${incomePercent}%` }}
                >
                    <div className="absolute h-64 w-1 bg-white/20 blur-sm -z-10 top-1/2 -translate-y-1/2 rounded-full"></div>

                    <div className={`
                        relative px-8 py-5 rounded-3xl backdrop-blur-xl border-[3px] shadow-2xl
                        ${isPositive
                            ? 'bg-white/50 border-emerald-400 text-emerald-700 shadow-emerald-500/20'
                            : 'bg-white/50 border-rose-400 text-rose-700 shadow-rose-500/20'
                        }
                    `}>
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest shadow-lg whitespace-nowrap">
                            Net Balance
                        </div>

                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full ${isPositive ? 'bg-emerald-100' : 'bg-rose-100'}`}>
                                <Wallet className={`w-6 h-6 ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`} />
                            </div>
                            <div>
                                <div className="text-3xl font-black tracking-tight flex items-center gap-1">
                                    {totals.net > 0 && '+'}
                                    {formatCurrency(totals.net)}
                                </div>
                                <div className={`text-xs font-bold mt-1 flex items-center gap-1 ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                                    {isPositive ? (
                                        <>
                                            <span className="bg-emerald-100 px-1.5 py-0.5 rounded text-[10px]">{savingsRate.toFixed(1)}% Saved</span>
                                            <span>Great job! 🎉</span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="bg-rose-100 px-1.5 py-0.5 rounded text-[10px]">Overspent</span>
                                            <span>Careful! 💸</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>

                        {isPositive && (
                            <div className="absolute -right-2 -top-2 w-6 h-6 bg-yellow-400 rounded-full"></div>
                        )}
                        {!isPositive && (
                            <div className="absolute -right-2 -top-2 w-6 h-6 bg-rose-500 rounded-full"></div>
                        )}
                    </div>
                </div>

                <div
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/40 text-xs font-black uppercase tracking-[0.3em] pointer-events-none"
                    style={{ opacity: totalVolume === 0 ? 0 : 0.5 }}
                >
                    VS
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100 border-t border-slate-100">
                <div className="p-6 flex items-center justify-between group hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                            <Activity className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Turnover</div>
                            <div className="text-lg font-bold text-slate-700">{formatCurrency(totalVolume)}</div>
                        </div>
                    </div>
                </div>

                <div className="p-6 flex items-center justify-between group hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isPositive ? 'bg-emerald-50 text-emerald-500' : 'bg-rose-50 text-rose-500'}`}>
                            <DollarSign className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Savings Rate</div>
                            <div className={`text-lg font-bold ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>{savingsRate.toFixed(1)}%</div>
                        </div>
                    </div>
                    <div className="h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full ${isPositive ? 'bg-emerald-500' : 'bg-rose-500'} transition-all duration-700 ease-in-out`}
                            style={{ width: `${Math.min(Math.abs(savingsRate), 100)}%` }}
                        ></div>
                    </div>
                </div>

                <div className="p-6 flex items-center justify-start gap-4 group hover:bg-slate-50 transition-colors overflow-hidden relative">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500">
                        <ArrowRight className="w-5 h-5" />
                    </div>
                    <div>
                        <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Prediction</div>
                        <div className="text-sm font-semibold text-slate-600">
                            {isPositive
                                ? "On track for a wealthy year! 🚀"
                                : "Time to tighten the belt! 🛑"
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
