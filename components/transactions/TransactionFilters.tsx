import React from 'react';
import {
    Calendar,
    ChevronLeft,
    ChevronRight,
    Filter,
    X,
    Check
} from 'lucide-react';
import { TransactionFilters, TimeRangeType, CategoryFilterType } from '../../hooks/useTransactions';

interface TransactionFiltersProps {
    filters: TransactionFilters;
    setFilters: React.Dispatch<React.SetStateAction<TransactionFilters>>;
    categories: string[];
    wallets: string[];
}

export const TransactionFiltersComponent: React.FC<TransactionFiltersProps> = ({
    filters,
    setFilters,
    categories,
    wallets,
}) => {
    const timeRangeTypes: { value: TimeRangeType; label: string }[] = [
        { value: 'monthly', label: 'Monthly' },
        { value: 'yearly', label: 'Yearly' },
        { value: 'all_time', label: 'All Time' },
        { value: 'custom', label: 'Custom Range' },
    ];

    const categoryFilterTypes: { value: CategoryFilterType; label: string }[] = [
        { value: 'all', label: 'All' },
        { value: 'spending', label: 'All Spending' },
        { value: 'income', label: 'All Income' },
        { value: 'specific', label: 'Specific Categories' },
    ];

    const handlePreviousPeriod = () => {
        const newDate = new Date(filters.timeRangeValue);
        if (filters.timeRangeType === 'monthly') {
            newDate.setMonth(newDate.getMonth() - 1);
        } else if (filters.timeRangeType === 'yearly') {
            newDate.setFullYear(newDate.getFullYear() - 1);
        }
        setFilters({ ...filters, timeRangeValue: newDate });
    };

    const handleNextPeriod = () => {
        const newDate = new Date(filters.timeRangeValue);
        if (filters.timeRangeType === 'monthly') {
            newDate.setMonth(newDate.getMonth() + 1);
        } else if (filters.timeRangeType === 'yearly') {
            newDate.setFullYear(newDate.getFullYear() + 1);
        }
        setFilters({ ...filters, timeRangeValue: newDate });
    };

    const formatTimeRange = () => {
        const date = filters.timeRangeValue;
        if (filters.timeRangeType === 'monthly') {
            return date.toLocaleDateString('default', { month: 'long', year: 'numeric' });
        } else if (filters.timeRangeType === 'yearly') {
            return date.getFullYear().toString();
        } else if (filters.timeRangeType === 'custom') {
            const start = filters.customStartDate
                ? new Date(filters.customStartDate).toLocaleDateString('default', { month: 'short', day: 'numeric', year: 'numeric' })
                : '...';
            const end = filters.customEndDate
                ? new Date(filters.customEndDate).toLocaleDateString('default', { month: 'short', day: 'numeric', year: 'numeric' })
                : '...';
            return `${start} - ${end}`;
        }
        return 'All Time';
    };

    const toggleCategory = (category: string) => {
        const newCategories = filters.selectedCategories.includes(category)
            ? filters.selectedCategories.filter(c => c !== category)
            : [...filters.selectedCategories, category];
        setFilters({ ...filters, selectedCategories: newCategories });
    };

    const showNavigationArrows = filters.timeRangeType === 'monthly' || filters.timeRangeType === 'yearly';

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex items-center gap-2 text-slate-700">
                <Filter className="w-5 h-5 text-brand-600" />
                <h3 className="font-bold text-lg">Filters</h3>
            </div>

            {/* Time Range Section */}
            <div className="space-y-3">
                <label className="block text-sm font-semibold text-slate-700">Time Range</label>

                {/* Time Range Type Selector */}
                <select
                    value={filters.timeRangeType}
                    onChange={(e) => setFilters({
                        ...filters,
                        timeRangeType: e.target.value as TimeRangeType,
                        customStartDate: undefined,
                        customEndDate: undefined,
                    })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white text-sm font-medium"
                >
                    {timeRangeTypes.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                </select>

                {/* Time Range Display with Navigation */}
                <div className="flex items-center justify-between bg-slate-50 rounded-lg p-3 border border-slate-200">
                    {showNavigationArrows ? (
                        <>
                            <button
                                onClick={handlePreviousPeriod}
                                className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600 hover:text-brand-600 border border-transparent hover:border-slate-200"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <div className="flex items-center gap-2 font-semibold text-slate-800">
                                <Calendar className="w-4 h-4 text-brand-600" />
                                {formatTimeRange()}
                            </div>
                            <button
                                onClick={handleNextPeriod}
                                className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600 hover:text-brand-600 border border-transparent hover:border-slate-200"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </>
                    ) : (
                        <div className="flex items-center gap-2 font-semibold text-slate-800 w-full justify-center">
                            <Calendar className="w-4 h-4 text-brand-600" />
                            {formatTimeRange()}
                        </div>
                    )}
                </div>

                {/* Custom Date Range Pickers */}
                {filters.timeRangeType === 'custom' && (
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Start Date</label>
                            <input
                                type="date"
                                value={filters.customStartDate || ''}
                                onChange={(e) => setFilters({ ...filters, customStartDate: e.target.value })}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">End Date</label>
                            <input
                                type="date"
                                value={filters.customEndDate || ''}
                                onChange={(e) => setFilters({ ...filters, customEndDate: e.target.value })}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm"
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Category Filter Section */}
            <div className="space-y-3">
                <label className="block text-sm font-semibold text-slate-700">Category</label>

                {/* Category Type Selector */}
                <select
                    value={filters.categoryFilterType}
                    onChange={(e) => setFilters({
                        ...filters,
                        categoryFilterType: e.target.value as CategoryFilterType,
                        selectedCategories: [],
                    })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white text-sm font-medium"
                >
                    {categoryFilterTypes.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                </select>

                {/* Specific Categories Selection */}
                {filters.categoryFilterType === 'specific' && (
                    <div className="border border-slate-200 rounded-lg p-3 max-h-64 overflow-y-auto bg-slate-50">
                        <div className="space-y-1">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => toggleCategory(category)}
                                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${filters.selectedCategories.includes(category)
                                        ? 'bg-brand-100 text-brand-700 font-medium'
                                        : 'hover:bg-white text-slate-700'
                                        }`}
                                >
                                    <span>{category}</span>
                                    {filters.selectedCategories.includes(category) && (
                                        <Check className="w-4 h-4 text-brand-600" />
                                    )}
                                </button>
                            ))}
                            {categories.length === 0 && (
                                <p className="text-sm text-slate-400 text-center py-4">No categories available</p>
                            )}
                        </div>
                    </div>
                )}

                {/* Selected Categories Display */}
                {filters.categoryFilterType === 'specific' && filters.selectedCategories.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {filters.selectedCategories.map(category => (
                            <span
                                key={category}
                                className="inline-flex items-center gap-1 px-3 py-1 bg-brand-100 text-brand-700 rounded-full text-xs font-medium"
                            >
                                {category}
                                <button
                                    onClick={() => toggleCategory(category)}
                                    className="hover:bg-brand-200 rounded-full p-0.5"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Wallet Filter Section */}
            <div className="space-y-3">
                <label className="block text-sm font-semibold text-slate-700">Wallet</label>
                <select
                    value={filters.selectedWallet}
                    onChange={(e) => setFilters({ ...filters, selectedWallet: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white text-sm font-medium"
                >
                    <option value="all">All Wallets</option>
                    {wallets.map(wallet => (
                        <option key={wallet} value={wallet}>{wallet}</option>
                    ))}
                </select>
            </div>

            <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={filters.showExcludedTransactions}
                        onChange={(e) => setFilters({ ...filters, showExcludedTransactions: e.target.checked })}
                        className="w-4 h-4 text-brand-600 border-slate-300 rounded focus:ring-2 focus:ring-brand-500 cursor-pointer"
                    />
                    <span className="text-sm font-semibold text-slate-700">Show Excluded Transactions</span>
                </label>
            </div>
        </div>
    );
};
