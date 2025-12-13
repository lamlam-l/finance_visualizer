import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Upload,
  List,
  PieChart,
  Settings,
  Wallet,
  TrendingUp,
  LayoutGrid,
  BarChart3
} from 'lucide-react';
import { NavigationItem } from '../types';

const navItems: NavigationItem[] = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Import Data', path: '/import', icon: Upload },
  { name: 'Transactions', path: '/transactions', icon: List },
  {
    name: 'Reports',
    path: '/reports',
    icon: PieChart,
    children: [
      { name: 'Income & Expense', path: '/reports/income-expense', icon: TrendingUp },
      { name: 'Categories', path: '/reports/category', icon: BarChart3 },
      { name: 'Wallet Report', path: '/reports/wallet', icon: Wallet },
      { name: 'Other', path: '/reports/other', icon: LayoutGrid },
    ]
  },
  { name: 'Settings', path: '/settings', icon: Settings },
];

const Sidebar: React.FC = () => {
  const location = useLocation();

  const renderNavItem = (item: NavigationItem, isChild = false) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.path;

    return (
      <div key={item.path}>
        <NavLink
          to={item.path}
          className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${isActive
            ? 'bg-brand-600 text-white shadow-md shadow-brand-900/20'
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            } ${isChild ? 'text-sm' : ''}`}
        >
          <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-white'}`} />
          <span className="font-medium text-sm">{item.name}</span>
        </NavLink>
        {item.children && (
          <div className="ml-4 pl-4 border-l border-slate-800 space-y-1 mt-1 mb-1">
            {item.children.map(child => renderNavItem(child, true))}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col flex-shrink-0 transition-all duration-300 border-r border-slate-800">
      <div className="h-20 flex items-center px-6 space-x-3 border-b border-slate-800">
        <div className="bg-brand-600 p-2 rounded-lg shadow-lg shadow-brand-900/50">
          <Wallet className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-lg font-bold tracking-tight text-white">FinViz</h1>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {navItems.map(item => renderNavItem(item))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
            US
          </div>
          <div className="text-xs">
            <div className="text-slate-200 font-medium">User Account</div>
            <div className="text-slate-500">Local Session</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Layout: React.FC = () => {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-5xl mx-auto space-y-8">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;