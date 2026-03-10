/**
 * Module 07: Modules and Namespaces
 * Example: Main Application
 */

// ==============================================
// IMPORTING NAMED EXPORTS
// ==============================================

import {
    add,
    subtract,
    multiply,
    divide,
    PI,
    E,
    AdvancedMath
} from '../modules/math.js';

import {
    StringValidator,
    NumberValidator,
    StringRules,
    NumberRules,
    isValidEmail,
    isValidPhone
} from './validation.js';

// ==============================================
// IMPORTING DEFAULT EXPORTS
// ==============================================

import mathUtils from '../modules/math.js';
import validationUtils from './validation.js';

// ==============================================
// IMPORTING WITH ALIASES
// ==============================================

import { sum, diff, prod, quot } from '../modules/math.js';

// ==============================================
// IMPORTING ALL AS NAMESPACE
// ==============================================

import * as MathNS from '../modules/math.js';
import * as ValidationNS from './validation.js';

// ==============================================
// DYNAMIC IMPORT
// ==============================================

async function loadModule() {
    try {
        const module = await import('../modules/math.js');
        console.log('  Module loaded dynamically');
        console.log(`  Dynamic add: ${module.add(10, 5)}`);
    } catch (error) {
        console.error('  Failed to load module:', error);
    }
}

// ==============================================
// USING IMPORTED FUNCTIONS
// ==============================================

console.log("=== USING IMPORTED MATH FUNCTIONS ===\n");

console.log(`add(10, 5): ${add(10, 5)}`);
console.log(`subtract(10, 5): ${subtract(10, 5)}`);
console.log(`multiply(10, 5): ${multiply(10, 5)}`);
console.log(`divide(10, 5): ${divide(10, 5)}`);

console.log(`\nPI: ${PI}`);
console.log(`E: ${E}`);

console.log(`\nAdvancedMath.factorial(5): ${AdvancedMath.factorial(5)}`);
console.log(`AdvancedMath.fibonacci(10): ${AdvancedMath.fibonacci(10)}`);

// ==============================================
// USING IMPORTED VALIDATION
// ==============================================

console.log("\n=== USING IMPORTED VALIDATION ===\n");

// Create validators
const nameValidator = new StringValidator(
    StringRules.required(),
    StringRules.minLength(3),
    StringRules.maxLength(50)
);

const ageValidator = new NumberValidator(
    NumberRules.required(),
    NumberRules.min(18),
    NumberRules.max(120),
    NumberRules.integer()
);

// Test validation
const nameResult = nameValidator.validate("Alice");
const ageResult = ageValidator.validate(25);

console.log(`Name validation: ${nameResult.isValid ? '✅' : '❌'}`);
if (!nameResult.isValid) console.log(`  Errors: ${nameResult.errors.join(', ')}`);

console.log(`Age validation: ${ageResult.isValid ? '✅' : '❌'}`);
if (!ageResult.isValid) console.log(`  Errors: ${ageResult.errors.join(', ')}`);

console.log(`\nisValidEmail('test@email.com'): ${isValidEmail('test@email.com')}`);
console.log(`isValidPhone('555-123-4567'): ${isValidPhone('555-123-4567')}`);

// ==============================================
// USING ALIASED IMPORTS
// ==============================================

console.log("\n=== USING ALIASED IMPORTS ===\n");

console.log(`sum(10, 5): ${sum(10, 5)}`);
console.log(`diff(10, 5): ${diff(10, 5)}`);
console.log(`prod(10, 5): ${prod(10, 5)}`);
console.log(`quot(10, 5): ${quot(10, 5)}`);

// ==============================================
// USING NAMESPACE IMPORTS
// ==============================================

console.log("\n=== USING NAMESPACE IMPORTS ===\n");

console.log(`MathNS.add(20, 10): ${MathNS.add(20, 10)}`);
console.log(`MathNS.AdvancedMath.power(2, 8): ${MathNS.AdvancedMath.power(2, 8)}`);

const emailValidator = new ValidationNS.StringValidator(
    ValidationNS.StringRules.required(),
    ValidationNS.StringRules.email()
);

const emailResult = emailValidator.validate("test@email.com");
console.log(`Email validation: ${emailResult.isValid ? '✅' : '❌'}`);

// ==============================================
// USING DEFAULT IMPORTS
// ==============================================

console.log("\n=== USING DEFAULT IMPORTS ===\n");

console.log(`mathUtils.add(15, 7): ${mathUtils.add(15, 7)}`);
console.log(`mathUtils.AdvancedMath.factorial(6): ${mathUtils.AdvancedMath.factorial(6)}`);

const phoneValidator = new validationUtils.StringValidator(
    validationUtils.StringRules.required(),
    {
        test: (value: string) => validationUtils.isValidPhone(value),
        message: "Invalid phone number"
    }
);

const phoneResult = phoneValidator.validate("555-123-4567");
console.log(`Phone validation: ${phoneResult.isValid ? '✅' : '❌'}`);

// ==============================================
// DYNAMIC IMPORT DEMO
// ==============================================

console.log("\n=== DYNAMIC IMPORT ===\n");
await loadModule();

// ==============================================
// TYPESCRIPT-SPECIFIC MODULE FEATURES
// ==============================================

console.log("\n=== TYPESCRIPT MODULE FEATURES ===\n");

// Type-only imports (for type safety)
import type { Calculator, MathOperation } from '../modules/math.js';
import type { Validator, ValidationResult } from './validation.js';

// Using imported types
const operations: Calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => a / b
};

const result: ValidationResult = {
    isValid: true,
    errors: []
};

console.log('TypeScript supports type-only imports for better type safety');

// Re-exporting (this would normally be in another file)
export { add as addPublic, subtract as subtractPublic } from '../modules/math.js';
export { StringValidator as StringValidatorPublic } from './validation.js';