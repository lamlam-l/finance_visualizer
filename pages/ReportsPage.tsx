
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import {
    TrendingUp,
    LayoutGrid,
    FileText,
    PieChart as PieChartIcon,
    Wallet
} from 'lucide-react';

const ReportsPage: React.FC = () => {
    const { isEmpty, loading } = useTransactions();
    const navigate = useNavigate();

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
            </div>
        );
    }

    if (isEmpty) {
        return (
            <div className="flex flex-col items-center justify-center h-[600px] text-center p-8 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="bg-slate-50 p-6 rounded-full mb-6">
                    <FileText className="w-16 h-16 text-slate-300" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">No Reports Available</h2>
                <p className="text-slate-500 max-w-md mb-8">
                    Upload some transaction data to unlock detailed financial reports and insights.
                </p>
                <button
                    onClick={() => navigate('/import')}
                    className="px-6 py-3 bg-brand-600 text-white font-medium rounded-lg hover:bg-brand-700 transition-colors shadow-lg shadow-brand-600/20"
                >
                    Import Data
                </button>
            </div>
        );
    }

    const reports = [
        {
            title: 'Income & Expense',
            description: 'Analyze your cash flow with detailed income and expense breakdowns.',
            icon: TrendingUp,
            color: 'bg-emerald-500',
            path: '/reports/income-expense'
        },
        {
            title: 'Categories',
            description: 'Understand where your money goes with deep dives into spending categories.',
            icon: PieChartIcon,
            color: 'bg-blue-500',
            path: '/reports/category'
        },
        {
            title: 'Wallet Report',
            description: 'Detailed analysis of specific wallet performance and history.',
            icon: Wallet,
            color: 'bg-indigo-500',
            path: '/reports/wallet'
        },
        {
            title: 'Other Reports',
            description: 'Explore additional insights and miscellaneous financial metrics.',
            icon: LayoutGrid,
            color: 'bg-purple-500',
            path: '/reports/other'
        }
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Financial Reports</h1>
                <p className="text-slate-500">Deep dive into your financial data</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reports.map((report) => (
                    <div
                        key={report.path}
                        onClick={() => navigate(report.path)}
                        className="group relative bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden aspect-square flex flex-col items-center justify-center text-center"
                    >
                        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 group-hover:opacity-20 transition-all duration-500 scale-150 group-hover:scale-[2] pointer-events-none`}>
                            <report.icon className={`w-48 h-48 ${report.color.replace('bg-', 'text-')}`} />
                        </div>

                        <div className="p-6 relative z-10 flex flex-col items-center">
                            <div className={`w-16 h-16 rounded-2xl ${report.color} flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                                <report.icon className="w-8 h-8 text-white" />
                            </div>

                            <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-brand-600 transition-colors">
                                {report.title}
                            </h3>
                            <p className="text-slate-500 max-w-xs">
                                {report.description}
                            </p>
                        </div>

                        <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-600 opacity-0 group-hover:opacity-100 transition-opacity text-brand-600" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReportsPage;
