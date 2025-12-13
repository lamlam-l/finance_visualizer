import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import ImportPage from './pages/ImportPage';
import TransactionsPage from './pages/TransactionsPage';
import TransactionDetailPage from './pages/TransactionDetailPage';
import ReportsPage from './pages/ReportsPage';
import IncomeExpenseReport from './pages/reports/IncomeExpenseReport';
import CategoryReport from './pages/reports/CategoryReport';
import WalletReport from './pages/reports/WalletReport';
import OtherReport from './pages/reports/OtherReport';
import SettingsPage from './pages/SettingsPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="import" element={<ImportPage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="transactions/:id" element={<TransactionDetailPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="reports/income-expense" element={<IncomeExpenseReport />} />
          <Route path="reports/category" element={<CategoryReport />} />
          <Route path="reports/wallet" element={<WalletReport />} />
          <Route path="reports/other" element={<OtherReport />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;