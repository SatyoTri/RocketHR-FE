import type { TableRequestDto, ApiResponse } from './pagination';
import { useAuthStore } from '@/stores/authentication/auth-store';

const API_URL = import.meta.env.VITE_API_URL;

export const paginationRequest = async <T>(
  endpoint: string,
  requestProps: TableRequestDto,
  store?: any
): Promise<ApiResponse<T>> => {
  const { getTokenFromCookie } = useAuthStore(store);

  const { pagination, params } = requestProps;

  const query = params || new URLSearchParams();

  query.append('page', String(pagination.page - 1));
  query.append('size', String(pagination.rowsPerPage));
  query.append('sortBy', pagination.sortBy);
  query.append('sortDir', pagination.descending ? 'desc' : 'asc');

  const fullUrl = new URL(`${API_URL}${endpoint}`);

  query.forEach((value, key) => {
    fullUrl.searchParams.set(key, value);
  });

  const token = getTokenFromCookie();

  const response = await fetch(fullUrl, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorResponse = (await response.json()) as Partial<ApiResponse<T>>;
    throw new Error(
      errorResponse.message || `Request failed with status ${response.status}`
    );
  }

  return await response.json();
};
