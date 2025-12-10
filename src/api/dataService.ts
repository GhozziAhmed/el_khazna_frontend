import axiosInstance from "./axiosInstance";
import type { Account, Budget, Category, Currency, BudgetReport, CategorySummary } from "../types/api";

// -- Fetch Functions --

// Accounts
export const fetchAccounts = async (): Promise<Account[]> => {
  const response = await axiosInstance.get<Account[]>("/accounts");
  return response.data;
}

export const fetchAccountById = async (accountId: number): Promise<Account> => {
  const response = await axiosInstance.get<Account>(`/accounts/${accountId}`);
  return response.data;
}

// Categories
export const fetchCategories = async (): Promise<CategorySummary> => {
  const response = await axiosInstance.get<CategorySummary>("/categories/summary");
  return response.data;
}

export const fetchDefaultCategories = async (): Promise<Category[]> => {
  const response = await axiosInstance.get<Category[]>("/categories/default");
  return response.data;
}

export const fetchUserCategories = async (): Promise<Category[]> => {
  const response = await axiosInstance.get<Category[]>("/categories/me");
  return response.data;
}

export const fetchCategoryById = async (categoryId: number): Promise<Category> => {
  const response = await axiosInstance.get<Category>(`/categories/${categoryId}`);
  return response.data;
}

// Currencies
export const fetchCurrencies = async (): Promise<Currency[]> => {
  const response = await axiosInstance.get<Currency[]>("/currencies");
  return response.data;
}

// Budgets
export const fetchBudgets = async (): Promise<Budget[]> => {
  const response = await axiosInstance.get<Budget[]>("/budgets");
  return response.data;
}

export const fetchBudgetById = async (budgetId: number): Promise<Budget> => {
  const response = await axiosInstance.get<Budget>(`/budgets/${budgetId}`);
  return response.data;
}

export const fetchBudgetReport = async (budgetId: number): Promise<BudgetReport> => {
  const response = await axiosInstance.get<BudgetReport>(`/budgets/${budgetId}/report`);
  return response.data;
}

// -- CRUD Functions --

// Accounts
export const createAccount = async (account: Omit<Account, 'id' | 'user_id' | 'created_at'>): Promise<Account> => {
  const response = await axiosInstance.post<Account>("/accounts/create", account);
  return response.data;
}

export const updateAccount = async (accountId: number, account: Partial<Account>): Promise<Account> => {
  const response = await axiosInstance.put<Account>(`/accounts/update/${accountId}`, account);
  return response.data;
}

export const updateAccountBalance = async (accountId: number, amountChange: number): Promise<Account> => {
    const response = await axiosInstance.patch<Account>(`/accounts/update/${accountId}/balance`, { amountChange: amountChange });
    return response.data;
}

export const deleteAccount = async (accountId: number): Promise<void> => {
  await axiosInstance.delete<void>(`/accounts/delete/${accountId}`);
}

// Categories
export const createCategory = async (category: Omit<Category, 'id' | 'user_id' | 'created_at'>): Promise<Category> => {
  const response = await axiosInstance.post<Category>("/categories/create", category);
  return response.data;
}

export const updateCategory = async (category: Partial<Category>): Promise<Category> => {
  const response = await axiosInstance.put<Category>(`/categories/${category.id}`, category);
  return response.data;
}

export const deleteCategory = async (categoryId: number): Promise<void> => {
  await axiosInstance.delete<void>(`/categories/delete/${categoryId}`);
}

// Budgets
export const createBudget = async (budget: Omit<Budget, 'id' | 'user_id' | 'created_at'>): Promise<Budget> => {
  const response = await axiosInstance.post<Budget>("/budgets/create", budget);
  return response.data;
}

export const updateBudget = async (budgetId: number, budget: Partial<Budget>): Promise<Budget> => {
  const response = await axiosInstance.put<Budget>(`/budgets/update/${budgetId}`, budget);
  return response.data;
}

export const deleteBudget = async (budgetId: number): Promise<void> => {
  await axiosInstance.delete<void>(`/budgets/delete/${budgetId}`);
}