import React from 'react';
import {
    Activity, Clock, Target,
    Zap, AlertCircle, Calendar
} from 'lucide-react';
import { formatCurrency } from '../../../utils/currency';
import { WalletStats } from './types';

interface WalletStatsGridProps {
    stats: WalletStats;
}

const WalletStatsGrid: React.FC<WalletStatsGridProps> = ({ stats }) => {
    const items = [
        {
            label: "History Length",
            value: `${stats.daysActive} days`,
            subtext: `Since ${stats.startDate.toLocaleDateString()}`,
            icon: Clock,
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            label: "Total Activity",
            value: `${stats.count} txs`,
            subtext: `~${stats.transactionsPerDay.toFixed(1)} per day`,
            icon: Activity,
            color: "text-indigo-600",
            bg: "bg-indigo-50"
        },
        {
            label: "Avg Daily Spend",
            value: formatCurrency(stats.avgDailySpend),
            subtext: "Estimated daily run rate",
            icon: Target,
            color: "text-rose-600",
            bg: "bg-rose-50"
        },
        {
            label: "Wallet Health",
            value: stats.balance > 0 ? 'Healthy' : 'Attention',
            subtext: stats.balance > 0 ? 'Positive balance' : 'Overdrawn',
            icon: AlertCircle,
            color: stats.balance > 0 ? "text-emerald-600" : "text-amber-600",
            bg: stats.balance > 0 ? "bg-emerald-50" : "bg-amber-50"
        },
        {
            label: "First Activity",
            value: stats.startDate.toLocaleDateString(),
            subtext: "Start of journey",
            icon: Zap,
            color: "text-violet-600",
            bg: "bg-violet-50"
        },
        {
            label: "Latest Activity",
            value: stats.lastDate.toLocaleDateString(),
            subtext: "Last transaction recorded",
            icon: Calendar,
            color: "text-cyan-600",
            bg: "bg-cyan-50"
        },
    ];

    return (
        <div className="bg-slate-200/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px border-t border-slate-200">
            {items.map((item, index) => (
                <div
                    key={index}
                    className="group relative bg-white p-5 md:p-6 hover:bg-slate-50 transition-all duration-300 flex gap-6"
                >
                    <div className="flex items-start justify-between mb-3">
                        <div className={`p-2 rounded-lg bg-slate-50 group-hover:bg-white ${item.color} group-hover:scale-110 transition-all duration-300 ring-1 ring-slate-100`}>
                            <item.icon className="w-5 h-5" />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-baseline gap-2 mb-0.5">
                            <span className="text-xl font-bold text-slate-900 tracking-tight">
                                {item.value}
                            </span>
                        </div>
                        <h3 className="text-slate-500 font-medium text-[10px] uppercase tracking-wider mb-1">{item.label}</h3>
                        <div className="flex items-center gap-1.5">
                            <div className={`w-1 h-1 rounded-full ${item.color.replace('text-', 'bg-')}`} />
                            <p className="text-[10px] font-medium text-slate-400">
                                {item.subtext}
                            </p>
                        </div>
                    </div>

                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.03] pointer-events-none transition-opacity duration-500 ${item.color.replace('text-', 'bg-')}`} />
                </div>
            ))}
        </div>
    );
};

export default WalletStatsGrid;
