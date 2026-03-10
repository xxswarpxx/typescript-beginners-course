/**
 * Module 01: TypeScript Basics
 * Example 3: Type Annotations and Functions
 */

// ==============================================
// 1. VARIABLE ANNOTATIONS
// ==============================================

console.log("=".repeat(60));
console.log("VARIABLE ANNOTATIONS");
console.log("=".repeat(60));

// Explicit type annotations
let age: number = 25;
let name: string = "John Doe";
let isActive: boolean = true;
let scores: number[] = [95, 87, 92];
let person: [string, number] = ["Alice", 30];

console.log(`age (number): ${age}`);
console.log(`name (string): ${name}`);
console.log(`isActive (boolean): ${isActive}`);
console.log(`scores (number[]): [${scores}]`);
console.log(`person (tuple): [${person[0]}, ${person[1]}]`);

// Variables without initial value need annotation
let email: string;
email = "john@email.com";  // OK
console.log(`email: ${email}`);

// ==============================================
// 2. FUNCTION PARAMETER ANNOTATIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FUNCTION PARAMETER ANNOTATIONS");
console.log("=".repeat(60));

// Basic function with typed parameters
function greet(name: string): void {
    console.log(`  Hello, ${name}!`);
}

greet("Alice");
// greet(42); // Error: Argument of type 'number' is not assignable to parameter of type 'string'

// Multiple parameters
function add(x: number, y: number): number {
    return x + y;
}

console.log(`\nadd(5, 3): ${add(5, 3)}`);

// Default parameters
function createGreeting(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
}

console.log(`createGreeting("Bob"): ${createGreeting("Bob")}`);
console.log(`createGreeting("Bob", "Hi"): ${createGreeting("Bob", "Hi")}`);

// Optional parameters
function introduce(name: string, age?: number): string {
    if (age !== undefined) {
        return `My name is ${name} and I'm ${age} years old.`;
    }
    return `My name is ${name}.`;
}

console.log(`\nintroduce("Alice"): ${introduce("Alice")}`);
console.log(`introduce("Bob", 30): ${introduce("Bob", 30)}`);

// Rest parameters
function sum(...numbers: number[]): number {
    return numbers.reduce((total, n) => total + n, 0);
}

console.log(`\nsum(1,2,3): ${sum(1, 2, 3)}`);
console.log(`sum(1,2,3,4,5): ${sum(1, 2, 3, 4, 5)}`);

// ==============================================
// 3. FUNCTION RETURN TYPE ANNOTATIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FUNCTION RETURN TYPE ANNOTATIONS");
console.log("=".repeat(60));

// Explicit return type
function multiply(a: number, b: number): number {
    return a * b;
}

function getDetails(): { name: string; age: number } {
    return { name: "Alice", age: 25 };
}

function logError(message: string): void {
    console.error(`  ERROR: ${message}`);
    // No return statement
}

console.log(`multiply(4,5): ${multiply(4, 5)}`);
console.log(`getDetails():`, getDetails());
logError("Something went wrong");

// Arrow functions with return types
const divide = (a: number, b: number): number => {
    if (b === 0) throw new Error("Cannot divide by zero");
    return a / b;
};

console.log(`\ndivide(10,2): ${divide(10, 2)}`);

// Function type expressions
let operation: (x: number, y: number) => number;

operation = add;
console.log(`operation = add: ${operation(5, 3)}`);

operation = multiply;
console.log(`operation = multiply: ${operation(5, 3)}`);

// ==============================================
// 4. OBJECT TYPE ANNOTATIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OBJECT TYPE ANNOTATIONS");
console.log("=".repeat(60));

// Inline object annotation
let user: { name: string; age: number; email?: string } = {
    name: "Alice",
    age: 25,
    email: "alice@email.com"
};

console.log("user:", user);

// Function with object parameter
function printUser(user: { name: string; age: number }): void {
    console.log(`  User: ${user.name}, Age: ${user.age}`);
}

printUser({ name: "Bob", age: 30 });

// Nested objects
let company: {
    name: string;
    address: {
        street: string;
        city: string;
        zipCode: string;
    };
    employees: number;
} = {
    name: "Tech Corp",
    address: {
        street: "123 Main St",
        city: "New York",
        zipCode: "10001"
    },
    employees: 50
};

console.log("\ncompany:", company);
console.log(`  street: ${company.address.street}`);

// ==============================================
// 5. UNION TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("UNION TYPES");
console.log("=".repeat(60));

// Variable can be multiple types
let id: number | string;
id = 123;
console.log(`id as number: ${id}`);

id = "abc123";
console.log(`id as string: ${id}`);

// id = true; // Error: Type 'boolean' is not assignable to type 'number | string'

// Union in function parameter
function displayValue(value: number | string | boolean): void {
    console.log(`  Value: ${value}, Type: ${typeof value}`);
}

displayValue(42);
displayValue("Hello");
displayValue(true);

// Type narrowing with typeof
function processValue(value: number | string): string {
    if (typeof value === "number") {
        return `Number squared: ${value * value}`;
    } else {
        return `String uppercase: ${value.toUpperCase()}`;
    }
}

console.log(`\nprocessValue(5): ${processValue(5)}`);
console.log(`processValue("hello"): ${processValue("hello")}`);

// ==============================================
// 6. TYPE ASSERTIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("TYPE ASSERTIONS");
console.log("=".repeat(60));

// "as" syntax (preferred)
let someValue: unknown = "This is a string";
let strLength: number = (someValue as string).length;
console.log(`someValue length (as syntax): ${strLength}`);

// Angle-bracket syntax (not in .tsx)
let anotherValue: unknown = "Another string";
let anotherLength: number = (<string>anotherValue).length;
console.log(`anotherValue length (angle-bracket): ${anotherLength}`);

// DOM element assertion (simulated for Node)
interface HTMLElement {
    tagName: string;
}

interface HTMLInputElement extends HTMLElement {
    value: string;
    type: string;
}

// Simulating DOM element
function getElement(): unknown {
    return {
        tagName: "INPUT",
        value: "test value",
        type: "text"
    };
}

let inputElement = getElement() as HTMLInputElement;
console.log(`\ninputElement.value: ${inputElement.value}`);
console.log(`inputElement.type: ${inputElement.type}`);

// ==============================================
// 7. TYPE GUARDS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("TYPE GUARDS");
console.log("=".repeat(60));

// typeof type guard
function printAll(value: string | string[] | null): void {
    if (value === null) {
        console.log("  No value");
    } else if (typeof value === "string") {
        console.log(`  String: ${value}`);
    } else if (Array.isArray(value)) {
        console.log(`  Array: ${value.join(", ")}`);
    }
}

printAll(null);
printAll("hello");
printAll(["a", "b", "c"]);

// in operator type guard
type Dog = { bark: () => void };
type Cat = { meow: () => void };

function makeSound(animal: Dog | Cat): void {
    if ("bark" in animal) {
        animal.bark();
    } else {
        animal.meow();
    }
}

makeSound({ bark: () => console.log("  Woof!") });
makeSound({ meow: () => console.log("  Meow!") });

// ==============================================
// 8. PRACTICAL EXAMPLES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL EXAMPLES");
console.log("=".repeat(60));

// Example 1: Calculator function
function calculate(
    operation: "add" | "subtract" | "multiply" | "divide",
    a: number,
    b: number
): number {
    switch (operation) {
        case "add": return a + b;
        case "subtract": return a - b;
        case "multiply": return a * b;
        case "divide":
            if (b === 0) throw new Error("Cannot divide by zero");
            return a / b;
        default:
            throw new Error(`Unknown operation: ${operation}`);
    }
}

console.log("Calculator:");
console.log(`  add(10,5): ${calculate("add", 10, 5)}`);
console.log(`  multiply(10,5): ${calculate("multiply", 10, 5)}`);

// Example 2: Form validator
type ValidationResult = {
    isValid: boolean;
    errors: string[];
};

function validateUserInput(data: {
    username: string;
    email: string;
    age: number | string;
}): ValidationResult {
    const errors: string[] = [];

    if (!data.username || data.username.length < 3) {
        errors.push("Username must be at least 3 characters");
    }

    if (!data.email.includes("@") || !data.email.includes(".")) {
        errors.push("Invalid email format");
    }

    const age = typeof data.age === "string" ? parseInt(data.age) : data.age;
    if (isNaN(age) || age < 18 || age > 120) {
        errors.push("Age must be between 18 and 120");
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

const userInput = {
    username: "jo",
    email: "invalid-email",
    age: "150"
};

const validation = validateUserInput(userInput);
console.log("\nValidation result:");
console.log(`  isValid: ${validation.isValid}`);
console.log(`  errors: ${validation.errors.join(", ")}`);

// Example 3: API response handler
type ApiResponse<T> = {
    success: true;
    data: T;
} | {
    success: false;
    error: string;
    code?: number;
};

function handleResponse<T>(response: ApiResponse<T>): void {
    if (response.success) {
        console.log("  Success:", response.data);
    } else {
        console.log(`  Error ${response.code || 500}: ${response.error}`);
    }
}

handleResponse({ success: true, data: { id: 1, name: "Product" } });
handleResponse({ success: false, error: "Not found", code: 404 });

export {};