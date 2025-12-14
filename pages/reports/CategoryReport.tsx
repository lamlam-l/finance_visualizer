import React, { useState, useEffect, useTransition } from 'react';
import { useTransactions } from '../../hooks/useTransactions';
import { useCategoryReportData } from '../../hooks/useCategoryReportData';
import { useCategoryColors } from '../../hooks/useCategoryColors';

import { Calculator } from 'lucide-react';
import ReportNavigation from '../../components/reports/incomeExpense/ReportNavigation';
import DonutChart from '../../components/reports/category/DonutChart';
import CategoryList from '../../components/reports/category/CategoryList';
import ExpenseDotChart from '../../components/reports/category/ExpenseDotChart';
import TrendsChart from '../../components/reports/category/TrendsChart';
import ParetoChart from '../../components/reports/category/ParetoChart';
import SankeyChart from '../../components/reports/category/SankeyChart';
import CategoryHeader, { TimeView } from '../../components/reports/category/CategoryHeader';

const CategoryReport: React.FC = () => {
    const { allTransactions, loading, setFilters } = useTransactions();

    React.useEffect(() => {
        setFilters(prev => ({
            ...prev,
            timeRangeType: 'all_time',
            categoryFilterType: 'all',
            selectedWallet: 'all',
            showExcludedTransactions: true
        }));
    }, [setFilters]);

    const [viewMode, setViewMode] = useState<TimeView>('month');
    const [viewModeForChart, setViewModeForChart] = useState<TimeView>('month');
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedDateForChart, setSelectedDateForChart] = useState(new Date());
    const [isPending, startTransition] = useTransition();
    const [customRange, setCustomRange] = useState<{ start: string; end: string }>({
        start: new Date().toISOString().slice(0, 7), // YYYY-MM
        end: new Date().toISOString().slice(0, 7)
    });

    const handlePrev = () => {
        const newDate = new Date(selectedDate);
        if (viewMode === 'month') newDate.setMonth(newDate.getMonth() - 1);
        if (viewMode === 'year') newDate.setFullYear(newDate.getFullYear() - 1);
        setSelectedDate(newDate);
        startTransition(() => {
        });
    };

    const handleNext = () => {
        const newDate = new Date(selectedDate);
        if (viewMode === 'month') newDate.setMonth(newDate.getMonth() + 1);
        if (viewMode === 'year') newDate.setFullYear(newDate.getFullYear() + 1);
        setSelectedDate(newDate);
        startTransition(() => {
        });
    };

    useEffect(() => {
        startTransition(() => {
            setViewModeForChart(viewMode);
            setSelectedDateForChart(selectedDate);
        });
    }, [viewMode, selectedDate]);

    const processedData = useCategoryReportData({
        allTransactions,
        loading,
        viewMode: viewModeForChart,
        selectedDate: selectedDateForChart,
        customRange
    });

    // Generate consistent colors for all categories
    const { getColorArray, getCategoryColor } = useCategoryColors(
        processedData.income,
        processedData.expense
    );

    // Get color arrays for each type
    const incomeColors = getColorArray(processedData.chartIncome, 'income');
    const expenseColors = getColorArray(processedData.chartExpense, 'expense');
    const allExpenseColors = getColorArray(processedData.expense, 'expense');
    const allIncomeColors = getColorArray(processedData.income, 'income');

    // Generate colors for trend categories (maintaining consistency)
    const trendColors = processedData.trendCategories.map(categoryName =>
        getCategoryColor(categoryName, 'expense')
    );



    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <div className="rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto pb-8 space-y-8">
            <div className="sticky -top-8 z-50 bg-slate-50/90 backdrop-blur-sm  border-b border-slate-200/50 p-4">
                <CategoryHeader
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                    selectedDate={selectedDate}
                    onPrev={handlePrev}
                    onNext={handleNext}
                    onDateChange={setSelectedDate}
                    customRange={customRange}
                    setCustomRange={setCustomRange}
                />
            </div>

            {/* Content Section - Direct on background */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Income Section */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                            <Calculator className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Income Breakdown</h3>
                    </div>

                    <div className="flex justify-center py-4">
                        <DonutChart
                            data={processedData.chartIncome}
                            colors={incomeColors}
                            title="Total Income"
                            total={processedData.totalIncome}
                            colorClass="text-emerald-600"
                            size={300}
                        />
                    </div>

                    <CategoryList
                        data={processedData.income}
                        colors={allIncomeColors}
                        type="income"
                    />
                </div>

                {/* Expense Section */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
                            <Calculator className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Expense Breakdown</h3>
                    </div>

                    <div className="flex justify-center py-4">
                        <DonutChart
                            data={processedData.chartExpense}
                            colors={expenseColors}
                            title="Total Expense"
                            total={processedData.totalExpense}
                            colorClass="text-rose-600"
                            size={300}
                        />
                    </div>

                    <CategoryList
                        data={processedData.expense}
                        colors={allExpenseColors}
                        type="expense"
                    />
                </div>
            </div>
            <TrendsChart
                data={processedData.trendData}
                categories={processedData.trendCategories}
                colors={trendColors}
            />
            <ExpenseDotChart data={processedData.expense} colors={allExpenseColors} />
            <ParetoChart
                data={processedData.expense}
                colors={allExpenseColors}
            />
            <SankeyChart
                data={{
                    income: processedData.chartIncome,
                    expense: processedData.chartExpense,
                    totalIncome: processedData.totalIncome,
                    totalExpense: processedData.totalExpense
                }}
                incomeColors={incomeColors}
                expenseColors={expenseColors}
            />

            <ReportNavigation excludePath="/reports/category" />
        </div >
    );
};

export default CategoryReport;
