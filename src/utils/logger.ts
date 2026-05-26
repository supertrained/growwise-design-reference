/**
 * Secure logger utility that redacts sensitive information in production
 */

type LogLevel = 'info' | 'warn' | 'error';

interface LogOptions {
  redactFields?: string[];
  tags?: string[];
}

const defaultRedactFields = [
  'password', 'token', 'key', 'secret', 'authorization',
  'apiKey', 'api_key', 'accessToken', 'access_token'
];

/**
 * Redacts sensitive fields from objects
 */
function redactSensitiveData(data: any, fieldsToRedact: string[] = defaultRedactFields): any {
  if (!data) return data;
  
  if (typeof data !== 'object') return data;
  
  if (Array.isArray(data)) {
    return data.map(item => redactSensitiveData(item, fieldsToRedact));
  }
  
  const result = {...data};
  
  for (const key in result) {
    if (fieldsToRedact.some(field => key.toLowerCase().includes(field.toLowerCase()))) {
      result[key] = '[REDACTED]';
    } else if (typeof result[key] === 'object' && result[key] !== null) {
      result[key] = redactSensitiveData(result[key], fieldsToRedact);
    }
  }
  
  return result;
}

export const logger = {
  info(message: string, data?: any, options?: LogOptions): void {
    this.log('info', message, data, options);
  },
  
  warn(message: string, data?: any, options?: LogOptions): void {
    this.log('warn', message, data, options);
  },
  
  error(message: string, data?: any, options?: LogOptions): void {
    this.log('error', message, data, options);
  },
  
  log(level: LogLevel, message: string, data?: any, options?: LogOptions): void {
    const isProduction = process.env.NODE_ENV === 'production';
    const fieldsToRedact = [...defaultRedactFields, ...(options?.redactFields || [])];
    
    // In production, always redact sensitive data
    const safeData = isProduction && data ? redactSensitiveData(data, fieldsToRedact) : data;
    
    const logObject = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...(options?.tags ? { tags: options.tags } : {}),
      ...(safeData ? { data: safeData } : {})
    };
    
    if (isProduction) {
      // In production, use structured logging
      console[level](JSON.stringify(logObject));
    } else {
      // In development, use more readable format
      console[level](`[${level.toUpperCase()}] ${message}`, safeData || '');
    }
  }
};