import axiosInstance from "./axiosInstance";
import type { Transaction } from "../types/api";

// -- Fetch Functions --
export const fetchTransactions = async (limit?: number): Promise<Transaction[]> => {
  const response = await axiosInstance.get<Transaction[]>(`/transactions/me${limit ? `?limit=${limit}` : ''}`);
  return response.data;
}

export const fetchTransactionById = async (transactionId: number): Promise<Transaction> => {
  const response = await axiosInstance.get<Transaction>(`/transactions/${transactionId}`);
  return response.data;
}

export const fetchTransactionsByAccount = async (accountId: number): Promise<Transaction[]> => {
  const response = await axiosInstance.get<Transaction[]>(`/transactions/account/${accountId}`);
  return response.data;
}

// -- CRUD Functions --
export const createTransaction = async (transactionData: Partial<Transaction>): Promise<Transaction> => {
  const response = await axiosInstance.post<Transaction>('/transactions', transactionData);
  return response.data;
}
export const updateTransaction = async (transactionId: number, transactionData: Partial<Transaction>): Promise<Transaction> => {
  const response = await axiosInstance.put<Transaction>(`/transactions/${transactionId}`, transactionData);
  return response.data;
}
export const deleteTransaction = async (transactionId: number): Promise<void> => {
  await axiosInstance.delete<void>(`/transactions/${transactionId}`);
}