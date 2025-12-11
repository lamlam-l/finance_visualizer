import { Transaction, DashboardMetrics, TimeFilter, ChartDataPoint, CategoryStatistics, CategoryData, NetWorthDataPoint } from '../types';

export const calculateDashboardMetrics = (transactions: Transaction[]): DashboardMetrics => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const daysInMonth = now.getDate(); // Days passed so far in the month

  // Calculate Last Month
  const lastMonthDate = new Date(currentYear, currentMonth - 1, 1);
  const lastMonthIndex = lastMonthDate.getMonth();
  const lastMonthYear = lastMonthDate.getFullYear();

  let totalBalance = 0;
  const walletBalances: Record<string, number> = {};
  let monthIncome = 0;
  let monthExpense = 0;
  let yearIncome = 0;
  let yearExpense = 0;
  
  // Metrics for Last Month (for Savings Rate)
  let lastMonthIncome = 0;
  let lastMonthExpense = 0;

  const categorySpending: Record<string, number> = {};
  const categoryCounts: Record<string, number> = {};
  let biggestExpense: Transaction | null = null;
  
  // For average monthly expense calculation (for runway)
  let totalExpenseAllTime = 0;
  let firstTransactionDate = now.getTime();

  for (const t of transactions) {
    const amount = t.amount;
    const date = new Date(t.date);
    const timestamp = date.getTime();
    if (timestamp < firstTransactionDate) firstTransactionDate = timestamp;

    const isThisYear = date.getFullYear() === currentYear;
    const isThisMonth = isThisYear && date.getMonth() === currentMonth;
    const isLastMonth = date.getFullYear() === lastMonthYear && date.getMonth() === lastMonthIndex;

    // Balance Calculation
    totalBalance += amount;
    const walletName = t.wallet || 'Unspecified';
    walletBalances[walletName] = (walletBalances[walletName] || 0) + amount;

    // Report Metrics
    if (t.excludeFromReport) continue;

    if (amount > 0) {
      if (isThisMonth) monthIncome += amount;
      if (isThisYear) yearIncome += amount;
      if (isLastMonth) lastMonthIncome += amount;
    } else {
      const absAmount = Math.abs(amount);
      totalExpenseAllTime += absAmount;
      if (isThisMonth) monthExpense += amount; // negative
      if (isThisYear) yearExpense += amount; // negative
      if (isLastMonth) lastMonthExpense += amount; // negative
    }

    // Category & Spending Analysis (This Month)
    if (isThisMonth && amount < 0) {
      const cat = t.category || 'Uncategorized';
      categorySpending[cat] = (categorySpending[cat] || 0) + Math.abs(amount);
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;

      if (!biggestExpense || Math.abs(amount) > Math.abs(biggestExpense.amount)) {
        biggestExpense = t;
      }
    }
  }

  let topCategoryName = 'N/A';
  let topCategoryAmount = 0;
  
  for (const [cat, amt] of Object.entries(categorySpending)) {
    if (amt > topCategoryAmount) {
      topCategoryAmount = amt;
      topCategoryName = cat;
    }
  }

  let mostFrequentCategoryName = 'N/A';
  let mostFrequentCategoryCount = 0;

  for (const [cat, count] of Object.entries(categoryCounts)) {
    if (count > mostFrequentCategoryCount) {
      mostFrequentCategoryCount = count;
      mostFrequentCategoryName = cat;
    }
  }

  // Surprise Metrics Calculation
  // CHANGED: Savings Rate now uses Last Month's data
  const savingsRate = lastMonthIncome > 0 
    ? ((lastMonthIncome - Math.abs(lastMonthExpense)) / lastMonthIncome) * 100 
    : 0;

  const dailyAverageSpend = Math.abs(monthExpense) / (daysInMonth || 1);
  const monthlyAverageSpendYear = Math.abs(yearExpense) / (currentMonth + 1);

  // Estimate runway based on average monthly expense over all time
  const msPerMonth = 1000 * 60 * 60 * 24 * 30;
  const monthsDiff = Math.max(1, (now.getTime() - firstTransactionDate) / msPerMonth);
  const avgMonthlyExpense = totalExpenseAllTime / monthsDiff;
  const runwayMonths = avgMonthlyExpense > 0 ? totalBalance / avgMonthlyExpense : 0;

  return {
    totalBalance,
    walletBalances,
    monthIncome,
    monthExpense,
    yearIncome,
    yearExpense,
    topCategoryName,
    topCategoryAmount,
    biggestExpense,
    savingsRate,
    dailyAverageSpend,
    runwayMonths,
    monthlyAverageSpendYear,
    mostFrequentCategoryName,
    mostFrequentCategoryCount
  };
};

export const processChartData = (transactions: Transaction[], filter: TimeFilter): ChartDataPoint[] => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  
  const buckets: Record<string, ChartDataPoint> = {};

  // Initialize buckets based on filter
  if (filter === 'this_year') {
    for (let i = 0; i < 12; i++) {
      const d = new Date(currentYear, i, 1);
      const key = `${currentYear}-${i}`;
      buckets[key] = {
        label: d.toLocaleString('default', { month: 'short' }),
        income: 0,
        expense: 0,
        net: 0,
        sortDate: d.getTime()
      };
    }
  }

  // Iterate transactions and fill buckets
  transactions.forEach(t => {
    if (t.excludeFromReport) return;
    
    const d = new Date(t.date);
    const year = d.getFullYear();
    const month = d.getMonth();
    
    let key = '';
    let label = '';
    let isValid = false;

    if (filter === 'this_year') {
      if (year === currentYear) {
        key = `${year}-${month}`;
        isValid = true;
      }
    } else if (filter === '12_months') {
      // Calculate month difference: (CurrentYear * 12 + CurrentMonth) - (RowYear * 12 + RowMonth)
      const currentMonthIndex = currentYear * 12 + currentMonth;
      const rowMonthIndex = year * 12 + month;
      const diff = currentMonthIndex - rowMonthIndex;

      if (diff >= 0 && diff < 12) {
        key = `${year}-${month}`;
        label = d.toLocaleString('default', { month: 'short', year: '2-digit' });
        isValid = true;
      }
    } else if (filter === 'all_time') {
      key = `${year}`;
      label = year.toString();
      isValid = true;
    }

    if (isValid) {
      if (!buckets[key]) {
        buckets[key] = {
          label,
          income: 0,
          expense: 0,
          net: 0,
          sortDate: filter === 'all_time' ? new Date(year, 0, 1).getTime() : new Date(year, month, 1).getTime()
        };
      }

      const amount = t.amount;
      buckets[key].net += amount;
      if (amount > 0) {
        buckets[key].income += amount;
      } else {
        buckets[key].expense += Math.abs(amount);
      }
    }
  });

  return Object.values(buckets).sort((a, b) => a.sortDate - b.sortDate);
};

export const getCategoryStatistics = (
  transactions: Transaction[], 
  filterType: 'month' | 'year' | 'all',
  targetDate: Date
): CategoryStatistics => {
  const incomeMap: Record<string, number> = {};
  const expenseMap: Record<string, number> = {};
  const countsMap: Record<string, number> = {};
  
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(t => {
    if (t.excludeFromReport) return;

    const tDate = new Date(t.date);
    let match = false;

    if (filterType === 'all') {
      match = true;
    } else if (filterType === 'year') {
      match = tDate.getFullYear() === targetDate.getFullYear();
    } else if (filterType === 'month') {
      match = tDate.getFullYear() === targetDate.getFullYear() && 
              tDate.getMonth() === targetDate.getMonth();
    }

    if (match) {
      const cat = t.category || 'Uncategorized';
      countsMap[cat] = (countsMap[cat] || 0) + 1;

      if (t.amount > 0) {
        incomeMap[cat] = (incomeMap[cat] || 0) + t.amount;
        totalIncome += t.amount;
      } else {
        const absAmount = Math.abs(t.amount);
        expenseMap[cat] = (expenseMap[cat] || 0) + absAmount;
        totalExpense += absAmount;
      }
    }
  });

  const processMap = (map: Record<string, number>, total: number): CategoryData[] => {
    return Object.entries(map)
      .map(([name, value]) => ({
        name,
        value,
        percentage: total > 0 ? (value / total) * 100 : 0,
        count: countsMap[name] || 0
      }))
      .sort((a, b) => b.value - a.value);
  };

  return {
    income: processMap(incomeMap, totalIncome),
    expense: processMap(expenseMap, totalExpense),
    totalIncome,
    totalExpense,
    net: totalIncome - totalExpense
  };
};

export const calculateNetWorthHistory = (transactions: Transaction[]): NetWorthDataPoint[] => {
  if (transactions.length === 0) return [];

  // Sort transactions chronologically
  const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  let runningBalance = 0;
  const dailyBalanceMap = new Map<string, number>();

  sorted.forEach(t => {
    runningBalance += t.amount;
    // We use the date string YYYY-MM-DD to act as the key
    // This effectively stores the "Closing Balance" for that day
    const dateKey = new Date(t.date).toISOString().split('T')[0];
    dailyBalanceMap.set(dateKey, runningBalance);
  });

  // Convert map to array and ensure it's sorted
  return Array.from(dailyBalanceMap.entries())
    .map(([dateStr, value]) => ({
      date: new Date(dateStr).getTime(),
      value
    }))
    .sort((a, b) => a.date - b.date);
};