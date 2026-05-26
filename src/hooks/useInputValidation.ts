import { useState, useCallback } from 'react';
import { sanitizeHtml, validateTextLength, validateEmail, validateSearchQuery, rateLimiter, defaultRateLimiter } from '@/utils/security';

interface ValidationError {
  field: string;
  message: string;
}

export const useInputValidation = () => {
  const [errors, setErrors] = useState<ValidationError[]>([]);

  const clearErrors = useCallback(() => {
    setErrors([]);
  }, []);

  const addError = useCallback((field: string, message: string) => {
    setErrors(prev => [...prev.filter(e => e.field !== field), { field, message }]);
  }, []);

  const validateField = useCallback((field: string, value: any, rules: any) => {
    try {
      const trimmedValue = typeof value === 'string' ? value.trim() : value;

      // Required validation
      if (rules.required && (!trimmedValue || trimmedValue === '')) {
        addError(field, `${field} is required`);
        return false;
      }

      // Skip further validation if field is empty but not required
      if (!trimmedValue && !rules.required) {
        return true;
      }

      // Email validation
      if (rules.email) {
        validateEmail(trimmedValue);
      }

      // Text length validation
      if (rules.maxLength) {
        validateTextLength(trimmedValue, rules.maxLength, field);
      }

      // Search query validation
      if (rules.searchQuery) {
        validateSearchQuery(trimmedValue);
      }

      // Custom validation function
      if (rules.custom) {
        const customResult = rules.custom(trimmedValue);
        if (customResult !== true) {
          addError(field, customResult);
          return false;
        }
      }

      // Remove error if validation passes
      setErrors(prev => prev.filter(e => e.field !== field));
      return true;
    } catch (error) {
      addError(field, error instanceof Error ? error.message : 'Invalid input');
      return false;
    }
  }, [addError]);

  const sanitizeInput = useCallback((input: string, options?: { 
    maxLength?: number;
    allowHtml?: boolean;
  }) => {
    let sanitized = input;
    
    if (!options?.allowHtml) {
      sanitized = sanitizeHtml(sanitized);
    }
    
    if (options?.maxLength) {
      sanitized = sanitized.substring(0, options.maxLength);
    }
    
    return sanitized;
  }, []);

  const checkRateLimit = useCallback((key: string, _windowMs?: number, _maxRequests?: number) => {
    // Use default rate limiter for simplicity
    return rateLimiter.isAllowed(key);
  }, []);

  const getFieldError = useCallback((field: string) => {
    return errors.find(e => e.field === field)?.message;
  }, [errors]);

  const hasErrors = errors.length > 0;

  return {
    errors,
    hasErrors,
    clearErrors,
    addError,
    validateField,
    sanitizeInput,
    checkRateLimit,
    getFieldError
  };
};