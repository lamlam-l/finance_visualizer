import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTransactions } from '../../hooks/useTransactions';
import { TimeRangeSelector, TimeRangeConfig } from '../../components/reports/incomeExpense/TimeRangeSelector';
import { IncomeExpenseReportChart } from '../../components/reports/incomeExpense/IncomeExpenseReportChart';
import { IncomeExpenseDifferenceChart } from '../../components/reports/incomeExpense/IncomeExpenseDifferenceChart';
import { IncomeExpenseHeader } from '../../components/reports/incomeExpense/IncomeExpenseHeader';
import { IncomeExpenseWaterflowChart } from '../../components/reports/incomeExpense/IncomeExpenseWaterflowChart';
import { CumulativeWealthTable } from '../../components/reports/incomeExpense/CumulativeWealthTable';
import { IncomeExpenseBreakdownTable } from '../../components/reports/incomeExpense/IncomeExpenseBreakdownTable';
import { processReportData } from '../../services/reportUtils';
import ReportNavigation from '../../components/reports/incomeExpense/ReportNavigation';

const IncomeExpenseReport: React.FC = () => {
    const navigate = useNavigate();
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
            <div className="sticky -top-8 z-50 bg-slate-50/90 backdrop-blur-sm  border-b border-slate-200/50 p-4">
                <div
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer w-fit mb-4"
                    onClick={() => navigate('/reports')}
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-medium">Back to Reports</span>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 flex-wrap">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                            Income & Expense
                        </h1>
                    </div>
                    <div className="flex-shrink-0">
                        <TimeRangeSelector value={config} onChange={setConfig} />
                    </div>
                </div>
            </div>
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
