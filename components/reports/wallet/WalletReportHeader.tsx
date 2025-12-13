import React from 'react';
import { ChevronDown } from 'lucide-react';

interface WalletReportHeaderProps {
    wallets: string[];
    selectedWallet: string;
    onWalletChange: (wallet: string) => void;
}

const WalletReportHeader: React.FC<WalletReportHeaderProps> = ({ wallets, selectedWallet, onWalletChange }) => {
    return (
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                    Wallet Report
                </h1>
                <p className="text-slate-500 mt-2 font-medium">Deep dive into your wallet history</p>
            </div>

            <div className="relative group">
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
                    <ChevronDown className="w-5 h-5 group-hover:text-indigo-600 transition-colors" />
                </div>
                <select
                    value={selectedWallet}
                    onChange={(e) => onWalletChange(e.target.value)}
                    className="appearance-none bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-300 text-slate-800 text-lg font-bold py-3 pl-5 pr-12 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all cursor-pointer shadow-sm hover:shadow-md min-w-[240px]"
                >
                    {wallets.map(w => (
                        <option key={w} value={w}>{w}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default WalletReportHeader;
