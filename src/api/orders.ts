import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import type { Order, PaginatedResponse, ShippingAddress } from '@/types';

interface CreateOrderData {
  items: {
    productId: string;
    quantity: number;
  }[];
  shippingAddress: ShippingAddress;
  paymentMethodId: string;
}

export const useOrders = (page = 1, pageSize = 10) => {
  return useQuery({
    queryKey: ['orders', page, pageSize],
    queryFn: async (): Promise<PaginatedResponse<Order>> => {
      const response = await apiClient.get(`/orders?page=${page}&pageSize=${pageSize}`);
      return response.data;
    },
  });
};

export const useOrder = (id: string) => {
  return useQuery({
    queryKey: ['order', id],
    queryFn: async (): Promise<Order> => {
      const response = await apiClient.get(`/orders/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: CreateOrderData): Promise<Order> => {
      const response = await apiClient.post('/orders', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};

export const useAdminOrders = (page = 1, pageSize = 20) => {
  return useQuery({
    queryKey: ['admin-orders', page, pageSize],
    queryFn: async (): Promise<PaginatedResponse<Order>> => {
      const response = await apiClient.get(`/admin/orders?page=${page}&pageSize=${pageSize}`);
      return response.data;
    },
  });
};

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ 
      orderId, 
      status,
      trackingNumber 
    }: { 
      orderId: string; 
      status: string;
      trackingNumber?: string;
    }): Promise<Order> => {
      const response = await apiClient.patch(`/admin/orders/${orderId}/status`, {
        status,
        trackingNumber,
      });
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
      queryClient.invalidateQueries({ queryKey: ['order', data.id] });
    },
  });
};
