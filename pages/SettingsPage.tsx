import React from 'react';
import { Settings } from 'lucide-react';

const SettingsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Configure your application preferences.</p>
      </div>

      <div className="flex flex-col items-center justify-center h-[50vh] text-center p-8 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
        <div className="bg-white p-4 rounded-full mb-4 border border-slate-200 shadow-sm">
          <Settings className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">Settings</h3>
        <p className="text-slate-500 max-w-md">
          Configure application preferences, theme, and data management options.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;