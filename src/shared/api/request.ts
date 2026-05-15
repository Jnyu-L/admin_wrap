import { apiClient } from './client'
import type { ApiResponse, PaginatedResponse, PaginatedRequest } from './types'
import './interceptors'

export function get<T>(url: string, params?: Record<string, unknown>): Promise<ApiResponse<T>> {
  return apiClient.get<ApiResponse<T>>(url, { params }).then((res) => res.data)
}

export function post<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
  return apiClient.post<ApiResponse<T>>(url, data).then((res) => res.data)
}

export function put<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
  return apiClient.put<ApiResponse<T>>(url, data).then((res) => res.data)
}

export function del<T>(url: string): Promise<ApiResponse<T>> {
  return apiClient.delete<ApiResponse<T>>(url).then((res) => res.data)
}

export function getPage<T>(
  url: string,
  params: PaginatedRequest,
): Promise<ApiResponse<PaginatedResponse<T>>> {
  return apiClient
    .get<ApiResponse<PaginatedResponse<T>>>(url, { params })
    .then((res) => res.data)
}
