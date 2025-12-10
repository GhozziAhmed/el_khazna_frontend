import { create } from 'zustand';
// import axiosInstance from '../api/axiosInstance';
import * as dataService from '../api/dataService';
import type { Account, Category, Currency, Budget } from '../types/api';
import type { DataStore } from '../types/store';

export const useDataStore = create<DataStore>((set) => ({
  // --- STATE ---
  accounts: [],
  categories: [],
  currencies: [],
  budgets: [],
  isLoading: false,
  error: null,

  // --- ACTIONS ---

  fetchInitialData: async () => {
    set({ isLoading: true, error: null });
    try {
      const [accountsRes, categoriesRes, currenciesRes, budgetsRes] = await Promise.all([
        dataService.fetchAccounts(),
        dataService.fetchCategories(),
        dataService.fetchCurrencies(),
        dataService.fetchBudgets(),
      ]);

      set({
        accounts: accountsRes ?? [],
        categories: categoriesRes ?? [],
        currencies: currenciesRes ?? [],
        budgets: budgetsRes ?? [],
        isLoading: false,
      });
    } catch (error) {
      console.error('Error fetching initial data:', error);
      set({ isLoading: false, error: 'Failed to load core application data.' });
    }
  },

  setAccounts: (accounts: Account[]) => set({ accounts }),
  setCategories: (categories: Category[]) => set({ categories }),
  setCurrencies: (currencies: Currency[]) => set({ currencies }),
  setBudgets: (budgets: Budget[]) => set({ budgets }),

  setIsLoading: (isLoading: boolean) => set({ isLoading }),
  setError: (error: string | null) => set({ error }),

  // Account actions
  addAccount: (account: Account) =>
    set((state) => ({ accounts: [...state.accounts, account] })),

  updateAccount: (updatedAccount: Account) =>
    set((state) => ({
      accounts: state.accounts.map((acc) =>
        acc.id === updatedAccount.id ? updatedAccount : acc
      ),
    })),

  deleteAccount: (accountId: number) =>
    set((state) => ({
      accounts: state.accounts.filter((acc) => acc.id !== accountId),
    })),

  // Category actions
  addCategory: (category: Category) =>
    set((state) => ({ categories: [...state.categories, category] })),

  updateCategory: (updatedCategory: Category) =>
    set((state) => ({
      categories: state.categories.map((cat) =>
        cat.id === updatedCategory.id ? updatedCategory : cat
      ),
    })),

  deleteCategory: (categoryId: number) =>
    set((state) => ({
      categories: state.categories.filter((cat) => cat.id !== categoryId),
    })),

  // Budget actions
  addBudget: (budget: Budget) =>
    set((state) => ({ budgets: [...state.budgets, budget] })),

  updateBudget: (updatedBudget: Budget) =>
    set((state) => ({
      budgets: state.budgets.map((b) =>
        b.id === updatedBudget.id ? updatedBudget : b
      ),
    })),

  deleteBudget: (budgetId: number) =>
    set((state) => ({
      budgets: state.budgets.filter((b) => b.id !== budgetId),
    })),
}));