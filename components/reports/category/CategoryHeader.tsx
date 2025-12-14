import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';

export type TimeView = 'month' | 'year' | 'all' | 'custom';

interface CategoryHeaderProps {
    viewMode: TimeView;
    setViewMode: (mode: TimeView) => void;
    selectedDate: Date;
    onPrev: () => void;
    onNext: () => void;
    onDateChange: (date: Date) => void;
    customRange: { start: string; end: string };
    setCustomRange: React.Dispatch<React.SetStateAction<{ start: string; end: string }>>;
}

const CategoryHeader: React.FC<CategoryHeaderProps> = ({
    viewMode,
    setViewMode,
    selectedDate,
    onPrev,
    onNext,
    onDateChange,
    customRange,
    setCustomRange
}) => {
    const navigate = useNavigate();

    const getDateLabel = () => {
        if (viewMode === 'all') return 'All Time';
        if (viewMode === 'year') return selectedDate.getFullYear().toString();
        if (viewMode === 'month') return selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' });
        return 'Custom Range';
    };

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 21 }, (_, i) => currentYear - 10 + i);

    return (
        <div className="">
            <div
                className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer w-fit"
                onClick={() => navigate('/reports')}
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="font-medium">Back to Reports</span>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 flex-wrap">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                        Category Report
                    </h1>
                </div>

                {/* Custom Time Selector */}
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center w-fit">
                    <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-lg">
                        {(['month', 'year', 'all', 'custom'] as TimeView[]).map((mode) => (
                            <button
                                key={mode}
                                onClick={() => setViewMode(mode)}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition-all capitalize ${viewMode === mode
                                    ? 'bg-white text-brand-600 shadow-sm'
                                    : 'text-slate-500 hover:text-slate-800'
                                    }`}
                            >
                                {mode === 'custom' ? 'Custom Range' : mode}
                            </button>
                        ))}
                    </div>

                    <div className="h-8 w-px bg-slate-200 hidden md:block"></div>

                    {/* View Controls */}
                    {(viewMode === 'month' || viewMode === 'year') && (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={onPrev}
                                className="p-2 hover:bg-slate-100 rounded-full text-slate-500 hover:text-slate-800 transition-colors"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <div className="relative min-w-[140px] group cursor-pointer">
                                <span className="font-bold text-slate-700 block text-center group-hover:text-brand-600 transition-colors">
                                    {getDateLabel()}
                                </span>
                                {viewMode === 'month' && (
                                    <input
                                        type="month"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        value={`${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}`}
                                        onClick={(e) => {
                                            try {
                                                if ('showPicker' in e.currentTarget) {
                                                    (e.currentTarget as any).showPicker();
                                                }
                                            } catch (error) {
                                                console.error('Error showing picker:', error);
                                            }
                                        }}
                                        onChange={(e) => {
                                            if (e.target.value) {
                                                const [y, m] = e.target.value.split('-').map(Number);
                                                const newDate = new Date(selectedDate);
                                                newDate.setFullYear(y);
                                                newDate.setMonth(m - 1);
                                                onDateChange(newDate);
                                            }
                                        }}
                                    />
                                )}
                                {viewMode === 'year' && (
                                    <select
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer appearance-none z-10"
                                        value={selectedDate.getFullYear()}
                                        onChange={(e) => {
                                            const newDate = new Date(selectedDate);
                                            newDate.setFullYear(parseInt(e.target.value));
                                            onDateChange(newDate);
                                        }}
                                    >
                                        {years.map(year => (
                                            <option key={year} value={year}>{year}</option>
                                        ))}
                                    </select>
                                )}
                            </div>
                            <button
                                onClick={onNext}
                                className="p-2 hover:bg-slate-100 rounded-full text-slate-500 hover:text-slate-800 transition-colors"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    )}

                    {viewMode === 'custom' && (
                        <div className="flex items-center gap-2 px-2">
                            <input
                                type="month"
                                value={customRange.start}
                                onChange={(e) => setCustomRange(prev => ({ ...prev, start: e.target.value }))}
                                className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-slate-700 text-sm focus:border-brand-500 focus:ring-brand-500"
                            />
                            <span className="text-slate-400 font-medium">to</span>
                            <input
                                type="month"
                                value={customRange.end}
                                onChange={(e) => setCustomRange(prev => ({ ...prev, end: e.target.value }))}
                                className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-slate-700 text-sm focus:border-brand-500 focus:ring-brand-500"
                            />
                        </div>
                    )}

                    {viewMode === 'all' && (
                        <span className="text-slate-400 text-sm italic px-2">Showing all historical data</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CategoryHeader;
