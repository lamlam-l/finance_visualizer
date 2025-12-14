import React from 'react';
import { CategoryData } from '../../../types';
import { formatCurrency } from '../../../utils/currency';
import { getCategoryStyle } from '../../../utils/categoryStyles';

interface CategoryListProps {
    data: CategoryData[];
    colors: string[];
    type: 'income' | 'expense';
}

const CategoryList: React.FC<CategoryListProps> = ({ data, colors, type }) => (
    <div className="space-y-3">
        <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2 ${type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
            {type === 'income' ? 'Income Sources' : 'Expense Categories'}
            <span className="ml-auto text-xs normal-case bg-white px-2 py-0.5 rounded-full text-slate-500 border border-slate-200">
                {data.length} Categories
            </span>
        </h4>
        {data.length === 0 && <div className="text-slate-400 italic text-sm text-center py-4">No data available</div>}
        {data.map((item, index) => {
            const style = getCategoryStyle(item.name);
            const Icon = style.icon;

            return (
                <div key={item.name} className="relative overflow-hidden rounded-lg bg-white border border-slate-200 group hover:border-slate-300 transition-colors">
                    <div
                        className={`absolute top-0 left-0 bottom-0 opacity-10`}
                        style={{
                            width: `${item.percentage}%`,
                            backgroundColor: colors[index % colors.length]
                        }}
                    />

                    <div className="relative z-10 p-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`p-1.5 rounded-md ${style.bgClass} ${style.colorClass} bg-opacity-70 flex-shrink-0`}>
                                <Icon className="w-4 h-4" />
                            </div>
                            <span className="font-medium text-slate-700 text-sm truncate max-w-[120px] sm:max-w-xs" title={item.name}>
                                {item.name}
                            </span>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-slate-800 text-sm">{formatCurrency(item.value)}</div>
                            <div className="text-xs text-slate-500">{item.percentage.toFixed(1)}%</div>
                        </div>
                    </div>
                </div>
            )
        })}
    </div>
);

export default React.memo(CategoryList);
