import axiosInstance from "./axiosInstance";
import type { StatsSummary } from "../types/api";

interface StatsFilters {
  start_date: string; // Typically required
  end_date: string; // Typically required
}

// -- Fetch Functions --
export const fetchStatsSummary = async (
  filters?: StatsFilters
): Promise<StatsSummary> => {
  const response = await axiosInstance.get<StatsSummary>("/stats", {
    params: filters,
  });
  return response.data;
};
