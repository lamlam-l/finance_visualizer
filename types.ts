import React from 'react';

export interface Transaction {
  id?: number;
  date: string;
  amount: number;
  currency: string;
  wallet: string;
  category: string;
  excludeFromReport: boolean;
  event: string;
  note: string;
}

export interface RawExcelRow {
  Time: any;
  Amount: number;
  Currency: string;
  Wallet: string;
  Category: string;
  'Exclude From Report': number | boolean;
  Event: string;
  Note: string;
}

export interface NavigationItem {
  name: string;
  path: string;
  icon: React.ComponentType<any>;
  children?: NavigationItem[];
}

export interface DashboardMetrics {
  totalBalance: number;
  walletBalances: Record<string, number>;
  monthIncome: number;
  monthExpense: number;
  yearIncome: number;
  yearExpense: number;
  topCategoryName: string;
  topCategoryAmount: number;
  biggestExpense: Transaction | null;
  savingsRate: number;
  dailyAverageSpend: number;
  runwayMonths: number;
  monthlyAverageSpendYear: number;
  mostFrequentCategoryName: string;
  mostFrequentCategoryCount: number;
}

export type TimeFilter = 'this_year' | '12_months' | 'all_time';

export interface ChartDataPoint {
  label: string;
  income: number;
  expense: number;
  net: number;
  sortDate: number;
}

export interface CategoryData {
  name: string;
  value: number;
  percentage: number;
  count: number;
}

export interface CategoryStatistics {
  income: CategoryData[];
  expense: CategoryData[];
  totalIncome: number;
  totalExpense: number;
  net: number;
}

export interface NetWorthDataPoint {
  date: number;
  value: number;
}