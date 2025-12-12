
import React from 'react';

export const WalletSVG = () => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <defs>
            <linearGradient id="walletGradient" x1="2" y1="5" x2="22" y2="19" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="cardGradient" x1="4" y1="8" x2="16" y2="8" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
        </defs>
        {/* Card peeking out */}
        <path d="M4 8C4 6.89543 4.89543 6 6 6H18C19.1046 6 20 6.89543 20 8V10H4V8Z" fill="url(#cardGradient)" opacity="0.8" />
        {/* Back wallet body */}
        <rect x="2" y="9" width="20" height="12" rx="3" fill="url(#walletGradient)" />
        {/* Front flap details */}
        <path d="M2 12C2 10.3431 3.34315 9 5 9H19C20.6569 9 22 10.3431 22 12V18C22 19.6569 20.6569 21 19 21H5C3.34315 21 2 19.6569 2 18V12Z" fill="url(#walletGradient)" fillOpacity="0.9" />
        <rect x="14" y="13" width="6" height="4" rx="1" fill="#e2e8f0" fillOpacity="0.3" />
        <circle cx="17" cy="15" r="1" fill="#f8fafc" />
    </svg>
);

export const TimeSVG = () => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <defs>
            <linearGradient id="clockGradient" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" stroke="url(#clockGradient)" strokeWidth="2" fill="none" />
        {/* Hour markers */}
        <path d="M12 4V6M12 18V20M20 12H18M6 12H4" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
        {/* Hands */}
        <path d="M12 12L12 7" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 12L15 15" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        {/* Center dot */}
        <circle cx="12" cy="12" r="1.5" fill="#475569" />
    </svg>
);

export const TrendSVG = ({ isIncome }: { isIncome: boolean }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <defs>
            <linearGradient id="trendIncomeGrad" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="trendExpenseGrad" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f87171" />
                <stop offset="100%" stopColor="#dc2626" />
            </linearGradient>
            <linearGradient id="trendBgIncome" x1="12" y1="0" x2="12" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ecfdf5" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#d1fae5" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="trendBgExpense" x1="12" y1="0" x2="12" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fef2f2" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#fee2e2" stopOpacity="0.5" />
            </linearGradient>
        </defs>

        {/* Background Circle */}
        <circle
            cx="12"
            cy="12"
            r="10"
            fill={isIncome ? "url(#trendBgIncome)" : "url(#trendBgExpense)"}
            stroke={isIncome ? "url(#trendIncomeGrad)" : "url(#trendExpenseGrad)"}
            strokeWidth="1.5"
            strokeOpacity="0.2"
        />

        {isIncome ? (
            // Up Arrow
            <g transform="translate(6, 6)">
                <path
                    d="M6 13V1M6 1L1 6M6 1L11 6"
                    stroke="url(#trendIncomeGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
        ) : (
            // Down Arrow
            <g transform="translate(6, 5)">
                <path
                    d="M6 1V13M6 13L1 8M6 13L11 8"
                    stroke="url(#trendExpenseGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
        )}
    </svg>
);

export const ReportStatusSVG = ({ isExcluded }: { isExcluded: boolean }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <defs>
            <linearGradient id="docGradient" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
        </defs>
        {/* Document Shape */}
        <path d="M6 2C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2H6Z" fill="url(#docGradient)" />
        <path d="M14 2V8H20" fill="#94a3b8" fillOpacity="0.2" />

        {isExcluded ? (
            <g transform="translate(8, 10)">
                <path d="M2 2L6 6M6 2L2 6" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
            </g>
        ) : (
            <g transform="translate(7, 10)">
                <path d="M1.5 4.5L3.5 6.5L8.5 1.5" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
        )}
    </svg>
);
