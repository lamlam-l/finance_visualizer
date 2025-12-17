import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ReportNavigation from '../../components/reports/incomeExpense/ReportNavigation';
import { useTransactions } from '../../hooks/useTransactions';
import WalletReportHeader from '../../components/reports/wallet/WalletReportHeader';
import WalletReportEmptyState from '../../components/reports/wallet/WalletReportEmptyState';
import WalletBalanceCard from '../../components/reports/wallet/WalletBalanceCard';
import WalletStatsGrid from '../../components/reports/wallet/WalletStatsGrid';
import { WalletStats } from '../../components/reports/wallet/types';
import WalletEvolutionChart from '../../components/reports/wallet/WalletEvolutionChart';
import WalletMonthlyChangeChart from '../../components/reports/wallet/WalletMonthlyChangeChart';
import WalletSpendingDistributionChart from '../../components/reports/wallet/WalletSpendingDistributionChart';
import WalletTransactionPatternChart from '../../components/reports/wallet/WalletTransactionPatternChart';
import WalletLatestTransactions from '../../components/reports/wallet/WalletLatestTransactions';

const WalletReport: React.FC = () => {
    const {
        allTransactions,
        wallets,
        filters,
        setFilters,
        loading
    } = useTransactions();
    const navigate = useNavigate();

    useEffect(() => {
        setFilters(prev => ({
            ...prev,
            timeRangeType: 'all_time',
            showExcludedTransactions: true,
            categoryFilterType: 'all'
        }));
    }, []);

    useEffect(() => {
        if (filters.selectedWallet === 'all' && wallets.length > 0) {
            setFilters(prev => ({ ...prev, selectedWallet: wallets[0] }));
        }
    }, [wallets.length]);

    const stats: WalletStats | null = useMemo(() => {
        if (!allTransactions.length) return null;

        const balance = allTransactions.reduce((sum, t) => sum + t.amount, 0);
        const income = allTransactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
        const expense = allTransactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0);
        const count = allTransactions.length;
        const dates = allTransactions.map(t => new Date(t.date).getTime());
        const minDate = new Date(Math.min(...dates));
        const maxDate = new Date(Math.max(...dates));
        const diffTime = Math.abs(maxDate.getTime() - minDate.getTime());
        const daysActive = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
        const sortedByAmount = [...allTransactions].sort((a, b) => a.amount - b.amount);
        const highestExpense = sortedByAmount[0];
        const highestIncome = sortedByAmount[sortedByAmount.length - 1];
        const avgDailySpend = Math.abs(expense) / daysActive;
        const transactionsPerDay = count / daysActive;

        return {
            balance,
            income,
            expense,
            count,
            startDate: minDate,
            lastDate: maxDate,
            daysActive,
            highestIncome: highestIncome.amount > 0 ? highestIncome : null,
            highestExpense: highestExpense.amount < 0 ? highestExpense : null,
            avgDailySpend,
            transactionsPerDay
        };

    }, [allTransactions]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
            </div>
        );
    }

    const isAllSelected = filters.selectedWallet === 'all' ||
        (Array.isArray(filters.selectedWallet) && filters.selectedWallet.includes('all'));

    let currentWalletName = 'All Wallets';
    if (!isAllSelected) {
        if (Array.isArray(filters.selectedWallet)) {
            if (filters.selectedWallet.length === 1) {
                currentWalletName = filters.selectedWallet[0];
            } else {
                currentWalletName = `${filters.selectedWallet.length} Wallets`;
            }
        } else {
            currentWalletName = filters.selectedWallet;
        }
    }

    return (
        <div className="space-y-6 animate-fade-in pb-8">
            <div className="sticky -top-8 z-50 bg-slate-50/90 backdrop-blur-sm  border-b border-slate-200/50 p-4">
                <div
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer w-fit mb-4"
                    onClick={() => navigate('/reports')}
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-medium">Back to Reports</span>
                </div>
                <WalletReportHeader
                    wallets={wallets}
                    selectedWallet={filters.selectedWallet}
                    onWalletChange={(wallet) => setFilters(prev => ({ ...prev, selectedWallet: wallet }))}
                />
            </div>

            {!stats ? (
                <WalletReportEmptyState />
            ) : (
                <div className="space-y-6">
                    <div className="flex flex-col rounded-xl overflow-hidden shadow-xl shadow-slate-200/60 bg-white ring-1 ring-slate-200">
                        <WalletBalanceCard
                            currentWalletName={currentWalletName}
                            stats={stats}
                        />
                        <WalletStatsGrid stats={stats} />
                    </div>
                    <div className="rounded-[1rem] overflow-hidden shadow-slate-200/60 bg-white ring-1 ring-slate-200 p-6">
                        <WalletEvolutionChart
                            transactions={allTransactions}
                            walletName={currentWalletName}
                        />
                    </div>
                    <div className="rounded-[1rem] overflow-hidden shadow-slate-200/60 bg-white ring-1 ring-slate-200 p-6">
                        <WalletMonthlyChangeChart transactions={allTransactions} />
                    </div>
                    <div className="rounded-[1rem] overflow-hidden shadow-slate-200/60 bg-white ring-1 ring-slate-200 p-6">
                        <WalletSpendingDistributionChart transactions={allTransactions} />
                    </div>
                    <div className="rounded-[1rem] overflow-hidden shadow-slate-200/60 bg-white ring-1 ring-slate-200 p-6">
                        <WalletTransactionPatternChart transactions={allTransactions} />
                    </div>
                    <WalletLatestTransactions
                        transactions={allTransactions}
                        walletName={currentWalletName}
                    />
                </div>
            )}

            <ReportNavigation excludePath="/reports/wallet" />
        </div>
    );
};

export default WalletReport;
