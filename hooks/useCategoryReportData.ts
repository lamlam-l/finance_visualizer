import { useMemo } from 'react';
import { Transaction, CategoryData } from '../types';

type TimeView = 'month' | 'year' | 'all' | 'custom';

interface UseCategoryReportDataProps {
    allTransactions: Transaction[];
    loading: boolean;
    viewMode: TimeView;
    selectedDate: Date;
    customRange: { start: string; end: string };
}

export const useCategoryReportData = ({
    allTransactions,
    loading,
    viewMode,
    selectedDate,
    customRange
}: UseCategoryReportDataProps) => {
    return useMemo(() => {
        // return {
        //     income: [],
        //     expense: [],
        //     totalIncome: 0,
        //     totalExpense: 0,
        //     trendData: [],
        //     trendCategories: [],
        //     chartIncome: [],
        //     chartExpense: []
        // };
        if (loading || allTransactions.length === 0) {
            return {
                income: [],
                expense: [],
                totalIncome: 0,
                totalExpense: 0,
                trendData: [],
                trendCategories: [],
                chartIncome: [],
                chartExpense: []
            };
        }

        const filtered = allTransactions.filter(t => {
            if (t.excludeFromReport) return false;
            const tDate = new Date(t.date);

            switch (viewMode) {
                case 'all':
                    return true;
                case 'year':
                    return tDate.getFullYear() === selectedDate.getFullYear();
                case 'month':
                    return tDate.getFullYear() === selectedDate.getFullYear() &&
                        tDate.getMonth() === selectedDate.getMonth();
                case 'custom': {
                    if (!customRange.start || !customRange.end) return true;
                    // YYYY-MM format comparison
                    const tStr = t.date.slice(0, 7);
                    return tStr >= customRange.start && tStr <= customRange.end;
                }
                default:
                    return true;
            }
        });

        const incomeMap: Record<string, number> = {};
        const expenseMap: Record<string, number> = {};
        const countMap: Record<string, number> = {};
        let totalIncome = 0;
        let totalExpense = 0;

        filtered.forEach(t => {
            const cat = t.category || 'Uncategorized';
            countMap[cat] = (countMap[cat] || 0) + 1;

            if (t.amount > 0) {
                incomeMap[cat] = (incomeMap[cat] || 0) + t.amount;
                totalIncome += t.amount;
            } else {
                const absAmt = Math.abs(t.amount);
                expenseMap[cat] = (expenseMap[cat] || 0) + absAmt;
                totalExpense += absAmt;
            }
        });

        const processMap = (map: Record<string, number>, total: number): CategoryData[] => {
            return Object.entries(map).map(([name, value]) => ({
                name,
                value,
                percentage: total > 0 ? (value / total) * 100 : 0,
                count: countMap[name] || 0
            })).sort((a, b) => b.value - a.value);
        };

        const incomeList = processMap(incomeMap, totalIncome);
        const expenseList = processMap(expenseMap, totalExpense);

        const groupForChart = (list: CategoryData[], total: number) => {
            if (list.length <= 5) return list;
            const top = list.slice(0, 4);
            const others = list.slice(4);
            const otherVal = others.reduce((sum, item) => sum + item.value, 0);
            return [
                ...top,
                { name: 'Other', value: otherVal, percentage: total > 0 ? (otherVal / total) * 100 : 0, count: others.length }
            ];
        };

        // Trend Analysis (Expense Only)
        // Identify top categories to track individually
        const trendCategories = expenseList.slice(0, 5).map(c => c.name);
        const trendMap: Record<string, Record<string, number>> = {};

        // Pre-fill keys to ensure full continuous axis
        if (viewMode === 'month') {
            const daysInMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate();
            for (let i = 1; i <= daysInMonth; i++) {
                trendMap[i.toString().padStart(2, '0')] = {};
            }
        } else if (viewMode === 'year') {
            for (let i = 0; i < 12; i++) {
                const monthStr = `${selectedDate.getFullYear()}-${(i + 1).toString().padStart(2, '0')}`;
                trendMap[monthStr] = {};
            }
        }

        filtered.forEach(t => {
            if (t.amount >= 0) return; // Skip income for expense trend

            const amount = Math.abs(t.amount);
            const dateObj = new Date(t.date);
            let key = '';

            // Key generation based on View Mode
            if (viewMode === 'month') {
                key = dateObj.getDate().toString().padStart(2, '0');
            } else {
                // For Year, All, Custom -> Monthly buckets (YYYY-MM)
                key = t.date.slice(0, 7);
            }

            if (!trendMap[key]) trendMap[key] = {};
            const cat = t.category || 'Uncategorized';

            // Bucket into specific top category or 'Other'
            if (trendCategories.includes(cat)) {
                trendMap[key][cat] = (trendMap[key][cat] || 0) + amount;
            } else {
                trendMap[key]['Other'] = (trendMap[key]['Other'] || 0) + amount;
            }
        });

        // Convert to sorted array
        const rawTrendData = Object.entries(trendMap).map(([key, vals]) => ({
            key,
            ...vals
        })).sort((a, b) => a.key.localeCompare(b.key));

        // Format for display
        const trendData = rawTrendData.map(item => {
            let name = item.key;
            if (viewMode === 'month') {
                // just the day number
            } else {
                // Format YYYY-MM to Short Month
                const [y, m] = item.key.split('-');
                const d = new Date(parseInt(y), parseInt(m) - 1);
                name = d.toLocaleString('default', { month: 'short' });
                if (viewMode === 'all' || viewMode === 'custom') {
                    name += ` '${y.slice(2)}`;
                }
            }
            return {
                ...item,
                name
            };
        });

        return {
            income: incomeList,
            expense: expenseList,
            chartIncome: groupForChart(incomeList, totalIncome),
            chartExpense: groupForChart(expenseList, totalExpense),
            totalIncome,
            totalExpense,
            trendData,
            trendCategories
        };
    }, [allTransactions, loading, viewMode, selectedDate, customRange]);
};
