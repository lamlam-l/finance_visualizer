import React from 'react';

interface TransactionBackgroundProps {
  isIncome: boolean;
}

const TransactionBackground: React.FC<TransactionBackgroundProps> = ({ isIncome }) => {
  if (isIncome) {
    return (
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.15]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="animate-pulse-slow">
          <defs>
            <pattern id="income-rich-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              {/* Floating Coin */}
              <circle cx="40" cy="40" r="12" fill="none" stroke="#10b981" strokeWidth="2" />
              <path d="M40 34 v12 M37 37 h6 M37 43 h6" stroke="#10b981" strokeWidth="1.5" />
              
              {/* Bill/Cash Shape */}
              <rect x="120" y="20" width="40" height="22" rx="2" fill="none" stroke="#059669" strokeWidth="1.5" transform="rotate(-15 140 31)" />
              <circle cx="140" cy="31" r="4" fill="#10b981" fillOpacity="0.3" />

              {/* Upward Arrow Mix */}
              <path d="M20 160 L40 140 M40 140 H30 M40 140 V150" stroke="#10b981" strokeWidth="2" fill="none" />
              <path d="M160 150 L175 135 M175 135 H168 M175 135 V142" stroke="#34d399" strokeWidth="1.5" fill="none" />

              {/* Sparkles */}
              <path d="M80 90 l2 2 m-2 0 l2 -2" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" className="animate-bounce" />
              <circle cx="180" cy="80" r="1.5" fill="#10b981" />
              <circle cx="100" cy="140" r="2" fill="#6ee7b7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#income-rich-pattern)" />
        </svg>
        {/* <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white"></div> */}
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.12]">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="expense-rich-pattern" x="0" y="0" width="180" height="180" patternUnits="userSpaceOnUse">
            {/* Receipt Shape */}
            <path d="M30 20 h30 v50 l-5 -3 l-5 3 l-5 -3 l-5 3 l-5 -3 l-5 3 V20" fill="none" stroke="#ef4444" strokeWidth="1.5" transform="rotate(10 45 45)" />
            <path d="M38 35 h14 M38 42 h14 M38 49 h8" stroke="#fca5a5" strokeWidth="1" transform="rotate(10 45 45)" />

            {/* Credit Card Silhouette */}
            <rect x="110" y="100" width="45" height="28" rx="3" fill="none" stroke="#64748b" strokeWidth="1.5" />
            <rect x="110" y="108" width="45" height="6" fill="#94a3b8" fillOpacity="0.2" />

            {/* Falling Bill (The 'Burned' look) */}
            <path d="M80 140 q10 -5 20 0 t20 0 v15 q-10 5 -20 0 t-20 0 z" fill="none" stroke="#f43f5e" strokeWidth="1" strokeDasharray="4 2" transform="rotate(45 100 147)" />

            {/* Downward Trends */}
            <path d="M20 120 L40 140 M40 140 V130 M40 140 H30" stroke="#f43f5e" strokeWidth="2" fill="none" />
            
            {/* Outflow Dots */}
            <circle cx="160" cy="40" r="2" fill="#ef4444" className="animate-pulse" />
            <circle cx="10" cy="170" r="1.5" fill="#94a3b8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#expense-rich-pattern)" />
      </svg>
      {/* <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white"></div> */}
    </div>
  );
};

export default TransactionBackground;