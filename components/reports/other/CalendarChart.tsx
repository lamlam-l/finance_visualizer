import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Activity } from 'lucide-react';
import { Transaction } from '../../../types';
import { formatCurrency } from '../../../utils/currency';

interface CalendarChartProps {
    transactions: Transaction[];
}

type ViewMode = 'number' | 'heatmap';

const CalendarChart: React.FC<CalendarChartProps> = ({ transactions }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [mode, setMode] = useState<ViewMode>('number');

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sunday
        return { daysInMonth, firstDayOfMonth };
    };

    const { daysInMonth, firstDayOfMonth } = getDaysInMonth(currentDate);

    // Group transactions by day
    const dailyData = useMemo(() => {
        const data: Record<number, { income: number; expense: number; net: number }> = {};

        transactions.forEach(t => {
            const tDate = new Date(t.date);
            if (
                tDate.getMonth() === currentDate.getMonth() &&
                tDate.getFullYear() === currentDate.getFullYear()
            ) {
                if (t.excludeFromReport) {
                    return;
                }

                const day = tDate.getDate();
                if (!data[day]) {
                    data[day] = { income: 0, expense: 0, net: 0 };
                }

                // Based on types.ts and useTransactions, Transaction has no 'type' field.
                // Logic based on amount: > 0 is Income, < 0 is Expense.
                if (t.amount > 0) {
                    data[day].income += t.amount;
                } else if (t.amount < 0) {
                    data[day].expense += t.amount;
                }

                // Net is sum of income (positive) and expense (negative)
                data[day].net = data[day].income + data[day].expense;
            }
        });
        return data;
    }, [transactions, currentDate, mode]);

    const maxAbsNet = useMemo(() => {
        let max = 0;
        // dailyData values are { income:number, expense:number, net:number }
        Object.values(dailyData).forEach((d: { net: number }) => {
            if (Math.abs(d.net) > max) max = Math.abs(d.net);
        });
        return max || 1; // Avoid division by zero
    }, [dailyData]);

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const renderCalendarCells = () => {
        const cells = [];
        const totalSlots = Math.ceil((daysInMonth + firstDayOfMonth) / 7) * 7;

        for (let i = 0; i < totalSlots; i++) {
            const dayNumber = i - firstDayOfMonth + 1;
            const isCurrentMonth = dayNumber > 0 && dayNumber <= daysInMonth;
            const data = isCurrentMonth ? dailyData[dayNumber] : null;

            let cellContent = null;

            if (isCurrentMonth) {
                if (mode === 'number') {
                    cellContent = (
                        <div className="flex flex-col gap-1 mt-1 text-xs">
                            {data?.income ? (
                                <span className="text-emerald-600 font-medium">+{formatCurrency(data.income)}</span>
                            ) : null}
                            {data?.expense ? (
                                <span className="text-rose-600 font-medium">{formatCurrency(data.expense)}</span> // expense is negative
                            ) : null}
                        </div>
                    );
                }
            }

            cells.push(
                <div
                    key={i}
                    className={`min-h-[100px] p-2 border border-slate-100 flex flex-col relative transition-all duration-300 ${isCurrentMonth ? 'hover:bg-slate-50' : 'bg-slate-50/50'}`}
                    style={mode === 'heatmap' && isCurrentMonth && data?.net ? {
                        backgroundColor: data.net > 0 ? `rgba(16, 185, 129, ${Math.min(Math.abs(data.net) / maxAbsNet * 0.9 + 0.2, 1)})` : `rgba(244, 63, 94, ${Math.min(Math.abs(data.net) / maxAbsNet * 0.9 + 0.2, 1)})`,
                        color: Math.abs(data.net) / maxAbsNet > 0.3 ? 'white' : 'inherit',
                        fontWeight: Math.abs(data.net) / maxAbsNet > 0.5 ? 'bold' : 'normal'
                    } : {}}
                >
                    {isCurrentMonth && (
                        <>
                            <span className={`font-semibold text-sm ${mode === 'heatmap' && data?.net && Math.abs(data.net) / maxAbsNet > 0.5 ? 'text-white/90' : 'text-slate-400'}`}>
                                {dayNumber}
                            </span>
                            {mode === 'number' ? cellContent : (
                                data?.net ? (
                                    <div className={`mt-auto text-xs font-bold ${Math.abs(data.net) / maxAbsNet > 0.5 ? 'text-white' : (data.net > 0 ? 'text-emerald-700' : 'text-rose-700')}`}>
                                        {data.net > 0 ? '+' : ''}{formatCurrency(data.net)}
                                    </div>
                                ) : null
                            )}
                        </>
                    )}
                </div>
            );
        }
        return cells;
    };

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-800">Financial Calendar</h3>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <div className="flex items-center gap-4">
                    <div className="flex items-center bg-slate-100 rounded-lg p-1">
                        <button
                            onClick={handlePrevMonth}
                            className="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all text-slate-500 hover:text-slate-900"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <div className="relative min-w-[140px] group cursor-pointer">
                            <span className="px-4 font-bold text-slate-700 block text-center group-hover:text-brand-600 transition-colors">
                                {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                            </span>
                            <input
                                type="month"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                value={`${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`}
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
                                        setCurrentDate(new Date(y, m - 1, 1));
                                    }
                                }}
                            />
                        </div>
                        <button
                            onClick={handleNextMonth}
                            className="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all text-slate-500 hover:text-slate-900"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
                    <button
                        onClick={() => setMode('number')}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${mode === 'number'
                            ? 'bg-white text-brand-600 shadow-sm'
                            : 'text-slate-500 hover:text-slate-900'
                            }`}
                    >
                        <CalendarIcon className="w-4 h-4" />
                        Numbers
                    </button>
                    <button
                        onClick={() => setMode('heatmap')}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${mode === 'heatmap'
                            ? 'bg-white text-brand-600 shadow-sm'
                            : 'text-slate-500 hover:text-slate-900'
                            }`}
                    >
                        <Activity className="w-4 h-4" />
                        Heatmap
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {weekDays.map(day => (
                    <div key={day} className="bg-slate-50 p-3 text-center text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {day}
                    </div>
                ))}
                {renderCalendarCells()}
            </div>
        </div>
    );
};

export default CalendarChart;
