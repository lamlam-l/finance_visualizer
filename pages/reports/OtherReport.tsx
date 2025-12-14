import React, { useEffect } from 'react';
import { useTransactions } from '../../hooks/useTransactions';
import OtherHeader from '../../components/reports/other/OtherHeader';
import CalendarChart from '../../components/reports/other/CalendarChart';
import ReportNavigation from '../../components/reports/incomeExpense/ReportNavigation';

const OtherReport: React.FC = () => {
    const { allTransactions, setFilters } = useTransactions();

    useEffect(() => {
        // Reset filters to ensure we have all data for the calendar navigation
        setFilters(prev => ({
            ...prev,
            timeRangeType: 'all_time',
            categoryFilterType: 'all',
            selectedWallet: 'all',
            showExcludedTransactions: true
        }));
    }, [setFilters]);

    return (
        <div className="p-6 pb-24 md:p-8 md:pb-24 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-500">
            <OtherHeader />

            <div className="space-y-6">
                <section>
                    <CalendarChart transactions={allTransactions} />
                </section>
            </div>

            <ReportNavigation excludePath="/reports/other" />
        </div>
    );
};

export default OtherReport;
