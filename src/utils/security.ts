// Security utilities for input validation and sanitization
import * as z from "zod";

// HTML sanitization - basic implementation
export const sanitizeHtml = (input: string): string => {
  if (!input) return '';
  
  // Remove script tags and other dangerous elements
  const dangerousPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi,
    /<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi,
    /<embed\b[^<]*>/gi,
    /<link\b[^<]*>/gi,
    /<meta\b[^<]*>/gi,
    /javascript:/gi,
    /vbscript:/gi,
    /on\w+\s*=/gi, // event handlers like onclick, onload, etc.
  ];
  
  let sanitized = input;
  dangerousPatterns.forEach(pattern => {
    sanitized = sanitized.replace(pattern, '');
  });
  
  return sanitized.trim();
};

// Text length validation with maximum limits
export const validateTextLength = (text: string, maxLength: number = 10000, fieldName?: string): boolean => {
  if (text.length > maxLength) {
    throw new Error(`${fieldName || 'Text'} is too long (max ${maxLength} characters)`);
  }
  return true;
};

// Email validation function
export const validateEmail = (email: string): boolean => {
  const result = secureInputSchemas.email.safeParse(email);
  if (!result.success) {
    throw new Error(result.error.errors[0]?.message || 'Invalid email format');
  }
  return true;
};

// Search query validation function
export const validateSearchQuery = (query: string): boolean => {
  const result = secureInputSchemas.searchQuery.safeParse(query);
  if (!result.success) {
    throw new Error(result.error.errors[0]?.message || 'Invalid search query');
  }
  return true;
};

// Enhanced input validation schemas
export const secureInputSchemas = {
  // For feedback and comments
  userText: z.string()
    .min(1, "Text cannot be empty")
    .max(10000, "Text is too long (max 10,000 characters)")
    .transform(sanitizeHtml),
    
  // For titles and short descriptions
  shortText: z.string()
    .min(1, "Text cannot be empty")
    .max(200, "Text is too long (max 200 characters)")
    .transform(sanitizeHtml),
    
  // For plant names and safe strings
  plantName: z.string()
    .min(1, "Name cannot be empty")
    .max(100, "Name is too long (max 100 characters)")
    .regex(/^[a-zA-Z0-9\s\-\_\'\(\)]+$/, "Contains invalid characters"),
    
  // For email addresses
  email: z.string()
    .email("Invalid email format")
    .max(254, "Email is too long"),
    
  // For search queries
  searchQuery: z.string()
    .min(2, "Search query must be at least 2 characters")
    .max(100, "Search query is too long")
    .transform(sanitizeHtml),
};

// Rate limiting utility (simple in-memory implementation)
class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  
  constructor(
    private maxRequests: number = 100,
    private windowMs: number = 60000 // 1 minute
  ) {}
  
  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    
    if (!this.requests.has(identifier)) {
      this.requests.set(identifier, []);
    }
    
    const userRequests = this.requests.get(identifier)!;
    
    // Remove old requests outside the window
    const validRequests = userRequests.filter(time => time > windowStart);
    this.requests.set(identifier, validRequests);
    
    // Check if under the limit
    if (validRequests.length >= this.maxRequests) {
      return false;
    }
    
    // Add current request
    validRequests.push(now);
    return true;
  }
  
  reset(identifier: string): void {
    this.requests.delete(identifier);
  }
}

// Export rate limiter instances
export const defaultRateLimiter = new RateLimiter(100, 60000); // 100 requests per minute
export const searchRateLimiter = new RateLimiter(30, 60000); // 30 searches per minute
export const feedbackRateLimiter = new RateLimiter(5, 300000); // 5 feedback submissions per 5 minutes

// Export default rate limiter as rateLimiter for backward compatibility
export const rateLimiter = defaultRateLimiter;

// CSRF token validation
export const generateCSRFToken = (): string => {
  return crypto.randomUUID();
};

export const validateCSRFToken = (token: string, expectedToken: string): boolean => {
  return token === expectedToken;
};

// Input size validation
export const validateRequestSize = (content: string, maxSizeBytes: number = 1024 * 1024): boolean => {
  const sizeBytes = new Blob([content]).size;
  return sizeBytes <= maxSizeBytes;
};

// SQL injection prevention helpers
export const sanitizeSQLInput = (input: string): string => {
  if (!input) return '';
  
  // Remove common SQL injection patterns
  const sqlPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION|SCRIPT)\b)/gi,
    /--/g, // SQL comments
    /\/\*/g, // Block comments start
    /\*\//g, // Block comments end
    /;/g, // Statement terminators
    /'/g, // Single quotes
    /"/g, // Double quotes
    /\\/g, // Backslashes
  ];
  
  let sanitized = input;
  sqlPatterns.forEach(pattern => {
    sanitized = sanitized.replace(pattern, '');
  });
  
  return sanitized.trim();
};

// Content Security Policy helper
export const getCSPHeaders = () => {
  return {
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://maps.googleapis.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https: wss:; font-src 'self' data:; frame-src 'none'; object-src 'none';",
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  };
};

// Security utilities for the application

/**
 * Escapes special characters used in SQL LIKE patterns
 * Prevents SQL injection in LIKE clauses
 * @param s The string to escape
 * @returns Escaped string safe for use in LIKE patterns
 */
export function escapeLike(s: string): string {
  if (!s) return '';
  return s.replace(/([%_\\])/g, '\\$1');
}