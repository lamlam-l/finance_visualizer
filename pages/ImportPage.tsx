import React, { useCallback, useState } from 'react';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle, X, ShieldCheck, AlertTriangle, Info } from 'lucide-react';
import Button from '../components/Button';
import { parseExcelFile } from '../services/excelParser';
import { dbService } from '../services/db';

const ImportPage: React.FC = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');
  const [stats, setStats] = useState<{ count: number } | null>(null);

  const handleDrag = useCallback((e: React.DragEvent, dragging: boolean) => {
    e.preventDefault();
    setIsDragging(dragging);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile: File) => {
    if (!selectedFile.name.match(/\.(xlsx|xls)$/)) {
      setStatus('error');
      setMessage('Please upload a valid Excel file (.xlsx or .xls)');
      return;
    }
    setFile(selectedFile);
    setStatus('idle');
    setMessage('');
    setStats(null);
  };

  const handleImport = async () => {
    if (!file) return;

    setStatus('processing');
    setMessage('Parsing Excel file...');

    try {
      const transactions = await parseExcelFile(file);
      
      if (transactions.length === 0) {
        throw new Error('No valid transactions found in the file.');
      }

      setMessage(`Saving ${transactions.length} transactions to database...`);
      await dbService.clearAndSaveTransactions(transactions);

      setStatus('success');
      setStats({ count: transactions.length });
      setMessage('Successfully imported data!');
    } catch (error: any) {
      console.error('Import failed', error);
      setStatus('error');
      setMessage(error.message || 'An unexpected error occurred during import.');
    }
  };

  const reset = () => {
    setFile(null);
    setStatus('idle');
    setMessage('');
    setStats(null);
  };

  if (status === 'success') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-slate-900 text-center">Import Data</h1>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-8 text-center animate-in fade-in zoom-in duration-300">
            <div className="mx-auto bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <h4 className="text-xl font-bold text-emerald-900 mb-2">Import Complete!</h4>
            <p className="text-emerald-700 mb-6">
              Successfully processed and stored <strong>{stats?.count}</strong> transactions locally.
            </p>
            <Button onClick={reset} variant="outline">Import Another File</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">Import Data</h1>
        <p className="text-slate-500 mt-1">Upload your transaction history Excel file to visualize your finances.</p>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <div className="space-y-6">
          {!file ? (
            <label 
              onDragOver={(e) => handleDrag(e, true)}
              onDragLeave={(e) => handleDrag(e, false)}
              onDrop={handleDrop}
              className={`
                border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer transition-all duration-200
                ${isDragging ? 'border-brand-500 bg-brand-50' : 'border-slate-300 hover:border-brand-400 hover:bg-slate-50'}
              `}
            >
              <input type="file" className="hidden" accept=".xlsx, .xls" onChange={handleFileSelect} />
              <div className={`p-4 rounded-full mb-4 ${isDragging ? 'bg-brand-100' : 'bg-slate-100'}`}>
                <Upload className={`w-8 h-8 ${isDragging ? 'text-brand-600' : 'text-slate-400'}`} />
              </div>
              <p className="text-lg font-medium text-slate-700 mb-1">Click to upload or drag and drop</p>
              <p className="text-slate-500 text-sm">Excel files (.xlsx) only</p>
            </label>
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <FileSpreadsheet className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">{file.name}</p>
                  <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <button 
                onClick={reset}
                className="text-slate-400 hover:text-rose-500 transition-colors p-2"
                disabled={status === 'processing'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center space-x-2 text-rose-600 bg-rose-50 p-4 rounded-lg border border-rose-100">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">{message}</span>
            </div>
          )}

          <div className="flex justify-end pt-2">
              <Button 
              onClick={handleImport} 
              disabled={!file || status === 'processing'}
              isLoading={status === 'processing'}
              className="w-full sm:w-auto"
              >
                {status === 'processing' ? message : 'Process Import'}
              </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Important Notes */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
             <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                    <Info className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">Important Information</h3>
                    <p className="text-xs text-slate-500">Read before uploading</p>
                </div>
            </div>
            <div className="p-6 space-y-4 text-sm text-slate-600">
                <div className="flex gap-4 items-start">
                    <div className="mt-1">
                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                        <span className="font-bold text-slate-800 block mb-1">Privacy First</span>
                        <p>Your data is stored locally in your browser's IndexedDB. No financial data is ever sent to a server.</p>
                    </div>
                </div>
                <div className="flex gap-4 items-start">
                     <div className="mt-1">
                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                        <span className="font-bold text-slate-800 block mb-1">Data Overwrite</span>
                        <p>Importing a new Excel file will <span className="font-bold text-amber-700">replace</span> all existing transactions currently in the dashboard.</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Excel Format Guide */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
                    <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">Excel Format Guide</h3>
                    <p className="text-xs text-slate-500">Required columns and structure</p>
                </div>
            </div>
            
            <div className="p-6">
                <p className="text-sm text-slate-600 mb-6">
                    The Excel file must have a header row with exact column names. The order of columns does not matter, but the names must match the following specification.
                </p>
                
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                            <tr>
                                <th className="px-4 py-3 w-1/4">Column Header</th>
                                <th className="px-4 py-3">Format / Description</th>
                                <th className="px-4 py-3 w-1/4">Example</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            <tr className="hover:bg-slate-50/50">
                                <td className="px-4 py-3 font-mono text-xs font-bold text-brand-700">Time</td>
                                <td className="px-4 py-3 text-slate-600">
                                    Date and time string in <code className="bg-slate-100 px-1 py-0.5 rounded border border-slate-200">yyyy-mm-dd HH:mm:ss</code> format.
                                </td>
                                <td className="px-4 py-3 text-slate-500 font-mono text-xs">2025-10-01 08:29:52</td>
                            </tr>
                            <tr className="hover:bg-slate-50/50">
                                <td className="px-4 py-3 font-mono text-xs font-bold text-brand-700">Amount</td>
                                <td className="px-4 py-3 text-slate-600">
                                    Numerical value. <span className="text-emerald-600 font-medium">Positive</span> for income, <span className="text-rose-600 font-medium">Negative</span> for expenses.
                                </td>
                                <td className="px-4 py-3 text-slate-500 font-mono text-xs">-50000</td>
                            </tr>
                            <tr className="hover:bg-slate-50/50">
                                <td className="px-4 py-3 font-mono text-xs font-bold text-brand-700">Currency</td>
                                <td className="px-4 py-3 text-slate-600">
                                    The currency code. Currently supports only VND.
                                </td>
                                <td className="px-4 py-3 text-slate-500 font-mono text-xs">VND</td>
                            </tr>
                            <tr className="hover:bg-slate-50/50">
                                <td className="px-4 py-3 font-mono text-xs font-bold text-brand-700">Wallet</td>
                                <td className="px-4 py-3 text-slate-600">
                                    Name of the source account or wallet.
                                </td>
                                <td className="px-4 py-3 text-slate-500 font-mono text-xs">VCB Account</td>
                            </tr>
                            <tr className="hover:bg-slate-50/50">
                                <td className="px-4 py-3 font-mono text-xs font-bold text-brand-700">Category</td>
                                <td className="px-4 py-3 text-slate-600">
                                    The spending or income category.
                                </td>
                                <td className="px-4 py-3 text-slate-500 font-mono text-xs">Food & Beverage</td>
                            </tr>
                            <tr className="hover:bg-slate-50/50">
                                <td className="px-4 py-3 font-mono text-xs font-bold text-brand-700">Exclude From Report</td>
                                <td className="px-4 py-3 text-slate-600">
                                    <code className="bg-slate-100 px-1 py-0.5 rounded border border-slate-200">1</code> to hide from charts/stats. <code className="bg-slate-100 px-1 py-0.5 rounded border border-slate-200">0</code> to include.
                                </td>
                                <td className="px-4 py-3 text-slate-500 font-mono text-xs">0</td>
                            </tr>
                            <tr className="hover:bg-slate-50/50">
                                <td className="px-4 py-3 font-mono text-xs font-bold text-brand-700">Event</td>
                                <td className="px-4 py-3 text-slate-600">
                                    Reserved for future use. Keep header, leave cells empty.
                                </td>
                                <td className="px-4 py-3 text-slate-500 font-mono text-xs italic">(empty)</td>
                            </tr>
                            <tr className="hover:bg-slate-50/50">
                                <td className="px-4 py-3 font-mono text-xs font-bold text-brand-700">Note</td>
                                <td className="px-4 py-3 text-slate-600">
                                    Any additional description or remarks.
                                </td>
                                <td className="px-4 py-3 text-slate-500 font-mono text-xs">Lunch with team</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ImportPage;