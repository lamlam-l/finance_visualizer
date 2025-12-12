import { useState, useEffect, useMemo } from 'react';
import { dbService } from '../services/db';
import { Transaction } from '../types';

export type TimeRangeType = 'monthly' | 'yearly' | 'all_time' | 'custom';
export type CategoryFilterType = 'all' | 'spending' | 'income' | 'specific';

export interface TransactionFilters {
    timeRangeType: TimeRangeType;
    timeRangeValue: Date;
    customStartDate?: string;
    customEndDate?: string;
    categoryFilterType: CategoryFilterType;
    selectedCategories: string[];
    selectedWallet: string;
    showExcludedTransactions: boolean;
}

export interface SortConfig {
    key: keyof Transaction | null;
    direction: 'asc' | 'desc';
}

export const useTransactions = () => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState<TransactionFilters>({
        timeRangeType: 'monthly',
        timeRangeValue: new Date(),
        categoryFilterType: 'all',
        selectedCategories: [],
        selectedWallet: 'all',
        showExcludedTransactions: false,
    });
    const [sortConfig, setSortConfig] = useState<SortConfig>({
        key: 'date',
        direction: 'desc',
    });
    const [isEmpty, setIsEmpty] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(15);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const data = await dbService.getTransactions();
                setTransactions(data);
                setIsEmpty(data.length === 0);
            } catch (error) {
                console.error('Failed to load transactions', error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    const { categories, wallets } = useMemo(() => {
        const categorySet = new Set<string>();
        const walletSet = new Set<string>();

        transactions.forEach(t => {
            categorySet.add(t.category);
            walletSet.add(t.wallet);
        });

        return {
            categories: Array.from(categorySet).sort(),
            wallets: Array.from(walletSet).sort(),
        };
    }, [transactions]);

    const filteredTransactions = useMemo(() => {
        return transactions.filter(transaction => {
            const transactionDate = new Date(transaction.date);

            if (filters.timeRangeType === 'monthly') {
                const filterMonth = filters.timeRangeValue.getMonth();
                const filterYear = filters.timeRangeValue.getFullYear();
                const txMonth = transactionDate.getMonth();
                const txYear = transactionDate.getFullYear();

                if (txMonth !== filterMonth || txYear !== filterYear) {
                    return false;
                }
            } else if (filters.timeRangeType === 'yearly') {
                const filterYear = filters.timeRangeValue.getFullYear();
                const txYear = transactionDate.getFullYear();

                if (txYear !== filterYear) {
                    return false;
                }
            } else if (filters.timeRangeType === 'custom') {
                if (filters.customStartDate) {
                    const startDate = new Date(filters.customStartDate);
                    if (transactionDate < startDate) {
                        return false;
                    }
                }
                if (filters.customEndDate) {
                    const endDate = new Date(filters.customEndDate);
                    endDate.setHours(23, 59, 59, 999);
                    if (transactionDate > endDate) {
                        return false;
                    }
                }
            }

            if (filters.categoryFilterType === 'spending' && transaction.amount >= 0) {
                return false;
            }
            if (filters.categoryFilterType === 'income' && transaction.amount < 0) {
                return false;
            }
            if (filters.categoryFilterType === 'specific' && filters.selectedCategories.length > 0) {
                if (!filters.selectedCategories.includes(transaction.category)) {
                    return false;
                }
            }

            // Wallet filter
            if (filters.selectedWallet !== 'all' && transaction.wallet !== filters.selectedWallet) {
                return false;
            }

            // Excluded transactions filter
            if (!filters.showExcludedTransactions && transaction.excludeFromReport) {
                return false;
            }

            return true;
        });
    }, [transactions, filters]);

    // Sort filtered transactions
    const sortedTransactions = useMemo(() => {
        if (!sortConfig.key) return filteredTransactions;

        return [...filteredTransactions].sort((a, b) => {
            const aValue = a[sortConfig.key!];
            const bValue = b[sortConfig.key!];

            // Handle date sorting
            if (sortConfig.key === 'date') {
                const aDate = new Date(aValue as string).getTime();
                const bDate = new Date(bValue as string).getTime();
                return sortConfig.direction === 'asc' ? aDate - bDate : bDate - aDate;
            }

            // Handle numeric sorting
            if (sortConfig.key === 'amount') {
                return sortConfig.direction === 'asc'
                    ? (aValue as number) - (bValue as number)
                    : (bValue as number) - (aValue as number);
            }

            // Handle string sorting
            const aString = String(aValue).toLowerCase();
            const bString = String(bValue).toLowerCase();

            if (aString < bString) {
                return sortConfig.direction === 'asc' ? -1 : 1;
            }
            if (aString > bString) {
                return sortConfig.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
    }, [filteredTransactions, sortConfig]);

    // Paginate sorted transactions
    const paginatedTransactions = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return sortedTransactions.slice(startIndex, endIndex);
    }, [sortedTransactions, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(sortedTransactions.length / itemsPerPage);

    useEffect(() => {
        setCurrentPage(1);
    }, [filters, sortConfig, itemsPerPage]);

    return {
        transactions: paginatedTransactions,
        allTransactions: sortedTransactions,
        loading,
        filters,
        setFilters,
        sortConfig,
        setSortConfig,
        currentPage,
        setCurrentPage,
        itemsPerPage,
        setItemsPerPage,
        totalPages,
        totalCount: sortedTransactions.length,
        categories,
        wallets,
        isEmpty,
    };
};
