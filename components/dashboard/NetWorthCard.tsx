import React from 'react';
import { Wallet, Landmark, CreditCard, Banknote } from 'lucide-react';
import { formatCurrency } from '../../utils/currency';

interface NetWorthCardProps {
  totalBalance: number;
  walletBalances: Record<string, number>;
}

export const NetWorthCard: React.FC<NetWorthCardProps> = ({ totalBalance, walletBalances }) => {
  const getWalletIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('bank') || n.includes('tk')) return <Landmark className="w-4 h-4" />;
    if (n.includes('card') || n.includes('visa') || n.includes('master')) return <CreditCard className="w-4 h-4" />;
    return <Banknote className="w-4 h-4" />;
  };

  return (
    <div className="lg:col-span-2 bg-slate-900 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden border border-slate-800">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
        <Wallet className="w-64 h-64 text-white transform translate-x-12 -translate-y-12" />
      </div>
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <h3 className="text-slate-400 font-medium text-sm uppercase tracking-wider mb-1 flex items-center gap-2">
            Total Net Worth
          </h3>
          <div className="text-5xl font-bold tracking-tight text-white mb-8">
            {formatCurrency(totalBalance)}
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {Object.entries(walletBalances)
            .filter(([_, balance]) => (balance as number) !== 0)
            .map(([wallet, balance]) => (
            <div key={wallet} className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-4 border border-slate-700/50 hover:bg-slate-800 transition-colors group">
              <div className="flex items-center gap-2 text-brand-200 group-hover:text-brand-100 text-xs mb-2 uppercase tracking-wide font-semibold">
                {getWalletIcon(wallet)} 
                <span className="truncate">{wallet}</span>
              </div>
              <div className="font-semibold text-lg text-slate-100">{formatCurrency(balance as number)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};