import React, { useState, useMemo, useEffect } from 'react';
import { useTransactions } from '../../hooks/useTransactions';
import { TimeRangeSelector, TimeRangeConfig } from '../../components/reports/TimeRangeSelector';
import { IncomeExpenseReportChart } from '../../components/reports/IncomeExpenseReportChart';
import { IncomeExpenseDifferenceChart } from '../../components/reports/IncomeExpenseDifferenceChart';
import { IncomeExpenseHeader } from '../../components/reports/IncomeExpenseHeader';
import { IncomeExpenseWaterflowChart } from '../../components/reports/IncomeExpenseWaterflowChart';
import { CumulativeWealthTable } from '../../components/reports/CumulativeWealthTable';
import { IncomeExpenseBreakdownTable } from '../../components/reports/IncomeExpenseBreakdownTable';
import { processReportData } from '../../services/reportUtils';
import ReportNavigation from '../../components/reports/ReportNavigation';

const IncomeExpenseReport: React.FC = () => {
    const { allTransactions, loading, setFilters } = useTransactions();
    const [config, setConfig] = useState<TimeRangeConfig>({
        mode: 'month',
        range: 'this_year'
    });

    useEffect(() => {
        setFilters(prev => ({
            ...prev,
            timeRangeType: 'all_time',
            categoryFilterType: 'all',
            selectedWallet: 'all',
            showExcludedTransactions: true
        }));
    }, [setFilters]);

    const chartData = useMemo(() => {
        if (loading || allTransactions.length === 0) return [];

        return processReportData(allTransactions, config);
    }, [allTransactions, config, loading]);

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Income & Expense Report</h2>
            </div>

            <TimeRangeSelector value={config} onChange={setConfig} />
            <IncomeExpenseHeader data={chartData} />
            <IncomeExpenseReportChart data={chartData} />
            <IncomeExpenseDifferenceChart data={chartData} />
            <CumulativeWealthTable data={chartData} />
            <IncomeExpenseWaterflowChart data={chartData} />
            <IncomeExpenseBreakdownTable data={chartData} />

            <ReportNavigation excludePath="/reports/income-expense" />
        </div>
    );
};

export default IncomeExpenseReport;
