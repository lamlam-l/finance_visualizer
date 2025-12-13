import React from 'react';
import { ChevronDown } from 'lucide-react';

export type ReportTimeMode = 'month' | 'year';
export type ReportTimeRange = 'this_year' | 'last_year' | '12_months' | 'all_time' | 'custom';

export interface TimeRangeConfig {
    mode: ReportTimeMode;
    range: ReportTimeRange;
    customStart?: string; // YYYY-MM
    customEnd?: string;   // YYYY-MM
}

interface TimeRangeSelectorProps {
    value: TimeRangeConfig;
    onChange: (value: TimeRangeConfig) => void;
}

export const TimeRangeSelector: React.FC<TimeRangeSelectorProps> = ({ value, onChange }) => {
    const setMode = (mode: ReportTimeMode) => {
        if (mode === 'year') {
            onChange({ ...value, mode, range: 'all_time' });
        } else {
            onChange({ ...value, mode, range: 'this_year' });
        }
    };

    const setRange = (range: ReportTimeRange) => {
        onChange({ ...value, range });
    };

    const setCustomDate = (type: 'start' | 'end', date: string) => {
        const newConfig = { ...value, range: 'custom' as ReportTimeRange };
        if (type === 'start') {
            newConfig.customStart = date;
        } else {
            newConfig.customEnd = date;
        }
        onChange(newConfig);
    };

    return (
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center rounded-xl mb-6">

            <div className="flex items-center gap-2">
                <span className="text-slate-500 text-sm font-medium">View by:</span>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                    <button
                        onClick={() => setMode('month')}
                        className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${value.mode === 'month'
                            ? 'bg-white text-brand-600 shadow-sm'
                            : 'text-slate-500 hover:text-slate-800'
                            }`}
                    >
                        Month
                    </button>
                    <button
                        onClick={() => setMode('year')}
                        className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${value.mode === 'year'
                            ? 'bg-white text-brand-600 shadow-sm'
                            : 'text-slate-500 hover:text-slate-800'
                            }`}
                    >
                        Year
                    </button>
                </div>
            </div>

            <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>

            {value.mode === 'month' && (
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-slate-500 text-sm font-medium">Range:</span>

                    <div className="relative group">
                        <select
                            value={value.range}
                            onChange={(e) => setRange(e.target.value as ReportTimeRange)}
                            className="appearance-none bg-slate-100 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block w-full px-3 py-1.5 pr-8 cursor-pointer hover:bg-slate-50 transition-colors"
                        >
                            <option value="this_year">This Year</option>
                            <option value="last_year">Last Year</option>
                            <option value="12_months">Nearest 12 Months</option>
                            <option value="all_time">All Time</option>
                            <option value="custom">Custom Range</option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                    </div>

                    {value.range === 'custom' && (
                        <div className="flex items-center gap-2 ml-2 animate-in fade-in slide-in-from-left-2 duration-200">
                            <input
                                type="month"
                                value={value.customStart || ''}
                                onChange={(e) => setCustomDate('start', e.target.value)}
                                className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block px-2 py-1"
                            />
                            <span className="text-slate-400">-</span>
                            <input
                                type="month"
                                value={value.customEnd || ''}
                                onChange={(e) => setCustomDate('end', e.target.value)}
                                className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block px-2 py-1"
                            />
                        </div>
                    )}
                </div>
            )}

            {value.mode === 'year' && (
                <span className="text-slate-500 text-sm italic">Showing all time yearly performance</span>
            )}
        </div>
    );
};
