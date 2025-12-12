import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Calendar,
    Tag,
    Wallet,
    FileText,
    DollarSign,
    TrendingUp,
    TrendingDown,
    Clock,
    CheckCircle2,
    XCircle,
    Sparkles,
    CreditCard,
    Activity,
} from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency } from '../utils/currency';
import { getCategoryStyle } from '../utils/categoryStyles';
import { dbService } from '../services/db';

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
        <div className="space-y-6 pb-8">
            {/* Header with Back Button */}
            <div className="flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-500">
                <button
                    onClick={() => navigate('/transactions')}
                    className="flex items-center gap-2 text-slate-600 hover:text-brand-600 transition-colors group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Back to Transactions</span>
                </button>
            </div>

            {/* Main Transaction Card */}
            <div className="bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-lg border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-700">
                {/* Header Section with Amount */}
                <div className={`relative p-8 ${isIncome ? 'bg-gradient-to-br from-emerald-50 to-emerald-100/50' : 'bg-gradient-to-br from-slate-50 to-slate-100/50'}`}>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-white/40 to-transparent rounded-full blur-3xl"></div>

                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div
                                    className={`p-4 rounded-2xl ${categoryStyle.bgClass} ${categoryStyle.colorClass} shadow-lg border border-black/5 animate-in zoom-in duration-700`}
                                    style={{ animationDelay: '100ms' }}
                                >
                                    <CategoryIcon className="w-10 h-10" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-slate-900 mb-1">{transaction.category}</h1>
                                    <div className="flex items-center gap-2 text-slate-500">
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

                            {isIncome ? (
                                <TrendingUp className="w-8 h-8 text-emerald-600 animate-in zoom-in duration-500" style={{ animationDelay: '200ms' }} />
                            ) : (
                                <TrendingDown className="w-8 h-8 text-rose-600 animate-in zoom-in duration-500" style={{ animationDelay: '200ms' }} />
                            )}
                        </div>

                        {/* Amount Display */}
                        <div className="animate-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '300ms' }}>
                            <p className="text-sm font-medium text-slate-500 mb-2">Transaction Amount</p>
                            <div className="flex items-baseline gap-2">
                                <span className={`text-5xl font-bold ${isIncome ? 'text-emerald-600' : 'text-slate-900'}`}>
                                    {isIncome ? '+' : ''}{formatCurrency(transaction.amount)}
                                </span>
                                <span className="text-2xl font-medium text-slate-400">{transaction.currency}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details Grid */}
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Wallet */}
                    <div className="group animate-in fade-in slide-in-from-left-4 duration-500" style={{ animationDelay: '400ms' }}>
                        <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2.5 rounded-xl bg-blue-100 text-blue-600">
                                    <Wallet className="w-5 h-5" />
                                </div>
                                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Wallet</h3>
                            </div>
                            <p className="text-xl font-bold text-slate-900 pl-11">{transaction.wallet}</p>
                        </div>
                    </div>

                    {/* Date & Time */}
                    <div className="group animate-in fade-in slide-in-from-right-4 duration-500" style={{ animationDelay: '450ms' }}>
                        <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2.5 rounded-xl bg-purple-100 text-purple-600">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Time</h3>
                            </div>
                            <p className="text-xl font-bold text-slate-900 pl-11">
                                {date.toLocaleTimeString(undefined, {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                    second: '2-digit'
                                })}
                            </p>
                        </div>
                    </div>

                    {/* Event */}
                    <div className="group animate-in fade-in slide-in-from-left-4 duration-500" style={{ animationDelay: '500ms' }}>
                        <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2.5 rounded-xl bg-amber-100 text-amber-600">
                                    <Sparkles className="w-5 h-5" />
                                </div>
                                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Event</h3>
                            </div>
                            <p className="text-xl font-bold text-slate-900 pl-11">
                                {transaction.event || 'No event'}
                            </p>
                        </div>
                    </div>

                    {/* Exclude from Report */}
                    <div className="group animate-in fade-in slide-in-from-right-4 duration-500" style={{ animationDelay: '550ms' }}>
                        <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all">
                            <div className="flex items-center gap-3 mb-3">
                                <div className={`p-2.5 rounded-xl ${transaction.excludeFromReport ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                    {transaction.excludeFromReport ? (
                                        <XCircle className="w-5 h-5" />
                                    ) : (
                                        <CheckCircle2 className="w-5 h-5" />
                                    )}
                                </div>
                                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Report Status</h3>
                            </div>
                            <p className={`text-xl font-bold pl-11 ${transaction.excludeFromReport ? 'text-rose-600' : 'text-emerald-600'}`}>
                                {transaction.excludeFromReport ? 'Excluded' : 'Included'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Notes Section */}
                {transaction.note && (
                    <div className="px-8 pb-8 animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: '600ms' }}>
                        <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 border border-slate-200">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2.5 rounded-xl bg-slate-100 text-slate-600">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Notes</h3>
                            </div>
                            <p className="text-base text-slate-700 leading-relaxed pl-11 whitespace-pre-wrap">
                                {transaction.note}
                            </p>
                        </div>
                    </div>
                )}

                {/* Quick Stats Footer */}
                <div className="px-8 pb-8 grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: '650ms' }}>
                    <div className="bg-gradient-to-br from-brand-50 to-brand-100/50 rounded-xl p-4 border border-brand-200">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-white shadow-sm">
                                <Tag className="w-4 h-4 text-brand-600" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-brand-600">Category</p>
                                <p className="text-sm font-bold text-brand-900">{transaction.category}</p>
                            </div>
                        </div>
                    </div>

                    <div className={`rounded-xl p-4 border ${isIncome ? 'bg-gradient-to-br from-emerald-50 to-emerald-100/50 border-emerald-200' : 'bg-gradient-to-br from-slate-50 to-slate-100/50 border-slate-200'}`}>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-white shadow-sm">
                                <Activity className="w-4 h-4 text-slate-600" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-slate-600">Type</p>
                                <p className={`text-sm font-bold ${isIncome ? 'text-emerald-600' : 'text-slate-900'}`}>
                                    {isIncome ? 'Income' : 'Expense'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 rounded-xl p-4 border border-indigo-200">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-white shadow-sm">
                                <CreditCard className="w-4 h-4 text-indigo-600" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-indigo-600">Currency</p>
                                <p className="text-sm font-bold text-indigo-900">{transaction.currency}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Additional Info Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: '700ms' }}>
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-brand-600" />
                    Transaction Summary
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                        <p className="text-xs font-medium text-slate-500 mb-1">Transaction ID</p>
                        <p className="text-sm font-bold text-slate-900">#{transaction.id || 'N/A'}</p>
                    </div>
                    <div>
                        <p className="text-xs font-medium text-slate-500 mb-1">Amount</p>
                        <p className="text-sm font-bold text-slate-900">{formatCurrency(absAmount)}</p>
                    </div>
                    <div>
                        <p className="text-xs font-medium text-slate-500 mb-1">Direction</p>
                        <p className={`text-sm font-bold ${isIncome ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {isIncome ? 'Incoming' : 'Outgoing'}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs font-medium text-slate-500 mb-1">Date Added</p>
                        <p className="text-sm font-bold text-slate-900">
                            {date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransactionDetailPage;
