import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Calendar,
    XCircle,
    CheckCircle2,
    Sparkles,
} from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency } from '../utils/currency';
import { getCategoryStyle } from '../utils/categoryStyles';
import { dbService } from '../services/db';
import { WalletSVG, TimeSVG, TrendSVG, ReportStatusSVG } from '../assets/TransactionIcons';
import TransactionBackground from '../components/transactions/TransactionBackground';

const TransactionDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [transaction, setTransaction] = useState<Transaction | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTransaction = async () => {
            if (!id) {
                setLoading(false);
                return;
            }

            try {
                const allTransactions = await dbService.getTransactions();
                const found = allTransactions.find((t) => t.id === parseInt(id));
                setTransaction(found || null);
            } catch (error) {
                console.error('Error loading transaction:', error);
                setTransaction(null);
            } finally {
                setLoading(false);
            }
        };

        loadTransaction();
    }, [id]);

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-600 border-t-transparent"></div>
            </div>
        );
    }

    if (!transaction) {
        return (
            <div className="space-y-6">
                <button
                    onClick={() => navigate('/transactions')}
                    className="flex items-center gap-2 text-slate-600 hover:text-brand-600 transition-colors group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Back to Transactions</span>
                </button>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
                    <div className="bg-slate-50 p-4 rounded-full mb-4 inline-block">
                        <XCircle className="w-12 h-12 text-slate-400" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mb-2">Transaction Not Found</h2>
                    <p className="text-slate-500">The transaction you're looking for doesn't exist.</p>
                </div>
            </div>
        );
    }

    const categoryStyle = getCategoryStyle(transaction.category);
    const CategoryIcon = categoryStyle.icon;
    const date = new Date(transaction.date);
    const isIncome = transaction.amount > 0;
    const absAmount = Math.abs(transaction.amount);

    return (
        <div className="">
            {/* Header with Back Button */}
            <div className="p-6 md:p-8 flex items-center justify-between">
                <button
                    onClick={() => navigate('/transactions')}
                    className="flex items-center gap-2 text-slate-500 hover:text-brand-600 transition-colors group px-4 py-2 rounded-full hover:bg-brand-50 border border-transparent hover:border-brand-200"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Back</span>
                </button>

                <div className="text-xs font-medium text-brand-600 bg-brand-50 px-3 py-1.5 rounded-full font-mono border border-brand-200">
                    ID: #{transaction.id}
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6">
                {/* Hero Section */}
                <TransactionBackground isIncome={isIncome} />
                <div className="relative flex flex-col items-center justify-center py-12 md:py-16">
                    {/* Background Glow */}

                    {/* Category Icon */}
                    <div
                        className={`relative z-10 p-6 rounded-3xl mb-8 animate-in zoom-in duration-700 ${categoryStyle.bgClass} ${categoryStyle.colorClass} shadow`}
                    >
                        <CategoryIcon className="w-12 h-12" />
                    </div>

                    {/* Amount */}
                    <div className="relative z-10 text-center animate-in slide-in-from-bottom-8 duration-700 delay-100">
                        <div className="flex items-start justify-center gap-2 mb-2">
                            <span className={`text-5xl md:text-7xl font-bold tracking-tighter ${isIncome ? 'text-emerald-600' : 'text-slate-900'}`}>
                                {isIncome ? '+' : ''}{formatCurrency(transaction.amount)}
                            </span>
                            <span className="text-2xl md:text-3xl font-medium text-slate-400 mt-4">{transaction.currency}</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-semibold text-brand-700 mb-2">{transaction.category}</h2>
                        <div className="flex items-center justify-center gap-2 text-slate-500">
                            <Calendar className="w-4 h-4" />
                            <span className="font-medium">
                                {date.toLocaleDateString(undefined, {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Details Grid - Clean Layout */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 py-12 border-t border-brand-200 border-dashed">
                    {/* Wallet */}
                    <div className="flex flex-col items-center text-center space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                        <div className="p-2">
                            <WalletSVG />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Wallet</p>
                            <p className="text-lg font-bold text-slate-700">{transaction.wallet}</p>
                        </div>
                    </div>

                    {/* Time */}
                    <div className="flex flex-col items-center text-center space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
                        <div className="p-2">
                            <TimeSVG />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Time</p>
                            <p className="text-lg font-bold text-slate-700">
                                {date.toLocaleTimeString(undefined, {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </p>
                        </div>
                    </div>

                    {/* Type/Status */}
                    <div className="flex flex-col items-center text-center space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
                        <div className="p-2">
                            <TrendSVG isIncome={isIncome} />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Type</p>
                            <p className={`text-lg font-bold ${isIncome ? 'text-emerald-600' : 'text-slate-900'}`}>
                                {isIncome ? 'Income' : 'Expense'}
                            </p>
                        </div>
                    </div>

                    {/* Report Status */}
                    <div className="flex flex-col items-center text-center space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500">
                        <div className="p-2">
                            <ReportStatusSVG isExcluded={transaction.excludeFromReport || false} />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Report</p>
                            <p className="text-lg font-bold text-slate-700">
                                {transaction.excludeFromReport ? 'Excluded' : 'Included'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Additional Content (Notes & Event) */}
                {(transaction.note || transaction.event) && (
                    <div className="max-w-2xl mx-auto space-y-8 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-700">
                        {transaction.event && (
                            <div className="flex items-center justify-center gap-3 text-slate-600">
                                <Sparkles className="w-5 h-5 text-amber-500" />
                                <span className="text-lg font-medium">{transaction.event}</span>
                            </div>
                        )}

                        {transaction.note && (
                            <div className="relative">
                                <div className="absolute -top-4 -left-4 text-6xl text-slate-100 font-serif leading-none">"</div>
                                <p className="text-xl text-center text-slate-600 italic leading-relaxed px-8">
                                    {transaction.note}
                                </p>
                                <div className="absolute -bottom-8 -right-4 text-6xl text-slate-100 font-serif leading-none rotate-180">"</div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TransactionDetailPage;
