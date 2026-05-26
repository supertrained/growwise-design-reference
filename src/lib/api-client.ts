
import { supabase } from '@/integrations/supabase/client';
import { ApiResult, ApiResponse, ApiError } from '@/types/api';

export class APIError extends Error {
  constructor(
    message: string,
    public code?: string,
    public details?: any
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export const apiClient = {
  async handleResponse<T>(queryBuilder: any): Promise<T> {
    try {
      const { data, error } = await queryBuilder;
      
      if (error) {
        throw new APIError(
          error.message || 'An error occurred',
          error.code,
          error.details
        );
      }
      
      return data;
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      
      throw new APIError(
        error instanceof Error ? error.message : 'Unknown error occurred'
      );
    }
  },

  // Request interceptor for logging
  logRequest(operation: string, params?: any) {
    console.log(`[API] ${operation}`, params);
  },

  // Response interceptor for logging
  logResponse(operation: string, data: any) {
    console.log(`[API] ${operation} response:`, data);
  },

  // Error interceptor
  logError(operation: string, error: APIError) {
    console.error(`[API] ${operation} error:`, error);
  }
};
