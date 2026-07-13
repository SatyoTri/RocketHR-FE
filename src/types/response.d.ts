export interface DefaultResponse<T> {
  code: string;
  message: string;
  data: T;
  errors: ErrorResponse[];
  timestamp: string;
}

export interface ErrorResponse {
  field: string;
  tag: string;
  value: unknown;
  params: string;
}

export interface ApiError extends DefaultResponse<null> {
  // This represents the error response structure from the API
  // Already has: code, message, errors, timestamp
}
