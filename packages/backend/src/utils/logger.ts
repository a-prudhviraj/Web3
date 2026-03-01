export class Logger {
  private logLevel = process.env.LOG_LEVEL || 'info';

  private getLevelIndex(level: string): number {
    const levels: { [key: string]: number } = {
      debug: 0,
      info: 1,
      warn: 2,
      error: 3,
    };
    return levels[level] || 1;
  }

  private shouldLog(level: string): boolean {
    return this.getLevelIndex(level) >= this.getLevelIndex(this.logLevel);
  }

  private formatMessage(level: string, message: string, meta?: any): string {
    const timestamp = new Date().toISOString();
    const metaStr = meta ? JSON.stringify(meta) : '';
    return `[${timestamp}] [${level.toUpperCase()}] ${message} ${metaStr}`.trim();
  }

  debug(message: string, meta?: any) {
    if (this.shouldLog('debug')) {
      console.log(this.formatMessage('debug', message, meta));
    }
  }

  info(message: string, meta?: any) {
    if (this.shouldLog('info')) {
      console.log(this.formatMessage('info', message, meta));
    }
  }

  warn(message: string, meta?: any) {
    if (this.shouldLog('warn')) {
      console.warn(this.formatMessage('warn', message, meta));
    }
  }

  error(message: string, meta?: any) {
    if (this.shouldLog('error')) {
      console.error(this.formatMessage('error', message, meta));
    }
  }
}
