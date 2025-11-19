/**
 * Simple logger utility for error tracking and debugging
 */

export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === 'development';

  log(level: LogLevel, message: string, data?: unknown): void {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level}] ${message}`;

    switch (level) {
      case LogLevel.DEBUG:
        if (this.isDevelopment) {
          console.debug(logMessage, data || '');
        }
        break;
      case LogLevel.INFO:
        console.info(logMessage, data || '');
        break;
      case LogLevel.WARN:
        console.warn(logMessage, data || '');
        break;
      case LogLevel.ERROR:
        console.error(logMessage, data || '');
        this.saveErrorToStorage(message, data);
        break;
    }
  }

  debug(message: string, data?: unknown): void {
    this.log(LogLevel.DEBUG, message, data);
  }

  info(message: string, data?: unknown): void {
    this.log(LogLevel.INFO, message, data);
  }

  warn(message: string, data?: unknown): void {
    this.log(LogLevel.WARN, message, data);
  }

  error(message: string, error?: unknown): void {
    const errorData = error instanceof Error
      ? {
          name: error.name,
          message: error.message,
          stack: error.stack,
        }
      : error;

    this.log(LogLevel.ERROR, message, errorData);
  }

  private saveErrorToStorage(message: string, data?: unknown): void {
    try {
      const errors = this.getStoredErrors();
      errors.push({
        timestamp: new Date().toISOString(),
        message,
        data,
      });

      // Keep only last 50 errors
      const recentErrors = errors.slice(-50);
      localStorage.setItem('app_errors', JSON.stringify(recentErrors));
    } catch (error) {
      console.error('Failed to save error to storage:', error);
    }
  }

  private getStoredErrors(): Array<{ timestamp: string; message: string; data?: unknown }> {
    try {
      const stored = localStorage.getItem('app_errors');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  }

  getErrors(): Array<{ timestamp: string; message: string; data?: unknown }> {
    return this.getStoredErrors();
  }

  clearErrors(): void {
    localStorage.removeItem('app_errors');
  }
}

export const logger = new Logger();
export default logger;
