import React from 'react';
import { CreditCard, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../../utils/currency';
import { WalletStats } from './types';

interface WalletBalanceCardProps {
    currentWalletName: string;
    stats: WalletStats;
}

const WalletBalanceCard: React.FC<WalletBalanceCardProps> = ({ currentWalletName, stats }) => {
    return (
        <div className="relative overflow-hidden bg-slate-900 text-white p-6 md:p-8">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

            <div className="relative z-10 flex flex-col xl:flex-row gap-8 xl:gap-12 items-start xl:items-center justify-between">
                <div className="space-y-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-indigo-200">
                            <div className="p-1.5 bg-white/10 rounded-lg backdrop-blur-sm">
                                <CreditCard className="w-5 h-5" />
                            </div>
                            <span className="text-lg font-semibold tracking-wide">{currentWalletName}</span>
                        </div>

                        <div className="text-3xl md:text-5xl font-bold tracking-tight text-white">
                            {formatCurrency(stats.balance)}
                        </div>

                        <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md !mt-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                            <span className="text-[10px] font-bold tracking-wide text-emerald-300 uppercase">Current Balance</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
                    <div className="bg-white/5 backdrop-blur-md rounded-xl p-3 flex-1 xl:w-60 border border-white/5 hover:bg-white/10 transition-colors group">
                        <div className="flex items-center gap-2 text-emerald-300 mb-2">
                            <div className="p-1.5 bg-emerald-500/20 rounded-lg group-hover:scale-110 transition-transform">
                                <TrendingUp className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-bold opacity-90 uppercase tracking-wide">Largest Deposit</span>
                        </div>
                        {stats.highestIncome ? (
                            <>
                                <div className="text-xl font-bold tracking-tight mb-0.5">{formatCurrency(stats.highestIncome.amount)}</div>
                                <div className="text-[10px] text-slate-400 line-clamp-1">{stats.highestIncome.description || 'Unknown'}</div>
                            </>
                        ) : (
                            <div className="text-slate-500 italic text-xs">No deposits yet</div>
                        )}
                    </div>

                    <div className="bg-white/5 backdrop-blur-md rounded-xl p-3 flex-1 xl:w-60 border border-white/5 hover:bg-white/10 transition-colors group">
                        <div className="flex items-center gap-2 text-rose-300 mb-2">
                            <div className="p-1.5 bg-rose-500/20 rounded-lg group-hover:scale-110 transition-transform">
                                <TrendingDown className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-bold opacity-90 uppercase tracking-wide">Largest Spend</span>
                        </div>
                        {stats.highestExpense ? (
                            <>
                                <div className="text-xl font-bold tracking-tight mb-0.5">{formatCurrency(Math.abs(stats.highestExpense.amount))}</div>
                                <div className="text-[10px] text-slate-400 line-clamp-1">{stats.highestExpense.description || 'Unknown'}</div>
                            </>
                        ) : (
                            <div className="text-slate-500 italic text-xs">No expenses yet</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default WalletBalanceCard;
