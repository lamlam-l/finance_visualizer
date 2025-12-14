import { useMemo } from 'react';
import { CategoryData } from '../types';

const EXPENSE_COLORS = [
    // Blues
    '#3b82f6', // blue-500
    '#2563eb', // blue-600
    '#1d4ed8', // blue-700
    '#60a5fa', // blue-400
    '#93c5fd', // blue-300

    // Reds
    '#ef4444', // red-500
    '#dc2626', // red-600
    '#b91c1c', // red-700
    '#f87171', // red-400

    // Purples & Violets
    '#8b5cf6', // violet-500
    '#7c3aed', // violet-600
    '#6d28d9', // violet-700
    '#a78bfa', // violet-400
    '#9333ea', // purple-600
    '#a855f7', // purple-500

    // Pinks
    '#ec4899', // pink-500
    '#db2777', // pink-600
    '#be185d', // pink-700
    '#f472b6', // pink-400

    // Oranges
    '#f97316', // orange-500
    '#ea580c', // orange-600
    '#c2410c', // orange-700
    '#fb923c', // orange-400

    // Yellows & Ambers
    '#f59e0b', // amber-500
    '#d97706', // amber-600
    '#eab308', // yellow-500
    '#ca8a04', // yellow-600

    // Cyans (blue-leaning, not green)
    '#06b6d4', // cyan-500
    '#0891b2', // cyan-600

    // Indigos
    '#6366f1', // indigo-500
    '#4f46e5', // indigo-600

    // Rose
    '#f43f5e', // rose-500
    '#e11d48', // rose-600

    // Fuchsia
    '#d946ef', // fuchsia-500
    '#c026d3', // fuchsia-600
];

const INCOME_COLORS = [
    '#10b981', '#34d399', '#6ee7b7', '#059669', '#047857', '#065f46', '#064e3b',
    '#2dd4bf', '#5eead4'
];

/**
 * Simple hash function to generate a consistent number from a string
 */
function hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
}

interface CategoryColorMap {
    [categoryName: string]: string;
}

interface UseCategoryColorsReturn {
    getCategoryColor: (categoryName: string, type: 'income' | 'expense') => string;
    getColorArray: (categories: CategoryData[], type: 'income' | 'expense') => string[];
    expenseColorMap: CategoryColorMap;
    incomeColorMap: CategoryColorMap;
}

/**
 * Hook that provides consistent colors for categories across all charts.
 * Each category name is mapped to a specific color that remains constant.
 */
export const useCategoryColors = (
    incomeCategories: CategoryData[],
    expenseCategories: CategoryData[]
): UseCategoryColorsReturn => {
    const { expenseColorMap, incomeColorMap } = useMemo(() => {
        const expenseMap: CategoryColorMap = {};
        const incomeMap: CategoryColorMap = {};

        // Map expense categories to colors
        expenseCategories.forEach((category) => {
            if (!expenseMap[category.name]) {
                // Use hash to consistently assign the same color to the same category
                const colorIndex = hashString(category.name) % EXPENSE_COLORS.length;
                expenseMap[category.name] = EXPENSE_COLORS[colorIndex];
            }
        });

        // Map income categories to colors
        incomeCategories.forEach((category) => {
            if (!incomeMap[category.name]) {
                const colorIndex = hashString(category.name) % INCOME_COLORS.length;
                incomeMap[category.name] = INCOME_COLORS[colorIndex];
            }
        });

        // Always ensure 'Other' gets a specific color (last color in the palette)
        if (expenseCategories.some(c => c.name === 'Other')) {
            expenseMap['Other'] = '#94a3b8'; // slate-400
        }
        if (incomeCategories.some(c => c.name === 'Other')) {
            incomeMap['Other'] = '#94a3b8'; // slate-400
        }

        return { expenseColorMap: expenseMap, incomeColorMap: incomeMap };
    }, [incomeCategories, expenseCategories]);

    const getCategoryColor = (categoryName: string, type: 'income' | 'expense'): string => {
        const colorMap = type === 'income' ? incomeColorMap : expenseColorMap;
        const colors = type === 'income' ? INCOME_COLORS : EXPENSE_COLORS;

        if (colorMap[categoryName]) {
            return colorMap[categoryName];
        }

        // Fallback: generate color for unknown category
        const colorIndex = hashString(categoryName) % colors.length;
        return colors[colorIndex];
    };

    const getColorArray = (categories: CategoryData[], type: 'income' | 'expense'): string[] => {
        return categories.map(category => getCategoryColor(category.name, type));
    };

    return {
        getCategoryColor,
        getColorArray,
        expenseColorMap,
        incomeColorMap
    };
};
