/**
 * Validation Decorators
 * Provides input validation for methods and properties
 */

import { ValidationError } from '../errors/custom-errors';

/**
 * Validates that arguments meet specified criteria
 */
export function validate(...validators: Array<(value: any) => boolean | string>) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            for (let i = 0; i < validators.length; i++) {
                if (i >= args.length) break;

                const validator = validators[i];
                const result = validator(args[i]);

                if (typeof result === 'string') {
                    throw new ValidationError(`Argument ${i}: ${result}`);
                }

                if (result === false) {
                    throw new ValidationError(`Argument ${i} validation failed`);
                }
            }

            return originalMethod.apply(this, args);
        };

        return descriptor;
    };
}

/**
 * Validates that a value is not null/undefined
 */
export function required(target: any, propertyKey: string, parameterIndex: number) {
    const existingRequiredParams = Reflect.getMetadata('required:params', target, propertyKey) || [];
    existingRequiredParams.push(parameterIndex);
    Reflect.defineMetadata('required:params', existingRequiredParams, target, propertyKey);
}

/**
 * Validates string length
 */
export function minLength(length: number) {
    return (value: any) => {
        if (typeof value !== 'string') return true;
        return value.length >= length || `Must be at least ${length} characters`;
    };
}

export function maxLength(length: number) {
    return (value: any) => {
        if (typeof value !== 'string') return true;
        return value.length <= length || `Must be at most ${length} characters`;
    };
}

/**
 * Validates number range
 */
export function range(min: number, max: number) {
    return (value: any) => {
        if (typeof value !== 'number') return true;
        return (value >= min && value <= max) || `Must be between ${min} and ${max}`;
    };
}

/**
 * Validates email format
 */
export function email(value: any) {
    if (typeof value !== 'string') return true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) || 'Invalid email format';
}

/**
 * Validates against a regex pattern
 */
export function pattern(regex: RegExp, message: string) {
    return (value: any) => {
        if (typeof value !== 'string') return true;
        return regex.test(value) || message;
    };
}

/**
 * Validates that a value is positive
 */
export function positive(value: any) {
    if (typeof value !== 'number') return true;
    return value > 0 || 'Must be positive';
}

/**
 * Validates that a date is in the future
 */
export function futureDate(value: any) {
    if (!(value instanceof Date)) return true;
    return value > new Date() || 'Date must be in the future';
}

/**
 * Validates array length
 */
export function arrayLength(min: number, max: number) {
    return (value: any) => {
        if (!Array.isArray(value)) return true;
        return (value.length >= min && value.length <= max) || 
               `Array must have between ${min} and ${max} items`;
    };
}

/**
 * Validates all items in an array
 */
export function eachItem(validator: (item: any) => boolean | string) {
    return (value: any) => {
        if (!Array.isArray(value)) return true;
        
        for (let i = 0; i < value.length; i++) {
            const result = validator(value[i]);
            if (typeof result === 'string') {
                return `Item ${i}: ${result}`;
            }
            if (result === false) {
                return `Item ${i} validation failed`;
            }
        }
        
        return true;
    };
}

/**
 * Validates that a string is not empty
 */
export function notEmpty(value: any) {
    if (typeof value !== 'string') return true;
    return value.trim().length > 0 || 'Cannot be empty';
}

/**
 * Validates that a value matches another value (e.g., password confirmation)
 */
export function matches(fieldName: string) {
    return (value: any, context: any) => {
        return value === context[fieldName] || `Must match ${fieldName}`;
    };
}

/**
 * Main validation decorator that checks all required parameters
 */
export function validateParameters(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    const requiredParams = Reflect.getMetadata('required:params', target, propertyKey) || [];

    descriptor.value = function(...args: any[]) {
        for (const index of requiredParams) {
            if (args[index] === undefined || args[index] === null) {
                throw new ValidationError(`Parameter at position ${index} is required`);
            }
        }

        return originalMethod.apply(this, args);
    };

    return descriptor;
}