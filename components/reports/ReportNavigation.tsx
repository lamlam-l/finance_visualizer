import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, PieChart, Files, Wallet } from 'lucide-react';

interface ReportLink {
    path: string;
    title: string;
    description: string;
    icon: React.ElementType;
    colorClass: string;
    bgClass: string;
    textClass: string;
    hoverTextClass: string;
    hoverBorderClass: string;
    hoverIconClass: string;
}

const REPORT_LINKS: ReportLink[] = [
    {
        path: '/reports/wallet',
        title: 'Wallet Report',
        description: 'Deep dive into history',
        icon: Wallet,
        colorClass: 'text-indigo-600',
        bgClass: 'bg-indigo-50',
        textClass: 'text-indigo-600',
        hoverTextClass: 'group-hover:text-indigo-900',
        hoverBorderClass: 'hover:border-indigo-100',
        hoverIconClass: 'group-hover:text-indigo-400'
    },
    {
        path: '/reports/income-expense',
        title: 'Income & Expense',
        description: 'View detailed flow',
        icon: TrendingUp,
        colorClass: 'text-blue-600',
        bgClass: 'bg-blue-50',
        textClass: 'text-blue-600',
        hoverTextClass: 'group-hover:text-blue-900',
        hoverBorderClass: 'hover:border-blue-100',
        hoverIconClass: 'group-hover:text-blue-400'
    },
    {
        path: '/reports/category',
        title: 'Categories Report',
        description: 'Analyze spending',
        icon: PieChart,
        colorClass: 'text-pink-600',
        bgClass: 'bg-pink-50',
        textClass: 'text-pink-600',
        hoverTextClass: 'group-hover:text-pink-900',
        hoverBorderClass: 'hover:border-pink-100',
        hoverIconClass: 'group-hover:text-pink-400'
    },
    {
        path: '/reports/other',
        title: 'Other Reports',
        description: 'More insights',
        icon: Files,
        colorClass: 'text-emerald-600',
        bgClass: 'bg-emerald-50',
        textClass: 'text-emerald-600',
        hoverTextClass: 'group-hover:text-emerald-900',
        hoverBorderClass: 'hover:border-emerald-100',
        hoverIconClass: 'group-hover:text-emerald-400'
    }
];

interface ReportNavigationProps {
    excludePath?: string;
}

const ReportNavigation: React.FC<ReportNavigationProps> = ({ excludePath }) => {
    const visibleLinks = REPORT_LINKS.filter(link => link.path !== excludePath);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
            {visibleLinks.map((link) => (
                <Link
                    key={link.path}
                    to={link.path}
                    className={`group flex items-center justify-between p-4 rounded-2xl hover:bg-white/50 border border-transparent ${link.hoverBorderClass} transition-all duration-300`}
                >
                    <div className="flex items-center gap-4">
                        <div className={`p-3 ${link.bgClass} ${link.colorClass} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                            <link.icon className="w-6 h-6" />
                        </div>
                        <div className="flex flex-col">
                            <span className={`font-bold text-slate-700 ${link.hoverTextClass} transition-colors`}>{link.title}</span>
                            <span className="text-sm text-slate-400">{link.description}</span>
                        </div>
                    </div>
                    <ArrowRight className={`w-5 h-5 text-slate-300 ${link.hoverIconClass} group-hover:translate-x-1 transition-all`} />
                </Link>
            ))}
        </div>
    );
};

export default ReportNavigation;
