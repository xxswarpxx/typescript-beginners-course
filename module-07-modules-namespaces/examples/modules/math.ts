/**
 * Module 07: Modules and Namespaces
 * Example: Math Utilities Module
 */

// ==============================================
// EXPORTING FUNCTIONS AND CONSTANTS
// ==============================================

// Export individual functions
export function add(a: number, b: number): number {
    return a + b;
}

export function subtract(a: number, b: number): number {
    return a - b;
}

export function multiply(a: number, b: number): number {
    return a * b;
}

export function divide(a: number, b: number): number {
    if (b === 0) {
        throw new Error("Division by zero");
    }
    return a / b;
}

// Export constants
export const PI = 3.14159;
export const E = 2.71828;

// ==============================================
// EXPORTING INTERFACES
// ==============================================

export interface Calculator {
    add(a: number, b: number): number;
    subtract(a: number, b: number): number;
    multiply(a: number, b: number): number;
    divide(a: number, b: number): number;
}

export interface MathOperation {
    (a: number, b: number): number;
    description?: string;
}

// ==============================================
// EXPORTING CLASSES
// ==============================================

export class AdvancedMath {
    static factorial(n: number): number {
        if (n < 0) throw new Error("Factorial of negative number");
        if (n <= 1) return 1;
        return n * this.factorial(n - 1);
    }

    static power(base: number, exponent: number): number {
        return Math.pow(base, exponent);
    }

    static fibonacci(n: number): number {
        if (n < 0) throw new Error("Fibonacci of negative number");
        if (n <= 1) return n;
        return this.fibonacci(n - 1) + this.fibonacci(n - 2);
    }
}

// ==============================================
// EXPORTING TYPES
// ==============================================

export type BinaryOperation = (a: number, b: number) => number;
export type UnaryOperation = (a: number) => number;

// ==============================================
// DEFAULT EXPORT
// ==============================================

export default {
    add,
    subtract,
    multiply,
    divide,
    PI,
    E,
    AdvancedMath
};

// ==============================================
// NAMED EXPORTS WITH ALIASES
// ==============================================

export { add as sum, subtract as diff, multiply as prod, divide as quot };
