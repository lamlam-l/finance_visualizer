import { Transaction } from '../types';
import { ReportChartData } from '../components/reports/incomeExpense/IncomeExpenseReportChart';
import { TimeRangeConfig } from '../components/reports/incomeExpense/TimeRangeSelector';

// Logic for processing report data for Income & Expense Report
export const processReportData = (transactions: Transaction[], config: TimeRangeConfig): ReportChartData[] => {
    const dataMap = new Map<string, ReportChartData>();
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    let startDate: Date;
    let endDate: Date = new Date(currentYear, currentMonth + 1, 0); // End of current month
    let keyGenerator: (date: Date) => string;
    let labelGenerator: (date: Date) => string;
    let iteratorStep: (date: Date) => void;

    // 1. Determine Range and Iteration Logic
    if (config.mode === 'year') {
        // Year Mode -> All Time Yearly
        const dates = transactions.map(t => new Date(t.date).getTime());
        if (dates.length > 0) {
            const minDate = new Date(Math.min(...dates));
            startDate = new Date(minDate.getFullYear(), 0, 1);
        } else {
            startDate = new Date(currentYear, 0, 1);
        }
        endDate = new Date(currentYear, 11, 31);

        keyGenerator = (d) => `${d.getFullYear()}`;
        labelGenerator = (d) => `${d.getFullYear()}`;
        iteratorStep = (d) => d.setFullYear(d.getFullYear() + 1);
    } else {
        // Month Mode
        keyGenerator = (d) => `${d.getFullYear()}-${d.getMonth()}`;
        labelGenerator = (d) => d.toLocaleString('default', { month: 'short', year: '2-digit' });
        iteratorStep = (d) => d.setMonth(d.getMonth() + 1);

        if (config.range === 'this_year') {
            startDate = new Date(currentYear, 0, 1);
            endDate = new Date(currentYear, 11, 31);
        } else if (config.range === 'last_year') {
            startDate = new Date(currentYear - 1, 0, 1);
            endDate = new Date(currentYear - 1, 11, 31);
        } else if (config.range === '12_months') {
            startDate = new Date(currentYear, currentMonth - 11, 1);
            endDate = new Date(currentYear, currentMonth + 1, 0);
        } else if (config.range === 'all_time') {
            const dates = transactions.map(t => new Date(t.date).getTime());
            if (dates.length > 0) {
                const minDate = new Date(Math.min(...dates));
                startDate = new Date(minDate.getFullYear(), minDate.getMonth(), 1);
            } else {
                startDate = new Date(currentYear, 0, 1);
            }
        } else if (config.range === 'custom' && config.customStart && config.customEnd) {
            const [startYear, startMonth] = config.customStart.split('-').map(Number);
            const [endYear, endMonth] = config.customEnd.split('-').map(Number);
            startDate = new Date(startYear, startMonth - 1, 1);
            endDate = new Date(endYear, endMonth, 0);
        } else {
            // Fallback
            startDate = new Date(currentYear, 0, 1);
        }
    }

    // 2. Initialize Buckets
    const iterDate = new Date(startDate);
    // Safety check to prevent infinite loops if dates are invalid
    if (isNaN(iterDate.getTime()) || isNaN(endDate.getTime()) || iterDate > endDate) {
        return [];
    }

    // Limit iterations to prevent crashing if range is huge
    let iterations = 0;
    while (iterDate <= endDate && iterations < 1000) {
        const key = keyGenerator(iterDate);
        dataMap.set(key, {
            dateKey: key,
            label: labelGenerator(iterDate),
            income: 0,
            expense: 0,
            net: 0
        });
        iteratorStep(iterDate);
        iterations++;
    }

    // 3. Aggregate Transactions
    transactions.forEach(t => {
        if (t.excludeFromReport) return;

        const date = new Date(t.date);
        if (date < startDate || date > endDate) return;

        const key = keyGenerator(date);
        const entry = dataMap.get(key);

        if (entry) {
            if (t.amount > 0) {
                entry.income += t.amount;
            } else {
                entry.expense += Math.abs(t.amount);
            }
            entry.net += t.amount;
        }
    });

    return Array.from(dataMap.values());
};
