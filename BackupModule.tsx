
import React, { useRef } from 'react';
import { Download, Upload } from 'lucide-react';
import { IncomeItem, ExpenseItem, LoanItem, SchoolExpense } from './types.ts';

interface BackupModuleProps {
  income: IncomeItem[];
  expenses: ExpenseItem[];
  loans: LoanItem[];
  school: SchoolExpense[];
  onImport: (data: any) => void;
}

const BackupModule: React.FC<BackupModuleProps> = ({ income, expenses, loans, school, onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const data = { income, expenses, loans, school, exportedAt: new Date().toISOString(), app: 'BaktigotoHisab' };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url;
    a.download = `ব্যক্তিগত_হিসাব_ব্যাকআপ.json`; a.click(); URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json.app === 'BaktigotoHisab' && confirm('ডেটা রিস্টোর করবেন?')) { onImport(json); alert('সফল হয়েছে।'); }
      } catch (err) { alert('ভুল ফাইল।'); }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-3xl text-center border">
        <h3 className="text-2xl font-bold mb-4">ব্যাকআপ ও রিস্টোর</h3>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={handleExport} className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 justify-center"><Download size={20}/> ডাউনলোড</button>
          <button onClick={() => fileInputRef.current?.click()} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 justify-center"><Upload size={20}/> আপলোড</button>
        </div>
        <input type="file" ref={fileInputRef} onChange={handleImport} className="hidden" accept=".json" />
      </div>
    </div>
  );
};

export default BackupModule;
