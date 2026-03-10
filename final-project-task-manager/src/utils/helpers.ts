/**
 * Helper Utilities
 * Common helper functions used throughout the application
 */

import * as crypto from 'crypto';
import { format, formatDistance, formatDistanceToNow } from 'date-fns';

export class Helpers {
    static generateId(prefix: string = ''): string {
        const id = crypto.randomBytes(16).toString('hex');
        return prefix ? `${prefix}_${id}` : id;
    }

    static generateShortId(): string {
        return Math.random().toString(36).substring(2, 10);
    }

    static formatDate(date: Date, formatStr: string = 'yyyy-MM-dd HH:mm'): string {
        return format(date, formatStr);
    }

    static formatRelativeTime(date: Date): string {
        return formatDistanceToNow(date, { addSuffix: true });
    }

    static formatTimeDistance(startDate: Date, endDate: Date): string {
        return formatDistance(startDate, endDate);
    }

    static formatFileSize(bytes: number): string {
        const units = ['B', 'KB', 'MB', 'GB'];
        let size = bytes;
        let unitIndex = 0;
        
        while (size >= 1024 && unitIndex < units.length - 1) {
            size /= 1024;
            unitIndex++;
        }
        
        return `${size.toFixed(1)} ${units[unitIndex]}`;
    }

    static truncate(str: string, length: number, suffix: string = '...'): string {
        if (str.length <= length) return str;
        return str.substring(0, length - suffix.length) + suffix;
    }

    static capitalize(str: string): string {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }

    static camelCase(str: string): string {
        return str
            .toLowerCase()
            .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
    }

    static kebabCase(str: string): string {
        return str
            .toLowerCase()
            .replace(/[^a-zA-Z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    }

    static snakeCase(str: string): string {
        return str
            .toLowerCase()
            .replace(/[^a-zA-Z0-9]+/g, '_')
            .replace(/^_|_$/g, '');
    }

    static pluralize(count: number, singular: string, plural?: string): string {
        if (count === 1) return singular;
        return plural || `${singular}s`;
    }

    static groupBy<T>(items: T[], key: keyof T): Record<string, T[]> {
        return items.reduce((acc, item) => {
            const groupKey = String(item[key]);
            if (!acc[groupKey]) {
                acc[groupKey] = [];
            }
            acc[groupKey].push(item);
            return acc;
        }, {} as Record<string, T[]>);
    }

    static sortBy<T>(items: T[], key: keyof T, ascending: boolean = true): T[] {
        return [...items].sort((a, b) => {
            const aVal = a[key];
            const bVal = b[key];
            
            if (aVal < bVal) return ascending ? -1 : 1;
            if (aVal > bVal) return ascending ? 1 : -1;
            return 0;
        });
    }

    static uniqueBy<T>(items: T[], key: keyof T): T[] {
        const seen = new Set();
        return items.filter(item => {
            const value = item[key];
            if (seen.has(value)) return false;
            seen.add(value);
            return true;
        });
    }

    static chunk<T>(array: T[], size: number): T[][] {
        const chunks: T[][] = [];
        for (let i = 0; i < array.length; i += size) {
            chunks.push(array.slice(i, i + size));
        }
        return chunks;
    }

    static deepClone<T>(obj: T): T {
        return JSON.parse(JSON.stringify(obj));
    }

    static merge<T, U>(target: T, source: U): T & U {
        return { ...target, ...source };
    }

    static pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
        return keys.reduce((acc, key) => {
            if (key in obj) {
                acc[key] = obj[key];
            }
            return acc;
        }, {} as Pick<T, K>);
    }

    static omit<T, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
        const result = { ...obj };
        keys.forEach(key => delete result[key]);
        return result;
    }

    static sleep(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    static retry<T>(fn: () => Promise<T>, maxAttempts: number = 3, delay: number = 1000): Promise<T> {
        return new Promise((resolve, reject) => {
            const attempt = (attemptNumber: number) => {
                fn().then(resolve).catch(error => {
                    if (attemptNumber < maxAttempts) {
                        setTimeout(() => attempt(attemptNumber + 1), delay);
                    } else {
                        reject(error);
                    }
                });
            };
            attempt(1);
        });
    }

    static debounce<T extends (...args: any[]) => any>(fn: T, delay: number): (...args: Parameters<T>) => void {
        let timeout: NodeJS.Timeout;
        
        return (...args: Parameters<T>) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn(...args), delay);
        };
    }

    static throttle<T extends (...args: any[]) => any>(fn: T, limit: number): (...args: Parameters<T>) => void {
        let inThrottle = false;
        
        return (...args: Parameters<T>) => {
            if (!inThrottle) {
                fn(...args);
                inThrottle = true;
                setTimeout(() => (inThrottle = false), limit);
            }
        };
    }

    static measure<T>(fn: () => T): { result: T; duration: number } {
        const start = performance.now();
        const result = fn();
        const end = performance.now();
        return { result, duration: end - start };
    }

    static async measureAsync<T>(fn: () => Promise<T>): Promise<{ result: T; duration: number }> {
        const start = performance.now();
        const result = await fn();
        const end = performance.now();
        return { result, duration: end - start };
    }

    static isValidEmail(email: string): boolean {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    static isValidUrl(url: string): boolean {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    static isValidPhone(phone: string): boolean {
        return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(phone);
    }

    static extractEmails(text: string): string[] {
        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
        return text.match(emailRegex) || [];
    }

    static extractUrls(text: string): string[] {
        const urlRegex = /https?:\/\/[^\s]+/g;
        return text.match(urlRegex) || [];
    }

    static countWords(text: string): number {
        return text.trim().split(/\s+/).length;
    }

    static countLines(text: string): number {
        return text.split('\n').length;
    }

    static toBase64(str: string): string {
        return Buffer.from(str).toString('base64');
    }

    static fromBase64(base64: string): string {
        return Buffer.from(base64, 'base64').toString('utf-8');
    }
}