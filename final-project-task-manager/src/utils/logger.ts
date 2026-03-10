/**
 * Logger Utility
 * Provides logging functionality with different log levels
 */

import * as chalk from 'chalk';
import * as fs from 'fs/promises';
import * as path from 'path';

export enum LogLevel {
    DEBUG = 0,
    INFO = 1,
    WARN = 2,
    ERROR = 3,
    NONE = 4
}

export interface LogEntry {
    timestamp: Date;
    level: LogLevel;
    message: string;
    data?: any;
    source?: string;
}

export class Logger {
    private static instance: Logger;
    private currentLevel: LogLevel = LogLevel.INFO;
    private history: LogEntry[] = [];
    private maxHistorySize: number = 1000;
    private logToFile: boolean = false;
    private logFilePath: string = '';

    private constructor() {}

    static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    setLevel(level: LogLevel): void {
        this.currentLevel = level;
    }

    enableFileLogging(filePath: string): void {
        this.logToFile = true;
        this.logFilePath = filePath;
    }

    disableFileLogging(): void {
        this.logToFile = false;
    }

    debug(message: string, data?: any, source?: string): void {
        this.log(LogLevel.DEBUG, message, data, source);
    }

    info(message: string, data?: any, source?: string): void {
        this.log(LogLevel.INFO, message, data, source);
    }

    warn(message: string, data?: any, source?: string): void {
        this.log(LogLevel.WARN, message, data, source);
    }

    error(message: string, data?: any, source?: string): void {
        this.log(LogLevel.ERROR, message, data, source);
    }

    private log(level: LogLevel, message: string, data?: any, source?: string): void {
        if (level < this.currentLevel) return;

        const entry: LogEntry = {
            timestamp: new Date(),
            level,
            message,
            data,
            source: source || 'App'
        };

        this.history.push(entry);
        if (this.history.length > this.maxHistorySize) {
            this.history.shift();
        }

        this.outputToConsole(entry);

        if (this.logToFile) {
            this.writeToFile(entry).catch(console.error);
        }
    }

    private outputToConsole(entry: LogEntry): void {
        const timestamp = entry.timestamp.toLocaleTimeString();
        const source = chalk.gray(`[${entry.source}]`);
        
        switch (entry.level) {
            case LogLevel.DEBUG:
                console.debug(chalk.gray(`${timestamp} ${source} DEBUG: ${entry.message}`), entry.data || '');
                break;
            case LogLevel.INFO:
                console.info(chalk.cyan(`${timestamp} ${source} INFO: ${entry.message}`), entry.data || '');
                break;
            case LogLevel.WARN:
                console.warn(chalk.yellow(`${timestamp} ${source} WARN: ${entry.message}`), entry.data || '');
                break;
            case LogLevel.ERROR:
                console.error(chalk.red(`${timestamp} ${source} ERROR: ${entry.message}`), entry.data || '');
                break;
        }
    }

    private async writeToFile(entry: LogEntry): Promise<void> {
        if (!this.logFilePath) return;

        const logLine = JSON.stringify({
            timestamp: entry.timestamp.toISOString(),
            level: LogLevel[entry.level],
            source: entry.source,
            message: entry.message,
            data: entry.data
        }) + '\n';

        try {
            await fs.appendFile(this.logFilePath, logLine, 'utf-8');
        } catch (error) {
            console.error('Failed to write to log file:', error);
        }
    }

    getHistory(): LogEntry[] {
        return [...this.history];
    }

    getHistoryByLevel(level: LogLevel): LogEntry[] {
        return this.history.filter(entry => entry.level === level);
    }

    getHistoryBySource(source: string): LogEntry[] {
        return this.history.filter(entry => entry.source === source);
    }

    clearHistory(): void {
        this.history = [];
    }

    getStatistics(): any {
        const stats = {
            total: this.history.length,
            byLevel: {} as Record<string, number>,
            bySource: {} as Record<string, number>
        };

        this.history.forEach(entry => {
            const level = LogLevel[entry.level];
            stats.byLevel[level] = (stats.byLevel[level] || 0) + 1;
            
            const source = entry.source || 'unknown';
            stats.bySource[source] = (stats.bySource[source] || 0) + 1;
        });

        return stats;
    }
}

// Export default instance
export const logger = Logger.getInstance();