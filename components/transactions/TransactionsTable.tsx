import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
    Calendar,
    Tag,
    Wallet,
    FileText,
    DollarSign
} from 'lucide-react';
import { Transaction } from '../../types';
import { formatCurrency } from '../../utils/currency';
import { getCategoryStyle } from '../../utils/categoryStyles';
import { SortConfig } from '../../hooks/useTransactions';

interface TransactionsTableProps {
    transactions: Transaction[];
    sortConfig: SortConfig;
    setSortConfig: React.Dispatch<React.SetStateAction<SortConfig>>;
}

export const TransactionsTable: React.FC<TransactionsTableProps> = ({
    transactions,
    sortConfig,
    setSortConfig,
}) => {
    const navigate = useNavigate();
    const handleSort = (key: keyof Transaction) => {
        setSortConfig(prevConfig => ({
            key,
            direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc',
        }));
    };

    const SortIcon: React.FC<{ columnKey: keyof Transaction }> = ({ columnKey }) => {
        if (sortConfig.key !== columnKey) {
            return <ArrowUpDown className="w-4 h-4 opacity-40" />;
        }
        return sortConfig.direction === 'asc'
            ? <ArrowUp className="w-4 h-4 text-brand-600" />
            : <ArrowDown className="w-4 h-4 text-brand-600" />;
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:border-brand-200 transition-colors animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                    <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                        <tr>
                            {/* Date Column */}
                            <th className="px-6 py-4 w-40">
                                <button
                                    onClick={() => handleSort('date')}
                                    className="flex items-center gap-2 hover:text-brand-600 transition-colors group"
                                >
                                    <Calendar className="w-4 h-4" />
                                    <span>Date</span>
                                    <SortIcon columnKey="date" />
                                </button>
                            </th>

                            {/* Category Column */}
                            <th className="px-6 py-4">
                                <button
                                    onClick={() => handleSort('category')}
                                    className="flex items-center gap-2 hover:text-brand-600 transition-colors group"
                                >
                                    <Tag className="w-4 h-4" />
                                    <span>Category</span>
                                    <SortIcon columnKey="category" />
                                </button>
                            </th>

                            {/* Amount Column */}
                            <th className="px-6 py-4 text-right">
                                <button
                                    onClick={() => handleSort('amount')}
                                    className="flex items-center gap-2 hover:text-brand-600 transition-colors group ml-auto"
                                >
                                    <DollarSign className="w-4 h-4" />
                                    <span>Amount</span>
                                    <SortIcon columnKey="amount" />
                                </button>
                            </th>

                            {/* Wallet Column */}
                            <th className="px-6 py-4 hidden md:table-cell">
                                <button
                                    onClick={() => handleSort('wallet')}
                                    className="flex items-center gap-2 hover:text-brand-600 transition-colors group"
                                >
                                    <Wallet className="w-4 h-4" />
                                    <span>Wallet</span>
                                    <SortIcon columnKey="wallet" />
                                </button>
                            </th>

                            {/* Description Column */}
                            <th className="px-6 py-4 hidden lg:table-cell">
                                <div className="flex items-center gap-2">
                                    <FileText className="w-4 h-4" />
                                    <span>Description</span>
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                        {transactions.map((t, idx) => {
                            const date = new Date(t.date);
                            const categoryStyle = getCategoryStyle(t.category);
                            const CategoryIcon = categoryStyle.icon;

                            return (
                                <tr
                                    key={idx}
                                    onClick={() => navigate(`/transactions/${t.id}`)}
                                    className="hover:bg-slate-50 transition-all group cursor-pointer animate-in fade-in duration-300"
                                    style={{ animationDelay: `${idx * 20}ms` }}
                                >
                                    {/* Date */}
                                    <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-700">
                                                {date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                                            </span>
                                            <span className="text-xs text-slate-400 font-medium">
                                                {date.getFullYear()}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Category */}
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`p-2.5 rounded-xl ${categoryStyle.bgClass} ${categoryStyle.colorClass} shadow-sm border border-black/5 group-hover:scale-110 transition-transform`}
                                            >
                                                <CategoryIcon className="w-5 h-5" />
                                            </div>
                                            <span className="font-bold text-base text-slate-800">
                                                {t.category}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Amount */}
                                    <td className="px-6 py-4 text-right whitespace-nowrap">
                                        <span
                                            className={`font-bold text-base ${t.amount > 0
                                                ? 'text-emerald-600'
                                                : 'text-slate-900'
                                                }`}
                                        >
                                            {t.amount > 0 ? '+' : ''}{formatCurrency(t.amount)}
                                        </span>
                                    </td>

                                    {/* Wallet */}
                                    <td className="px-6 py-4 hidden md:table-cell text-slate-500">
                                        <div className="flex items-center gap-2 justify-end md:justify-start">
                                            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                                                <Wallet className="w-3 h-3" />
                                            </div>
                                            <span className="font-medium text-slate-600">{t.wallet}</span>
                                        </div>
                                    </td>

                                    {/* Description */}
                                    <td
                                        className="px-6 py-4 hidden lg:table-cell max-w-xs truncate text-slate-500"
                                        title={t.note}
                                    >
                                        {t.note ? t.note : '_'}
                                    </td>
                                </tr>
                            );
                        })}

                        {transactions.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-16 text-center">
                                    <div className="flex flex-col items-center justify-center text-slate-400">
                                        <div className="bg-slate-50 p-4 rounded-full mb-3">
                                            <FileText className="w-8 h-8 opacity-50" />
                                        </div>
                                        <p className="font-medium text-slate-600">No transactions found</p>
                                        <p className="text-sm mt-1">Try adjusting your filters to see more results.</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
