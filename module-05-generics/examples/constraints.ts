/**
 * Module 05: Generics
 * Example 4: Generic Constraints
 */

// ==============================================
// 1. BASIC CONSTRAINTS (extends)
// ==============================================

console.log("=".repeat(60));
console.log("BASIC CONSTRAINTS (EXTENDS)");
console.log("=".repeat(60));

interface HasLength {
    length: number;
}

function logLength<T extends HasLength>(item: T): T {
    console.log(`  Length of ${item}: ${item.length}`);
    return item;
}

logLength("Hello World");
logLength([1, 2, 3, 4, 5]);
logLength({ length: 10, name: "test" });
// logLength(123); // Error: number doesn't have length

// ==============================================
// 2. KEYOF CONSTRAINT
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("KEYOF CONSTRAINT");
console.log("=".repeat(60));

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

function setProperty<T, K extends keyof T>(obj: T, key: K, value: T[K]): void {
    obj[key] = value;
}

const person = {
    name: "Alice",
    age: 25,
    city: "New York"
};

console.log(`getProperty(person, "name"): ${getProperty(person, "name")}`);
console.log(`getProperty(person, "age"): ${getProperty(person, "age")}`);
// console.log(getProperty(person, "invalid")); // Error

setProperty(person, "age", 26);
console.log(`After setProperty, age: ${person.age}`);

// ==============================================
// 3. MULTIPLE CONSTRAINTS (INTERSECTION)
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE CONSTRAINTS (INTERSECTION)");
console.log("=".repeat(60));

interface Identifiable {
    id: number;
}

interface Timestamped {
    createdAt: Date;
    updatedAt?: Date;
}

function processItem<T extends Identifiable & Timestamped>(item: T): string {
    return `Item ${item.id} created at ${item.createdAt.toISOString()}`;
}

const validItem = {
    id: 1,
    createdAt: new Date(),
    name: "Test",
    value: 100
};

console.log(processItem(validItem));

// ==============================================
// 4. CONSTRUCTOR CONSTRAINT
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONSTRUCTOR CONSTRAINT");
console.log("=".repeat(60));

interface Constructor<T> {
    new (...args: any[]): T;
}

function createInstance<T>(ctor: Constructor<T>, ...args: any[]): T {
    return new ctor(...args);
}

class Person {
    constructor(public name: string, public age: number) {}
}

class Product {
    constructor(public id: number, public name: string, public price: number) {}
}

const alice = createInstance(Person, "Alice", 25);
const laptop = createInstance(Product, 1, "Laptop", 999.99);

console.log(`Person: ${alice.name}, ${alice.age}`);
console.log(`Product: ${laptop.name}, $${laptop.price}`);

// ==============================================
// 5. CONSTRAINT WITH CONDITIONAL LOGIC
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONSTRAINT WITH CONDITIONAL LOGIC");
console.log("=".repeat(60));

function processValue<T>(value: T): T {
    if (typeof value === "string") {
        console.log(`  String length: ${value.length}`);
    } else if (typeof value === "number") {
        console.log(`  Number squared: ${value * value}`);
    } else if (Array.isArray(value)) {
        console.log(`  Array length: ${value.length}`);
    }
    return value;
}

processValue("hello");
processValue(42);
processValue([1, 2, 3]);

// ==============================================
// 6. CONSTRAINT FOR NUMBER OPERATIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONSTRAINT FOR NUMBER OPERATIONS");
console.log("=".repeat(60));

interface Numeric {
    valueOf(): number;
}

function sum<T extends Numeric>(...items: T[]): number {
    return items.reduce((total, item) => total + item.valueOf(), 0);
}

console.log(`sum(1, 2, 3, 4, 5): ${sum(1, 2, 3, 4, 5)}`);
console.log(`sum(1.5, 2.5, 3.5): ${sum(1.5, 2.5, 3.5)}`);

// ==============================================
// 7. CONSTRAINT FOR COMPARABLE TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONSTRAINT FOR COMPARABLE TYPES");
console.log("=".repeat(60));

interface Comparable<T> {
    compareTo(other: T): number;
}

function max<T extends Comparable<T>>(items: T[]): T | null {
    if (items.length === 0) return null;
    
    return items.reduce((max, current) => 
        current.compareTo(max) > 0 ? current : max
    );
}

class NumberWrapper implements Comparable<NumberWrapper> {
    constructor(public value: number) {}

    compareTo(other: NumberWrapper): number {
        return this.value - other.value;
    }

    toString(): string {
        return this.value.toString();
    }
}

const numbers = [5, 2, 8, 1, 9, 3].map(n => new NumberWrapper(n));
const maximum = max(numbers);
console.log(`Max value: ${maximum}`);

// ==============================================
// 8. CONSTRAINT FOR OBJECT TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONSTRAINT FOR OBJECT TYPES");
console.log("=".repeat(60));

function merge<T extends object, U extends object>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const merged = merge(
    { name: "Alice", age: 25 },
    { city: "New York", job: "Engineer" }
);

console.log(`Merged object:`, merged);

// ==============================================
// 9. CONSTRAINT WITH TYPE GUARDS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONSTRAINT WITH TYPE GUARDS");
console.log("=".repeat(60));

function isString(value: any): value is string {
    return typeof value === "string";
}

function processInput<T>(input: T): string {
    if (isString(input)) {
        return `String: ${input.toUpperCase()}`;
    }
    return `Value: ${input}`;
}

console.log(processInput("hello"));
console.log(processInput(42));

// ==============================================
// 10. PRACTICAL: VALIDATION CONSTRAINTS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL: VALIDATION CONSTRAINTS");
console.log("=".repeat(60));

interface ValidationRule<T> {
    validate(value: T): boolean;
    message: string;
}

function validate<T>(value: T, rules: ValidationRule<T>[]): string[] {
    const errors: string[] = [];
    
    for (const rule of rules) {
        if (!rule.validate(value)) {
            errors.push(rule.message);
        }
    }
    
    return errors;
}

const stringRules: ValidationRule<string>[] = [
    {
        validate: (s) => s.length >= 3,
        message: "Must be at least 3 characters"
    },
    {
        validate: (s) => s.length <= 50,
        message: "Must be at most 50 characters"
    },
    {
        validate: (s) => /^[a-zA-Z]+$/.test(s),
        message: "Must contain only letters"
    }
];

const numberRules: ValidationRule<number>[] = [
    {
        validate: (n) => n >= 0,
        message: "Must be non-negative"
    },
    {
        validate: (n) => n <= 100,
        message: "Must be at most 100"
    },
    {
        validate: (n) => Number.isInteger(n),
        message: "Must be an integer"
    }
];

console.log(`validate("hello", stringRules):`, validate("hello", stringRules));
console.log(`validate("a", stringRules):`, validate("a", stringRules));
console.log(`validate("hello123", stringRules):`, validate("hello123", stringRules));

console.log(`\nvalidate(42, numberRules):`, validate(42, numberRules));
console.log(`validate(-5, numberRules):`, validate(-5, numberRules));
console.log(`validate(3.14, numberRules):`, validate(3.14, numberRules));

export {};