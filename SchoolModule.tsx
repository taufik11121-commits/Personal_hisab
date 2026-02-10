
import React, { useState } from 'react';
import { Plus, Trash2, GraduationCap } from 'lucide-react';
import { SchoolExpense } from './types.ts';
import { MONTHS_BN, SCHOOL_ITEMS } from './constants.ts';

interface SchoolModuleProps {
  data: SchoolExpense[];
  setData: React.Dispatch<React.SetStateAction<SchoolExpense[]>>;
}

const SchoolModule: React.FC<SchoolModuleProps> = ({ data, setData }) => {
  const [expenseType, setExpenseType] = useState('মাসিক বেতন');
  const [amount, setAmount] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(MONTHS_BN[new Date().getMonth()]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;
    setData([{ id: crypto.randomUUID(), type: expenseType, month: expenseType === 'মাসিক বেতন' ? selectedMonth : undefined, amount: parseFloat(amount), date, description: '' }, ...data]);
    setAmount('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-emerald-600"><GraduationCap/> স্কুলের খরচ</h3>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <select value={expenseType} onChange={(e) => setExpenseType(e.target.value)} className="px-4 py-2 border rounded-lg">
            {SCHOOL_ITEMS.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
          {expenseType === 'মাসিক বেতন' && (
            <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} className="px-4 py-2 border rounded-lg">
              {MONTHS_BN.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          )}
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="px-4 py-2 border rounded-lg font-bold" placeholder="টাকা" />
          <button type="submit" className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold"><Plus size={20}/> যোগ করুন</button>
        </form>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4 font-bold text-sm">তারিখ</th>
              <th className="px-6 py-4 font-bold text-sm">ধরন</th>
              <th className="px-6 py-4 font-bold text-sm">মাস</th>
              <th className="px-6 py-4 font-bold text-sm text-right">টাকা</th>
              <th className="px-6 py-4 text-center">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                <td className="px-6 py-4 text-sm">{new Date(item.date).toLocaleDateString('bn-BD')}</td>
                <td className="px-6 py-4 text-sm font-bold text-emerald-800">{item.type}</td>
                <td className="px-6 py-4 text-sm">{item.month || '—'}</td>
                <td className="px-6 py-4 text-sm font-bold text-right">৳ {item.amount.toLocaleString('bn-BD')}</td>
                <td className="px-6 py-4 text-center">
                  <button onClick={() => setData(data.filter(i => i.id !== item.id))} className="text-rose-500"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SchoolModule;
