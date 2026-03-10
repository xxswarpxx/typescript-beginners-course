/**
 * Module 01: TypeScript Basics
 * Example 1: Hello World and Basic Setup
 */

// ==============================================
// 1. HELLO WORLD - First TypeScript Program
// ==============================================

console.log("=".repeat(50));
console.log("HELLO TYPESCRIPT!");
console.log("=".repeat(50));

// Simple greeting
let message: string = "Welcome to TypeScript!";
console.log(message);

// Template strings (backticks)
let name: string = "Student";
let greeting: string = `Hello, ${name}! Ready to learn TypeScript?`;
console.log(greeting);

// ==============================================
// 2. BASIC TYPES DEMONSTRATION
// ==============================================

console.log("\n" + "=".repeat(50));
console.log("BASIC TYPES");
console.log("=".repeat(50));

// Number
let age: number = 25;
let price: number = 19.99;
let hex: number = 0xFF; // 255 in hex
let binary: number = 0b1010; // 10 in binary

console.log(`age (number): ${age}`);
console.log(`price (number): ${price}`);
console.log(`hex (0xFF): ${hex}`);
console.log(`binary (0b1010): ${binary}`);

// String
let firstName: string = "John";
let lastName: string = 'Doe';
let fullName: string = `Hello ${firstName} ${lastName}`;

console.log(`\nfirstName (string): ${firstName}`);
console.log(`lastName (string): ${lastName}`);
console.log(`fullName (template): ${fullName}`);

// Boolean
let isDone: boolean = false;
let isActive: boolean = true;
let isEven: boolean = (10 % 2 === 0);

console.log(`\nisDone (boolean): ${isDone}`);
console.log(`isActive (boolean): ${isActive}`);
console.log(`10 is even? ${isEven}`);

// ==============================================
// 3. TYPE INFERENCE
// ==============================================

console.log("\n" + "=".repeat(50));
console.log("TYPE INFERENCE");
console.log("=".repeat(50));

// TypeScript infers these types automatically
let inferredNumber = 42;        // TypeScript infers 'number'
let inferredString = "Hello";    // TypeScript infers 'string'
let inferredBoolean = true;      // TypeScript infers 'boolean'

console.log(`inferredNumber: ${inferredNumber} (${typeof inferredNumber})`);
console.log(`inferredString: ${inferredString} (${typeof inferredString})`);
console.log(`inferredBoolean: ${inferredBoolean} (${typeof inferredBoolean})`);

// This would cause an error:
// inferredNumber = "string"; // Error: Type 'string' is not assignable to type 'number'

// ==============================================
// 4. MULTIPLE VARIABLE DECLARATIONS
// ==============================================

console.log("\n" + "=".repeat(50));
console.log("MULTIPLE VARIABLES");
console.log("=".repeat(50));

// Multiple variables on one line (not recommended for readability)
let a: number = 1, b: number = 2, c: number = 3;
console.log(`a=${a}, b=${b}, c=${c}`);

// Better approach
let x: number = 10;
let y: number = 20;
let z: number = 30;
console.log(`x=${x}, y=${y}, z=${z}`);

// ==============================================
// 5. CONSTANTS
// ==============================================

console.log("\n" + "=".repeat(50));
console.log("CONSTANTS");
console.log("=".repeat(50));

const PI: number = 3.14159;
const COURSE_NAME: string = "TypeScript Basics";
const MAX_STUDENTS: number = 30;

console.log(`PI: ${PI}`);
console.log(`Course: ${COURSE_NAME}`);
console.log(`Max Students: ${MAX_STUDENTS}`);

// This would cause an error:
// PI = 3.14; // Error: Cannot assign to 'PI' because it is a constant

// ==============================================
// 6. CONSOLE OUTPUT METHODS
// ==============================================

console.log("\n" + "=".repeat(50));
console.log("CONSOLE OUTPUT METHODS");
console.log("=".repeat(50));

// Different console methods
console.log("Regular log message");
console.warn("Warning message");
console.error("Error message");
console.info("Info message");

// Grouped console output
console.group("User Details");
console.log("Name: Alice");
console.log("Age: 25");
console.log("City: New York");
console.groupEnd();

// Table output
const users = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 28 }
];
console.table(users);

// ==============================================
// 7. COMPILATION AND EXECUTION NOTES
// ==============================================

console.log("\n" + "=".repeat(50));
console.log("COMPILATION NOTES");
console.log("=".repeat(50));

console.log("To compile this file:");
console.log("  tsc hello-world.ts");
console.log("\nTo run the compiled JavaScript:");
console.log("  node hello-world.js");
console.log("\nTo compile and run in one command:");
console.log("  ts-node hello-world.ts");

// Export nothing (to avoid "cannot be compiled under isolatedModules" error)
export {};