
export enum CategoryType {
  FISH = 'মাছ',
  MEAT = 'গোশত',
  VEGETABLES = 'কাঁচা বাজার',
  GROCERY = 'মুদির মাল',
  CROCKERIES = 'ক্রোকারিজ',
  UTILITY = 'ইউটিলিটি ও ভাড়া',
  SCHOOL = 'তাহসিনের স্কুলের খরচ',
  INCOME = 'আয়',
  LOAN = 'ব্যক্তিগত ঋণ'
}

export interface ExpenseItem {
  id: string;
  category: CategoryType;
  item: string;
  quantity: number;
  unit: string; // কেজি, গ্রাম, পিস, লিটার, মিলি
  unitPrice: number;
  total: number;
  date: string;
  month?: string; // For utility/rent
}

export interface IncomeItem {
  id: string;
  source: string;
  amount: number;
  date: string;
}

export interface LoanItem {
  id: string;
  person: string;
  amount: number;
  type: 'দিয়েছি' | 'নিয়েছি';
  date: string;
  status: 'বাকি' | 'পরিশোধিত';
}

export interface SchoolExpense {
  id: string;
  type: string; // "Monthly Fee" or other
  month?: string;
  amount: number;
  date: string;
  description: string;
}

export type ViewType = 'DASHBOARD' | 'INCOME' | 'EXPENSE' | 'LOAN' | 'SCHOOL' | 'BACKUP';
