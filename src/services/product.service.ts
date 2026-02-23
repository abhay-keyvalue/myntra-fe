import { apiClient } from '../config/api';
import type { Product, ApiResponse, PaginatedResponse } from '../types';

export interface ProductFilters {
  page?: number;
  limit?: number;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

export const productService = {
  async getAllProducts(filters?: ProductFilters): Promise<PaginatedResponse<Product>> {
    const params = new URLSearchParams();
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.category) params.append('category', filters.category);
    if (filters?.brand) params.append('brand', filters.brand);
    if (filters?.minPrice) params.append('minPrice', filters.minPrice.toString());
    if (filters?.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
    if (filters?.search) params.append('search', filters.search);

    const response = await apiClient.get<ApiResponse & PaginatedResponse<Product>>(
      `/products?${params.toString()}`
    );
    return {
      data: response.data.data!,
      pagination: response.data.pagination!,
    };
  },

  async getProductById(id: string): Promise<Product> {
    const response = await apiClient.get<ApiResponse<Product>>(`/products/${id}`);
    return response.data.data!;
  },

  async getCategories(): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>('/products/meta/categories');
    return response.data.data!;
  },

  async getBrands(): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>('/products/meta/brands');
    return response.data.data!;
  },
};
