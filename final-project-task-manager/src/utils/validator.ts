/**
 * Validator Utility
 * Provides validation functions for common data types
 */

export interface ValidationResult {
    isValid: boolean;
    errors: string[];
}

export class Validator {
    static required(value: any, fieldName: string): ValidationResult {
        const errors: string[] = [];
        
        if (value === undefined || value === null) {
            errors.push(`${fieldName} is required`);
        } else if (typeof value === 'string' && value.trim().length === 0) {
            errors.push(`${fieldName} cannot be empty`);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    static minLength(value: string, min: number, fieldName: string): ValidationResult {
        const errors: string[] = [];
        
        if (value && value.length < min) {
            errors.push(`${fieldName} must be at least ${min} characters`);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    static maxLength(value: string, max: number, fieldName: string): ValidationResult {
        const errors: string[] = [];
        
        if (value && value.length > max) {
            errors.push(`${fieldName} must not exceed ${max} characters`);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    static range(value: number, min: number, max: number, fieldName: string): ValidationResult {
        const errors: string[] = [];
        
        if (value < min || value > max) {
            errors.push(`${fieldName} must be between ${min} and ${max}`);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    static email(value: string, fieldName: string): ValidationResult {
        const errors: string[] = [];
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (value && !emailRegex.test(value)) {
            errors.push(`${fieldName} must be a valid email address`);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    static pattern(value: string, pattern: RegExp, message: string): ValidationResult {
        const errors: string[] = [];
        
        if (value && !pattern.test(value)) {
            errors.push(message);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    static positive(value: number, fieldName: string): ValidationResult {
        const errors: string[] = [];
        
        if (value <= 0) {
            errors.push(`${fieldName} must be positive`);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    static futureDate(value: Date, fieldName: string): ValidationResult {
        const errors: string[] = [];
        
        if (value && value <= new Date()) {
            errors.push(`${fieldName} must be in the future`);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    static arrayLength(value: any[], min: number, max: number, fieldName: string): ValidationResult {
        const errors: string[] = [];
        
        if (value.length < min || value.length > max) {
            errors.push(`${fieldName} must have between ${min} and ${max} items`);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    static unique(value: any[], fieldName: string): ValidationResult {
        const errors: string[] = [];
        const duplicates = value.filter((item, index) => value.indexOf(item) !== index);
        
        if (duplicates.length > 0) {
            errors.push(`${fieldName} contains duplicate values: ${[...new Set(duplicates)].join(', ')}`);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    static validateAll(validations: ValidationResult[]): ValidationResult {
        const allErrors = validations.flatMap(v => v.errors);
        
        return {
            isValid: allErrors.length === 0,
            errors: allErrors
        };
    }

    static isValidId(id: string): boolean {
        return /^[a-zA-Z0-9-]+$/.test(id);
    }

    static isValidUsername(username: string): boolean {
        return /^[a-zA-Z0-9_]{3,50}$/.test(username);
    }

    static isValidPriority(priority: string): boolean {
        return ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(priority);
    }

    static isValidStatus(status: string): boolean {
        return ['TODO', 'IN_PROGRESS', 'REVIEW', 'DONE', 'ARCHIVED'].includes(status);
    }

    static isValidRole(role: string): boolean {
        return ['ADMIN', 'MANAGER', 'MEMBER', 'VIEWER'].includes(role);
    }

    static isValidDate(dateString: string): boolean {
        const date = new Date(dateString);
        return date instanceof Date && !isNaN(date.getTime());
    }

    static isValidTags(tags: any[]): boolean {
        return tags.every(tag => typeof tag === 'string' && tag.length > 0);
    }

    static sanitize(input: string): string {
        return input.replace(/[<>]/g, '').trim();
    }

    static escape(input: string): string {
        return input
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
}