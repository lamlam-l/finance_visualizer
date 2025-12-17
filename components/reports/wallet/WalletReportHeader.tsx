import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface WalletReportHeaderProps {
    wallets: string[];
    selectedWallet: string | string[];
    onWalletChange: (wallet: string | string[]) => void;
}

const WalletReportHeader: React.FC<WalletReportHeaderProps> = ({ wallets, selectedWallet, onWalletChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const isWalletSelected = (wallet: string) => {
        if (selectedWallet === 'all') return true;
        if (Array.isArray(selectedWallet)) {
            return selectedWallet.includes('all') || selectedWallet.includes(wallet);
        }
        return selectedWallet === wallet;
    };

    const isAllSelected = selectedWallet === 'all' ||
        (Array.isArray(selectedWallet) && (selectedWallet.includes('all') || selectedWallet.length === wallets.length));

    const handleWalletClick = (wallet: string) => {
        let newSelection: string[] = [];

        if (selectedWallet === 'all') {

            newSelection = wallets.filter(w => w !== wallet);
        } else if (Array.isArray(selectedWallet)) {
            if (selectedWallet.includes('all')) {
                newSelection = wallets.filter(w => w !== wallet);
            } else if (selectedWallet.includes(wallet)) {
                newSelection = selectedWallet.filter(w => w !== wallet);
            } else {
                newSelection = [...selectedWallet, wallet];
            }
        } else {

            if (selectedWallet === wallet) {
                newSelection = [];
            } else {
                newSelection = [selectedWallet, wallet];
            }
        }

        if (newSelection.length === wallets.length) {
            onWalletChange('all');
        } else {
            onWalletChange(newSelection);
        }
    };

    const handleSelectAll = () => {
        if (isAllSelected) {
            onWalletChange([]);
        } else {
            onWalletChange('all');
        }
    };

    const getDisplayText = () => {
        if (isAllSelected) return 'All Wallets';
        if (Array.isArray(selectedWallet)) {
            if (selectedWallet.length === 0) return 'No Wallet Selected';
            if (selectedWallet.length === 1) return selectedWallet[0];
            return `${selectedWallet.length} Wallets`;
        }
        return selectedWallet;
    };

    return (
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 flex-wrap">
            <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                    Wallet Report
                </h1>
            </div>

            <div className="flex items-center gap-2">
                <span className="text-slate-500 text-sm font-medium">Wallet:</span>
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center justify-between gap-2 bg-slate-100 border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors px-3 py-1.5 min-w-[180px]"
                    >
                        <span className="truncate max-w-[200px]">{getDisplayText()}</span>
                        <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                        <div className="absolute right-0 top-full mt-1 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                            <div
                                className="px-3 py-2 hover:bg-slate-50 cursor-pointer flex items-center justify-between border-b border-slate-100"
                                onClick={handleSelectAll}
                            >
                                <span className="text-sm font-medium text-slate-900">All Wallets</span>
                                {isAllSelected && <Check className="w-4 h-4 text-brand-600" />}
                            </div>
                            <div className="max-h-[300px] overflow-y-auto py-1">
                                {wallets.map(wallet => {
                                    const selected = isWalletSelected(wallet);
                                    return (
                                        <div
                                            key={wallet}
                                            className="px-3 py-2 hover:bg-slate-50 cursor-pointer flex items-center justify-between transition-colors"
                                            onClick={() => handleWalletClick(wallet)}
                                        >
                                            <span className={`text-sm ${selected ? 'text-slate-900 font-medium' : 'text-slate-600'}`}>
                                                {wallet}
                                            </span>
                                            {selected && <Check className="w-4 h-4 text-brand-600" />}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WalletReportHeader;
