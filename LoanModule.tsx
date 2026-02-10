
import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle, Clock } from 'lucide-react';
import { LoanItem } from './types.ts';

interface LoanModuleProps {
  data: LoanItem[];
  setData: React.Dispatch<React.SetStateAction<LoanItem[]>>;
}

const LoanModule: React.FC<LoanModuleProps> = ({ data, setData }) => {
  const [person, setPerson] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'দিয়েছি' | 'নিয়েছি'>('নিয়েছি');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!person || !amount) return;
    setData([{ id: crypto.randomUUID(), person, amount: parseFloat(amount), type, date, status: 'বাকি' }, ...data]);
    setPerson(''); setAmount('');
  };

  const removeLoan = (id: string) => setData(data.filter(item => item.id !== id));
  const toggleStatus = (id: string) => setData(data.map(item => item.id === id ? { ...item, status: item.status === 'বাকি' ? 'পরিশোধিত' : 'বাকি' } : item));

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold mb-4">ব্যক্তিগত ঋণের হিসাব</h3>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <input type="text" value={person} onChange={(e) => setPerson(e.target.value)} className="px-4 py-2 border rounded-lg" placeholder="নাম" />
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="px-4 py-2 border rounded-lg font-bold" placeholder="টাকা" />
          <select value={type} onChange={(e) => setType(e.target.value as 'দিয়েছি' | 'নিয়েছি')} className="px-4 py-2 border rounded-lg">
            <option value="নিয়েছি">নিয়েছি</option>
            <option value="দিয়েছি">দিয়েছি</option>
          </select>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-4 py-2 border rounded-lg" />
          <button type="submit" className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2"><Plus size={20} /> যোগ করুন</button>
        </form>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4 text-sm font-bold">তারিখ</th>
              <th className="px-6 py-4 text-sm font-bold">নাম</th>
              <th className="px-6 py-4 text-sm font-bold text-right">টাকা</th>
              <th className="px-6 py-4 text-sm font-bold text-center">অবস্থা</th>
              <th className="px-6 py-4 text-sm font-bold text-center">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id} className="border-b">
                <td className="px-6 py-4 text-sm">{new Date(item.date).toLocaleDateString('bn-BD')}</td>
                <td className="px-6 py-4 text-sm font-bold">{item.person} ({item.type})</td>
                <td className="px-6 py-4 text-sm font-bold text-right">৳ {item.amount.toLocaleString('bn-BD')}</td>
                <td className="px-6 py-4 text-center">
                  <button onClick={() => toggleStatus(item.id)} className={`px-3 py-1 rounded-full text-xs font-bold border ${item.status === 'পরিশোধিত' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50'}`}>
                    {item.status}
                  </button>
                </td>
                <td className="px-6 py-4 text-center"><button onClick={() => removeLoan(item.id)} className="text-rose-500"><Trash2 size={18}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LoanModule;
