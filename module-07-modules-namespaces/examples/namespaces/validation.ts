/**
 * Module 07: Modules and Namespaces
 * Example: Validation Utilities Module
 */

// ==============================================
// VALIDATION INTERFACES
// ==============================================

export interface ValidationResult {
    isValid: boolean;
    errors: string[];
}

export interface Validator<T> {
    validate(value: T): ValidationResult;
}

export interface Rule<T> {
    test(value: T): boolean;
    message: string;
}

// ==============================================
// VALIDATION FUNCTIONS
// ==============================================

export function validateString(
    value: string,
    rules: Rule<string>[]
): ValidationResult {
    const errors: string[] = [];

    for (const rule of rules) {
        if (!rule.test(value)) {
            errors.push(rule.message);
        }
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

export function validateNumber(
    value: number,
    rules: Rule<number>[]
): ValidationResult {
    const errors: string[] = [];

    for (const rule of rules) {
        if (!rule.test(value)) {
            errors.push(rule.message);
        }
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

// ==============================================
// COMMON VALIDATION RULES
// ==============================================

export const StringRules = {
    required: (): Rule<string> => ({
        test: (value) => value !== undefined && value !== null && value.trim() !== "",
        message: "Field is required"
    }),

    minLength: (length: number): Rule<string> => ({
        test: (value) => value.length >= length,
        message: `Must be at least ${length} characters`
    }),

    maxLength: (length: number): Rule<string> => ({
        test: (value) => value.length <= length,
        message: `Must be at most ${length} characters`
    }),

    email: (): Rule<string> => ({
        test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: "Invalid email format"
    }),

    pattern: (regex: RegExp, message: string): Rule<string> => ({
        test: (value) => regex.test(value),
        message
    })
};

export const NumberRules = {
    required: (): Rule<number> => ({
        test: (value) => value !== undefined && value !== null,
        message: "Field is required"
    }),

    min: (min: number): Rule<number> => ({
        test: (value) => value >= min,
        message: `Must be at least ${min}`
    }),

    max: (max: number): Rule<number> => ({
        test: (value) => value <= max,
        message: `Must be at most ${max}`
    }),

    integer: (): Rule<number> => ({
        test: (value) => Number.isInteger(value),
        message: "Must be an integer"
    }),

    positive: (): Rule<number> => ({
        test: (value) => value > 0,
        message: "Must be positive"
    })
};

// ==============================================
// VALIDATOR CLASSES
// ==============================================

export class StringValidator implements Validator<string> {
    private rules: Rule<string>[] = [];

    constructor(...rules: Rule<string>[]) {
        this.rules = rules;
    }

    validate(value: string): ValidationResult {
        return validateString(value, this.rules);
    }

    addRule(rule: Rule<string>): void {
        this.rules.push(rule);
    }
}

export class NumberValidator implements Validator<number> {
    private rules: Rule<number>[] = [];

    constructor(...rules: Rule<number>[]) {
        this.rules = rules;
    }

    validate(value: number): ValidationResult {
        return validateNumber(value, this.rules);
    }

    addRule(rule: Rule<number>): void {
        this.rules.push(rule);
    }
}

// ==============================================
// COMPOSITE VALIDATORS
// ==============================================

export class CompositeValidator<T> implements Validator<T> {
    private validators: Validator<T>[] = [];

    constructor(...validators: Validator<T>[]) {
        this.validators = validators;
    }

    validate(value: T): ValidationResult {
        const allErrors: string[] = [];

        for (const validator of this.validators) {
            const result = validator.validate(value);
            allErrors.push(...result.errors);
        }

        return {
            isValid: allErrors.length === 0,
            errors: allErrors
        };
    }

    addValidator(validator: Validator<T>): void {
        this.validators.push(validator);
    }
}

// ==============================================
// HELPER FUNCTIONS
// ==============================================

export function combineResults(...results: ValidationResult[]): ValidationResult {
    const allErrors = results.flatMap(r => r.errors);
    return {
        isValid: allErrors.length === 0,
        errors: allErrors
    };
}

export function isValidEmail(email: string): boolean {
    return StringRules.email().test(email);
}

export function isValidPhone(phone: string): boolean {
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return phoneRegex.test(phone);
}

// ==============================================
// DEFAULT EXPORT
// ==============================================

export default {
    validateString,
    validateNumber,
    StringRules,
    NumberRules,
    StringValidator,
    NumberValidator,
    CompositeValidator,
    isValidEmail,
    isValidPhone
};