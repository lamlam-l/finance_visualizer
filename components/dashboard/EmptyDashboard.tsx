import React from 'react';
import { Link } from 'react-router-dom';
import { Wallet, ArrowRight } from 'lucide-react';

export const EmptyDashboard: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8 bg-white rounded-2xl shadow-sm border border-slate-200">
      <div className="bg-slate-50 p-6 rounded-full mb-6">
        <Wallet className="w-12 h-12 text-slate-400" />
      </div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome to FinViz</h2>
      <p className="text-slate-500 max-w-md mb-8">
        It looks like you haven't imported any data yet. Upload your Excel file to generate your personal finance dashboard.
      </p>
      <Link to="/import" className="inline-flex items-center px-6 py-3 bg-brand-600 text-white font-medium rounded-lg hover:bg-brand-700 transition-colors shadow-sm">
        Import Data Now <ArrowRight className="ml-2 w-4 h-4" />
      </Link>
    </div>
  );
};