import * as XLSX from 'xlsx';
import { RawExcelRow, Transaction } from '../types';

const mapRowToTransaction = (row: RawExcelRow): Transaction => {
  let dateStr = new Date().toISOString();
  
  if (row.Time instanceof Date) {
    dateStr = row.Time.toISOString();
  } else if (typeof row.Time === 'string') {
     const parsedDate = new Date(row.Time);
     if (!isNaN(parsedDate.getTime())) {
       dateStr = parsedDate.toISOString();
     }
  }

  return {
    date: dateStr,
    amount: Number(row.Amount) || 0,
    currency: String(row.Currency || 'VND'),
    wallet: String(row.Wallet || ''),
    category: String(row.Category || 'Uncategorized'),
    excludeFromReport: row['Exclude From Report'] === 1 || row['Exclude From Report'] === true,
    event: String(row.Event || ''),
    note: String(row.Note || '')
  };
};

export const parseExcelFile = async (file: File): Promise<Transaction[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        if (!data) throw new Error("File is empty");

        const workbook = XLSX.read(data, { type: 'binary', cellDates: true });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];

        const jsonData = XLSX.utils.sheet_to_json<RawExcelRow>(sheet);
        const transactions = jsonData.map(mapRowToTransaction);

        resolve(transactions);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = (error) => reject(error);
    reader.readAsBinaryString(file);
  });
};