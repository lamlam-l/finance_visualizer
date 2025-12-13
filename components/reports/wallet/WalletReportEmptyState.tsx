import React from 'react';
import { Wallet } from 'lucide-react';

const WalletReportEmptyState: React.FC = () => {
    return (
        <div className="text-center py-24">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Wallet className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">No data found</h3>
            <p className="text-slate-500 max-w-sm mx-auto">This wallet doesn't have any transactions yet. Try selecting another wallet or import some data.</p>
        </div>
    );
};

export default WalletReportEmptyState;
