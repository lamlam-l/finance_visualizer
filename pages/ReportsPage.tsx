import React from 'react';
import { PieChart } from 'lucide-react';

const ReportsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
        <p className="text-slate-500 mt-1">Detailed analysis and spending breakdowns.</p>
      </div>

      <div className="flex flex-col items-center justify-center h-[50vh] text-center p-8 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
        <div className="bg-white p-4 rounded-full mb-4 border border-slate-200 shadow-sm">
          <PieChart className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">Detailed Reports</h3>
        <p className="text-slate-500 max-w-md">
          Deep dive into spending categories, wallet distribution, and time-based analysis. Coming soon.
        </p>
      </div>
    </div>
  );
};

export default ReportsPage;