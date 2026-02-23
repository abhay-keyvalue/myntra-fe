import { apiClient } from '../config/api';
import type { Order, CreateOrderRequest, ApiResponse, PaginatedResponse, OrderStatus } from '../types';

export interface OrderFilters {
  page?: number;
  limit?: number;
  status?: OrderStatus;
}

export const orderService = {
  async createOrder(data: CreateOrderRequest): Promise<Order> {
    const response = await apiClient.post<ApiResponse<Order>>('/orders', data);
    return response.data.data!;
  },

  async getUserOrders(filters?: OrderFilters): Promise<PaginatedResponse<Order>> {
    const params = new URLSearchParams();
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await apiClient.get<ApiResponse & PaginatedResponse<Order>>(
      `/orders?${params.toString()}`
    );
    return {
      data: response.data.data!,
      pagination: response.data.pagination!,
    };
  },

  async getOrderById(id: string): Promise<Order> {
    const response = await apiClient.get<ApiResponse<Order>>(`/orders/${id}`);
    return response.data.data!;
  },

  async cancelOrder(id: string): Promise<Order> {
    const response = await apiClient.delete<ApiResponse<Order>>(`/orders/${id}`);
    return response.data.data!;
  },
};
