
import React, { useState, useMemo } from 'react';
import { Plus, Trash2, ShoppingCart, Home, Edit3, Calculator } from 'lucide-react';
import { ExpenseItem, CategoryType } from './types.ts';
import { PREFILLED_ITEMS, MONTHS_BN } from './constants.ts';

interface ExpenseModuleProps {
  data: ExpenseItem[];
  setData: React.Dispatch<React.SetStateAction<ExpenseItem[]>>;
}

const UNITS = [
  { label: 'কেজি (KG)', value: 'কেজি' },
  { label: 'গ্রাম (Gram)', value: 'গ্রাম' },
  { label: 'পিস (PCs)', value: 'পিস' },
  { label: 'লিটার (Ltr)', value: 'লিটার' },
  { label: 'মিলি (ML)', value: 'মিলি' },
];

const ExpenseModule: React.FC<ExpenseModuleProps> = ({ data, setData }) => {
  const [activeTab, setActiveTab] = useState<'ITEMS' | 'UTILITY'>('ITEMS');
  const [category, setCategory] = useState<CategoryType>(CategoryType.FISH);
  const [selectedItem, setSelectedItem] = useState('');
  const [customItem, setCustomItem] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState('কেজি');
  const [unitPrice, setUnitPrice] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [utilityMonth, setUtilityMonth] = useState(MONTHS_BN[new Date().getMonth()]);
  const [utilityType, setUtilityType] = useState(PREFILLED_ITEMS[CategoryType.UTILITY][0]);
  const [customUtility, setCustomUtility] = useState('');
  const [utilityAmount, setUtilityAmount] = useState('');

  const isOtherSelected = selectedItem === 'অন্যান্য';
  const isUtilityOtherSelected = utilityType === 'অন্যান্য';

  const calculatedTotal = useMemo(() => {
    const q = parseFloat(quantity) || 0;
    const p = parseFloat(unitPrice) || 0;
    if (unit === 'গ্রাম' || unit === 'মিলি') return (q / 1000) * p;
    return q * p;
  }, [quantity, unit, unitPrice]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const finalItem = isOtherSelected ? customItem : selectedItem;
    if (!finalItem || !unitPrice) return;
    setData([{ id: crypto.randomUUID(), category, item: finalItem, quantity: parseFloat(quantity), unit: unit, unitPrice: parseFloat(unitPrice), total: calculatedTotal, date }, ...data]);
    setSelectedItem(''); setCustomItem(''); setUnitPrice('');
  };

  const handleAddUtility = (e: React.FormEvent) => {
    e.preventDefault();
    const finalUtility = isUtilityOtherSelected ? customUtility : utilityType;
    if (!finalUtility || !utilityAmount) return;
    setData([{ id: crypto.randomUUID(), category: CategoryType.UTILITY, item: finalUtility, quantity: 1, unit: 'পিস', unitPrice: parseFloat(utilityAmount), total: parseFloat(utilityAmount), date, month: utilityMonth }, ...data]);
    setUtilityAmount(''); setCustomUtility('');
  };

  const removeItem = (id: string) => setData(data.filter(i => i.id !== id));
  const currentCategoryItems = useMemo(() => PREFILLED_ITEMS[category] || [], [category]);

  return (
    <div className="space-y-6 pb-24 md:pb-0">
      <div className="flex gap-2 p-1.5 bg-slate-200/50 rounded-2xl w-full sm:w-fit shadow-inner">
        <button onClick={() => setActiveTab('ITEMS')} className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'ITEMS' ? 'bg-white shadow-md text-emerald-600' : 'text-slate-600'}`}>বাজার খরচ</button>
        <button onClick={() => setActiveTab('UTILITY')} className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'UTILITY' ? 'bg-white shadow-md text-emerald-600' : 'text-slate-600'}`}>ইউটিলিটি ও ভাড়া</button>
      </div>

      {activeTab === 'ITEMS' ? (
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2"><Edit3 className="text-emerald-500" size={24} /> বাজার খরচ এন্ট্রি</h3>
          <form onSubmit={handleAddItem} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <select value={category} onChange={(e) => {setCategory(e.target.value as CategoryType); setSelectedItem('');}} className="w-full px-4 py-3 border-2 rounded-xl outline-none">
                {Object.values(CategoryType).filter(c => c !== CategoryType.INCOME && c !== CategoryType.LOAN && c !== CategoryType.SCHOOL && c !== CategoryType.UTILITY).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={selectedItem} onChange={(e) => setSelectedItem(e.target.value)} className="w-full px-4 py-3 border-2 rounded-xl outline-none">
                <option value="">বাছাই করুন</option>
                {currentCategoryItems.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
              <div className="flex"><input type="number" step="any" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-1/2 px-4 py-3 border-2 border-r-0 rounded-l-xl outline-none"/><select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-1/2 px-2 py-3 bg-slate-50 border-2 rounded-r-xl outline-none">{UNITS.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}</select></div>
              <input type="number" value={unitPrice} onChange={(e) => setUnitPrice(e.target.value)} className="w-full px-4 py-3 border-2 rounded-xl outline-none" placeholder="একক মূল্য"/>
              <div className="px-4 py-3 bg-emerald-50 text-emerald-800 border-2 border-emerald-200 rounded-xl font-black text-xl">৳ {calculatedTotal.toLocaleString('bn-BD')}</div>
            </div>
            {isOtherSelected && <input type="text" value={customItem} onChange={(e) => setCustomItem(e.target.value)} placeholder="নাম লিখুন" className="w-full px-4 py-3 border-2 rounded-xl mt-2"/>}
            <div className="flex justify-between items-end gap-6 pt-6 border-t"><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-4 py-3 border-2 rounded-xl"/><button type="submit" className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-emerald-700 transition-all">যোগ করুন</button></div>
          </form>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-6">ইউটিলিটি ও ভাড়া</h3>
          <form onSubmit={handleAddUtility} className="space-y-6"><div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <select value={utilityType} onChange={(e) => setUtilityType(e.target.value)} className="w-full px-4 py-3 border-2 rounded-xl">{PREFILLED_ITEMS[CategoryType.UTILITY].map(u => <option key={u} value={u}>{u}</option>)}</select>
            <select value={utilityMonth} onChange={(e) => setUtilityMonth(e.target.value)} className="w-full px-4 py-3 border-2 rounded-xl">{MONTHS_BN.map(m => <option key={m} value={m}>{m}</option>)}</select>
            <input type="number" value={utilityAmount} onChange={(e) => setUtilityAmount(e.target.value)} className="w-full px-4 py-3 border-2 rounded-xl" placeholder="টাকা"/>
          </div><button type="submit" className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black text-lg w-full sm:w-auto">সেভ করুন</button></form>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-left">
        <thead className="bg-slate-50 border-b"><tr><th className="px-6 py-4 text-xs font-black text-slate-500 uppercase">তারিখ/মাস</th><th className="px-6 py-4 text-xs font-black text-slate-500 uppercase">আইটেম</th><th className="px-6 py-4 text-xs font-black text-slate-500 uppercase text-right">পরিমাণ</th><th className="px-6 py-4 text-xs font-black text-slate-500 uppercase text-right">টাকা</th><th className="px-6 py-4 text-center">অ্যাকশন</th></tr></thead>
        <tbody className="divide-y divide-slate-50">{data.map((item) => (<tr key={item.id} className="hover:bg-slate-50"><td className="px-6 py-4 text-sm font-bold text-slate-500">{item.month || new Date(item.date).toLocaleDateString('bn-BD')}</td><td className="px-6 py-4 text-sm font-black text-slate-800">{item.item}</td><td className="px-6 py-4 text-sm text-right font-black">{item.quantity} {item.unit}</td><td className="px-6 py-4 text-sm font-black text-slate-900 text-right">৳ {item.total.toLocaleString('bn-BD')}</td><td className="px-6 py-4 text-center"><button onClick={() => removeItem(item.id)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl"><Trash2 size={18}/></button></td></tr>))}</tbody>
      </table></div></div>
    </div>
  );
};

export default ExpenseModule;
