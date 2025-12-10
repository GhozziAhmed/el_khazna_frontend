// src/types/store.ts

import type {
  Account,
  Category,
  Currency,
  Budget,
  Transaction,
} from "./api"; // Assuming you define ICurrency

interface DataState {
  // Data Arrays
  accounts: Account[];
  categories: Category[];
  currencies: Currency[];
  budgets: Budget[];

  // Control States
  isLoading: boolean;
  error: string | null;
}

interface DataActions {
  // Actions to fetch and set data
  fetchInitialData: () => Promise<void>;
  setAccounts: (accounts: Account[]) => void;
  setCategories: (categories: Category[]) => void;
  setCurrencies: (currencies: Currency[]) => void;
  setBudgets: (budgets: Budget[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  // Account Actions
  addAccount: (account: Account) => void;
  updateAccount: (updatedAccount: Account) => void;
  deleteAccount: (accountId: number) => void;
  // Category Actions
  addCategory: (category: Category) => void;
  updateCategory: (updatedCategory: Category) => void;
  deleteCategory: (categoryId: number) => void;
  // Budget Actions
  addBudget: (budget: Budget) => void;
  updateBudget: (updatedBudget: Budget) => void;
  deleteBudget: (budgetId: number) => void;
}

export type DataStore = DataState & DataActions;


interface TransactionState {
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
}

interface TransactionActions {
  fetchTransactions: (limit?: number) => Promise<void>;
  setTransactions: (transactions: Transaction[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (updatedTransaction: Transaction) => void;
  deleteTransaction: (transactionId: number) => void;
}

export type TransactionStore = TransactionState & TransactionActions;