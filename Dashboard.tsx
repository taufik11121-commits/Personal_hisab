
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { IncomeItem, ExpenseItem, LoanItem, SchoolExpense } from './types.ts';

interface DashboardProps {
  income: IncomeItem[];
  expenses: ExpenseItem[];
  loans: LoanItem[];
  school: SchoolExpense[];
}

const COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];

const Dashboard: React.FC<DashboardProps> = ({ income, expenses, loans, school }) => {
  const totalIncome = useMemo(() => income.reduce((sum, item) => sum + item.amount, 0), [income]);
  const totalExpenses = useMemo(() => expenses.reduce((sum, item) => sum + item.total, 0), [expenses]);
  const totalSchool = useMemo(() => school.reduce((sum, item) => sum + item.amount, 0), [school]);
  
  const netBalance = totalIncome - (totalExpenses + totalSchool);

  const categoryData = useMemo(() => {
    const categories: Record<string, number> = {};
    expenses.forEach(item => {
      categories[item.category] = (categories[item.category] || 0) + item.total;
    });
    if (totalSchool > 0) {
      categories['স্কুল খরচ'] = totalSchool;
    }
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [expenses, totalSchool]);

  const summaryData = [
    { name: 'মোট আয়', amount: totalIncome, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { name: 'বাজার ও অন্যান্য', amount: totalExpenses, color: 'text-rose-600', bg: 'bg-rose-50' },
    { name: 'স্কুল খরচ', amount: totalSchool, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { name: 'নিট ব্যালেন্স', amount: netBalance, color: netBalance >= 0 ? 'text-emerald-700' : 'text-rose-700', bg: netBalance >= 0 ? 'bg-emerald-100/50' : 'bg-rose-100/50' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryData.map((item, idx) => (
          <div key={idx} className={`p-6 rounded-3xl shadow-sm border border-slate-100 ${item.bg}`}>
            <p className="text-slate-500 font-bold mb-1">{item.name}</p>
            <h3 className={`text-2xl font-black ${item.color}`}>৳ {item.amount.toLocaleString('bn-BD')}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 h-[400px]">
          <h3 className="text-lg font-black mb-6 text-slate-700">ব্যয়ের বিভাজন (ক্যাটাগরি ভিত্তিক)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {categoryData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `৳ ${value.toLocaleString('bn-BD')}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-[400px]">
          <h3 className="text-lg font-black mb-6 text-slate-700">সাম্প্রতিক লেনদেন</h3>
          <div className="flex-1 overflow-y-auto space-y-3">
            {[...expenses, ...income, ...school]
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .slice(0, 10)
              .map((item, idx) => {
                const isIncome = 'source' in item;
                return (
                  <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800 text-sm">{isIncome ? item.source : ('item' in item ? item.item : item.type)}</span>
                      <span className="text-[10px] text-slate-400 font-bold">{new Date(item.date).toLocaleDateString('bn-BD')}</span>
                    </div>
                    <span className={`font-black text-sm ${isIncome ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {isIncome ? '+' : '-'} ৳ {('amount' in item ? item.amount : item.total).toLocaleString('bn-BD')}
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
