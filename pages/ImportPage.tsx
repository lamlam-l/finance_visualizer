import React, { useCallback, useState } from 'react';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle, X, ShieldCheck, AlertTriangle, Info, Loader2 } from 'lucide-react';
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

  const processFile = async (fileToProcess: File) => {
    setStatus('processing');
    setMessage('Parsing Excel file...');

    try {
      const transactions = await parseExcelFile(fileToProcess);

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

  const validateAndSetFile = (selectedFile: File) => {
    if (!selectedFile.name.match(/\.(xlsx|xls)$/)) {
      setStatus('error');
      setMessage('Please upload a valid Excel file (.xlsx or .xls)');
      return;
    }
    setFile(selectedFile);
    // Automatically process the file
    processFile(selectedFile);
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
        <h1 className="text-2xl font-bold text-slate-900">Import Data</h1>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-8 animate-in fade-in zoom-in duration-300">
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
      <div className="">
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

          {status === 'processing' && (
            <div className="flex items-center space-x-2 text-brand-600 bg-brand-50 p-4 rounded-lg border border-brand-100">
              <Loader2 className="w-5 h-5 flex-shrink-0 animate-spin" />
              <span className="text-sm font-medium">{message}</span>
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center space-x-2 text-rose-600 bg-rose-50 p-4 rounded-lg border border-rose-100">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">{message}</span>
            </div>
          )}

        </div>
      </div>



      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-1">Before You Start</h2>
          <p className="text-sm text-slate-500">Important information about data privacy and file format</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-emerald-50 border-l-4 border-emerald-500 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700 mt-0.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-emerald-900 mb-1">Privacy First</h4>
                <p className="text-sm text-emerald-800">
                  All data is stored locally in your browser. <strong>No financial information leaves your device.</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-amber-100 rounded-lg text-amber-700 mt-0.5">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-amber-900 mb-1">Data Overwrite</h4>
                <p className="text-sm text-amber-800">
                  Importing will <strong className="text-amber-900">replace all existing</strong> transactions in your dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Excel Format Requirements</h3>
              <p className="text-sm text-slate-500">Your file must include these exact column headers</p>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Column</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Description</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <code className="font-mono text-xs font-bold text-brand-700 bg-brand-50 px-2 py-1 rounded">Time</code>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      Format: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">yyyy-mm-dd HH:mm:ss</code>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-slate-500">2025-10-01 08:29:52</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <code className="font-mono text-xs font-bold text-brand-700 bg-brand-50 px-2 py-1 rounded">Amount</code>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      <span className="text-emerald-600 font-medium">Positive</span> for income, <span className="text-rose-600 font-medium">Negative</span> for expenses
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-slate-500">-50000</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <code className="font-mono text-xs font-bold text-brand-700 bg-brand-50 px-2 py-1 rounded">Currency</code>
                    </td>
                    <td className="px-4 py-3 text-slate-600">Currently supports VND only</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-slate-500">VND</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <code className="font-mono text-xs font-bold text-brand-700 bg-brand-50 px-2 py-1 rounded">Wallet</code>
                    </td>
                    <td className="px-4 py-3 text-slate-600">Source account or wallet name</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-slate-500">VCB Account</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <code className="font-mono text-xs font-bold text-brand-700 bg-brand-50 px-2 py-1 rounded">Category</code>
                    </td>
                    <td className="px-4 py-3 text-slate-600">Spending or income category</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-slate-500">Food & Beverage</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <code className="font-mono text-xs font-bold text-brand-700 bg-brand-50 px-2 py-1 rounded">Exclude From Report</code>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">1</code> to hide, <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">0</code> to include
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-slate-500">0</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <code className="font-mono text-xs font-bold text-brand-700 bg-brand-50 px-2 py-1 rounded">Event</code>
                    </td>
                    <td className="px-4 py-3 text-slate-600">Reserved for future use (leave empty)</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-slate-400 italic">(empty)</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <code className="font-mono text-xs font-bold text-brand-700 bg-brand-50 px-2 py-1 rounded">Note</code>
                    </td>
                    <td className="px-4 py-3 text-slate-600">Additional description or remarks</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-slate-500">Lunch with team</span>
                    </td>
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