import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import type { DashboardStats, RevenueData } from '@/types';

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async (): Promise<DashboardStats> => {
      const response = await apiClient.get('/admin/dashboard/stats');
      return response.data;
    },
  });
};

export const useRevenueData = (period: 'week' | 'month' | 'year' = 'month') => {
  return useQuery({
    queryKey: ['revenue-data', period],
    queryFn: async (): Promise<RevenueData[]> => {
      const response = await apiClient.get(`/admin/dashboard/revenue?period=${period}`);
      return response.data;
    },
  });
};
