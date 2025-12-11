import { useState, useEffect } from 'react';
import { dbService } from '../services/db';
import { calculateDashboardMetrics } from '../services/analytics';
import { DashboardMetrics, Transaction } from '../types';

export const useDashboardData = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEmpty, setIsEmpty] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await dbService.getTransactions();
        
        if (!data || data.length === 0) {
          setIsEmpty(true);
          setTransactions([]);
        } else {
          setTransactions(data);
          setMetrics(calculateDashboardMetrics(data));
          setIsEmpty(false);
        }
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { metrics, transactions, loading, isEmpty };
};