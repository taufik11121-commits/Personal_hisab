
import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { IncomeItem } from './types.ts';

interface IncomeModuleProps {
  data: IncomeItem[];
  setData: React.Dispatch<React.SetStateAction<IncomeItem[]>>;
}

const IncomeModule: React.FC<IncomeModuleProps> = ({ data, setData }) => {
  const [source, setSource] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!source || !amount) return;
    
    const newItem: IncomeItem = {
      id: crypto.randomUUID(),
      source,
      amount: parseFloat(amount),
      date
    };
    
    setData([newItem, ...data]);
    setSource('');
    setAmount('');
  };

  const removeIncome = (id: string) => {
    setData(data.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold mb-4 text-slate-800">নতুন আয় যুক্ত করুন</h3>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm font-bold text-slate-600 mb-1">আয়ের উৎস</label>
            <input 
              type="text" 
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" 
              placeholder="যেমন: বেতন, ব্যবসা"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-600 mb-1">পরিমাণ (টাকা)</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold" 
              placeholder="0.00"
            />
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-sm font-bold text-slate-600 mb-1">তারিখ</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" 
              />
            </div>
            <button 
              type="submit"
              className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-emerald-700 transition-colors flex items-center gap-2 h-10 shadow-md"
            >
              <Plus size={20} /> যোগ করুন
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase">তারিখ</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase">আয়ের উৎস</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase text-right">পরিমাণ</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase text-center">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-400 font-bold">কোনো তথ্য নেই</td>
                </tr>
              ) : (
                data.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-slate-600">{new Date(item.date).toLocaleDateString('bn-BD')}</td>
                    <td className="px-6 py-4 text-sm font-black text-slate-800">{item.source}</td>
                    <td className="px-6 py-4 text-sm font-black text-emerald-600 text-right">৳ {item.amount.toLocaleString('bn-BD')}</td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => removeIncome(item.id)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default IncomeModule;
