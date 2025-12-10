import { create } from 'zustand';
import axiosInstance from '../api/axiosInstance';
import type { Transaction } from '../types/api';
import type { TransactionStore } from '../types/store';

export const useTransactionStore = create<TransactionStore>((set) => ({
  // state
  transactions: [],
  isLoading: false,
  error: null,

  // actions
  fetchTransactions: async (limit) => {
    set({ isLoading: true, error: null });
    try {
      const res = await axiosInstance.get<Transaction[]>(`/transactions/me${limit ? `?limit=${limit}` : ''}`);
      set({ transactions: res.data ?? [], isLoading: false });
    } catch (err) {
      console.error('fetchTransactions error:', err);
      set({ isLoading: false, error: 'Failed to fetch transactions.' });
    }
  },

  setTransactions: (transactions: Transaction[]) => set({ transactions }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
  setError: (error: string | null) => set({ error }),

  addTransaction: (transaction: Transaction) =>
    set((state) => ({ transactions: [...state.transactions, transaction] })),

  updateTransaction: (updatedTransaction: Transaction) =>
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === updatedTransaction.id ? updatedTransaction : t
      ),
    })),

  deleteTransaction: (transactionId: number) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== transactionId),
    })),
}));