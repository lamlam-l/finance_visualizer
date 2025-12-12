
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import {
    PiggyBank,
    TrendingUp,
    LayoutGrid,
    FileText,
    PieChart as PieChartIcon,
    BarChart3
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {reports.map((report) => (
                    <div
                        key={report.path}
                        onClick={() => navigate(report.path)}
                        className="group relative bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
                    >
                        <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-40 transition-opacity`}>
                            <report.icon className={`w-32 h-32 ${report.color.replace('bg-', 'text-')}`} />
                        </div>

                        <div className="p-6 relative z-10">
                            <div className={`w-12 h-12 rounded-lg ${report.color} flex items-center justify-center mb-4 shadow-lg`}>
                                <report.icon className="w-6 h-6 text-white" />
                            </div>

                            <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-brand-600 transition-colors">
                                {report.title}
                            </h3>
                            <p className="text-slate-500 text-sm">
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
