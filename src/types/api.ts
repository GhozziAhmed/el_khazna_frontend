export interface User {
  id: number;
  email: string;
  username: string;
}

export interface AuthResponse {
  token: string;
}

export type AccountType = "Bank" | "Cash" | "Credit Card";
export type CategoryType = "INCOME" | "EXPENSE";

export interface Account {
  id: number;
  name: string;
  type: AccountType;
  currency_code: string;
  initial_balance: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  user_id: number;
  name: string;
  type: CategoryType;
  icon: string;
  currency_code: string;
  initial_balance: number;
  created_at: string;
  updated_at: string;
}

export interface CategoryResponse {
  id: number;
  name: string;
  type: CategoryType;
  icon: string;
  created_at: string;
}

export interface CategoryArray {
  categories : CategoryResponse[]
}

export interface CategorySummary {
  defaultCategories : CategoryResponse[],
  userCategories : CategoryResponse[],
  incomeCategories : CategoryResponse[]
  expenseCategories : CategoryResponse[]
}

export interface Transaction {
  id: number;
  account_id: number;
  category_id: number;
  date: string;
  amount: number;
  currency_code: string;
  tnd_amount: number;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface Budget {
  id: number;
  category_id: number;
  amount: number;
  start_date: string;
  end_date: string;
  created_at: string;
}

export interface BudgetReport {
  budget_id: number;
  category: number;
  targetAmount: number;
  spentAmount: number;
  remainingAmount: number;
  percentageUsed: number;
  status: "On Track" | "Over Budget";
}

export interface FlowSummary {
  income: number;
  expense: number;
  net_flow: number;
}

export interface CategoryBreakdownItem {
  category: string;
  spent: number;
}

export interface StatsSummary {
  date_range: {
    start_date: string;
    end_date: string;
  };
  net_worth: string;
  flow_summary: FlowSummary;
  category_breakdown: CategoryBreakdownItem[];
}

export interface Currency {
  code: string;
  exchange_rate: number;
  last_updated: string;
}
