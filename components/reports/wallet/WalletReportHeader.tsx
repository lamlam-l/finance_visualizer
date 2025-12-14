import React from 'react';
import { ChevronDown } from 'lucide-react';

interface WalletReportHeaderProps {
    wallets: string[];
    selectedWallet: string;
    onWalletChange: (wallet: string) => void;
}

const WalletReportHeader: React.FC<WalletReportHeaderProps> = ({ wallets, selectedWallet, onWalletChange }) => {
    return (
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 flex-wrap">
            <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                    Wallet Report
                </h1>
            </div>

            <div className="flex items-center gap-2">
                <span className="text-slate-500 text-sm font-medium">Wallet:</span>
                <div className="relative group">
                    <select
                        value={selectedWallet}
                        onChange={(e) => onWalletChange(e.target.value)}
                        className="appearance-none bg-slate-100 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block w-full px-3 py-1.5 pr-8 cursor-pointer hover:bg-slate-50 transition-colors min-w-[180px]"
                    >
                        {wallets.map(w => (
                            <option key={w} value={w}>{w}</option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                </div>
            </div>
        </div>
    );
};

export default WalletReportHeader;
