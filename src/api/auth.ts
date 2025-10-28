import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import type { AuthResponse, LoginCredentials, SignupData } from '@/types';

export const useLogin = () => {
  return useMutation({
    mutationFn: async (credentials: LoginCredentials): Promise<AuthResponse> => {
      const response = await apiClient.post('/auth/login', credentials);
      return response.data;
    },
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: async (data: SignupData): Promise<AuthResponse> => {
      const response = await apiClient.post('/auth/signup', data);
      return response.data;
    },
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: async () => {
      await apiClient.post('/auth/logout');
    },
  });
};
