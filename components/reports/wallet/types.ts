import { Transaction } from '../../../types';

export interface WalletStats {
    balance: number;
    income: number;
    expense: number;
    count: number;
    startDate: Date;
    lastDate: Date;
    daysActive: number;
    highestIncome: Transaction | null;
    highestExpense: Transaction | null;
    avgDailySpend: number;
    transactionsPerDay: number;
}
