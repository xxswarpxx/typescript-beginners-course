/**
 * Module 03: Functions
 * Example 2: Basic Generics
 */

// ==============================================
// 1. GENERIC IDENTITY FUNCTION
// ==============================================

console.log("=".repeat(60));
console.log("GENERIC IDENTITY FUNCTION");
console.log("=".repeat(60));

// Generic function
function identity<T>(value: T): T {
    return value;
}

// Explicit type parameter
console.log(`identity<number>(42): ${identity<number>(42)}`);
console.log(`identity<string>("hello"): ${identity<string>("hello")}`);
console.log(`identity<boolean>(true): ${identity<boolean>(true)}`);

// Type inference
console.log(`\nWith type inference:`);
console.log(`identity(42): ${identity(42)} (${typeof identity(42)})`);
console.log(`identity("hello"): ${identity("hello")} (${typeof identity("hello")})`);
console.log(`identity([1,2,3]): [${identity([1, 2, 3])}]`);

// ==============================================
// 2. GENERIC ARRAY FUNCTIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC ARRAY FUNCTIONS");
console.log("=".repeat(60));

// First element
function firstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

// Last element
function lastElement<T>(arr: T[]): T | undefined {
    return arr[arr.length - 1];
}

// Reverse array
function reverseArray<T>(arr: T[]): T[] {
    return [...arr].reverse();
}

const numbers = [1, 2, 3, 4, 5];
const strings = ["a", "b", "c", "d"];
const booleans = [true, false, true, false];

console.log(`firstElement(numbers): ${firstElement(numbers)}`);
console.log(`lastElement(numbers): ${lastElement(numbers)}`);
console.log(`reverseArray(numbers): [${reverseArray(numbers)}]`);

console.log(`\nfirstElement(strings): ${firstElement(strings)}`);
console.log(`lastElement(strings): ${lastElement(strings)}`);
console.log(`reverseArray(strings): [${reverseArray(strings)}]`);

// Usamos booleans para demostrar su uso
console.log(`\nfirstElement(booleans): ${firstElement(booleans)}`);
console.log(`lastElement(booleans): ${lastElement(booleans)}`);
console.log(`reverseArray(booleans): [${reverseArray(booleans)}]`);

// ==============================================
// 3. GENERIC WITH MULTIPLE TYPE PARAMETERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC WITH MULTIPLE TYPE PARAMETERS");
console.log("=".repeat(60));

// Pair function
function makePair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

// Zip function
function zip<T, U>(arr1: T[], arr2: U[]): [T, U][] {
    const length = Math.min(arr1.length, arr2.length);
    const result: [T, U][] = [];
    
    for (let i = 0; i < length; i++) {
        result.push([arr1[i], arr2[i]]);
    }
    
    return result;
}

console.log(`makePair(42, "hello"):`, makePair(42, "hello"));
console.log(`makePair(true, [1,2,3]):`, makePair(true, [1, 2, 3]));

const zipped = zip([1, 2, 3, 4], ["a", "b", "c"]);
console.log(`zip([1,2,3], ["a","b","c"]):`, zipped);

// ==============================================
// 4. GENERIC WITH DEFAULT TYPE
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC WITH DEFAULT TYPE");
console.log("=".repeat(60));

// Default type parameter
function createArray<T = string>(length: number, value: T): T[] {
    return Array(length).fill(value);
}

console.log(`createArray(3, "x"):`, createArray(3, "x"));
console.log(`createArray<number>(3, 5):`, createArray<number>(3, 5));
console.log(`createArray<boolean>(3, true):`, createArray<boolean>(3, true));

// ==============================================
// 5. GENERIC FUNCTION WITH CONSTRAINTS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC FUNCTION WITH CONSTRAINTS");
console.log("=".repeat(60));

// Interface for types with length
interface HasLength {
    length: number;
}

// Constrained generic
function logLength<T extends HasLength>(item: T): T {
    console.log(`  Length of ${JSON.stringify(item)}: ${item.length}`);
    return item;
}

logLength("Hello World");
logLength([1, 2, 3, 4, 5]);
logLength({ length: 10, name: "test" });
// logLength(123); // Error: number doesn't have length

// ==============================================
// 6. GENERIC WITH KEYOF CONSTRAINT
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC WITH KEYOF CONSTRAINT");
console.log("=".repeat(60));

// Safe property access
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

// Safe property update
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

setProperty(person, "age", 26);
console.log(`After setProperty, age: ${person.age}`);

// ==============================================
// 7. GENERIC FUNCTION TYPE
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC FUNCTION TYPE");
console.log("=".repeat(60));

// Generic function type
type GenericIdentity<T> = (arg: T) => T;

const numIdentity: GenericIdentity<number> = (x) => x;
const strIdentity: GenericIdentity<string> = (x) => x;
const boolIdentity: GenericIdentity<boolean> = (x) => x;

console.log(`numIdentity(42): ${numIdentity(42)}`);
console.log(`strIdentity("hello"): ${strIdentity("hello")}`);
console.log(`boolIdentity(true): ${boolIdentity(true)}`);

// ==============================================
// 8. GENERIC FUNCTION WITH CALLBACK
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC FUNCTION WITH CALLBACK");
console.log("=".repeat(60));

// Map function
function mapArray<T, U>(arr: T[], callback: (item: T, index: number) => U): U[] {
    return arr.map(callback);
}

// Filter function
function filterArray<T>(arr: T[], predicate: (item: T) => boolean): T[] {
    return arr.filter(predicate);
}

// Reduce function
function reduceArray<T, U>(
    arr: T[],
    callback: (acc: U, item: T, index: number) => U,
    initial: U
): U {
    return arr.reduce(callback, initial);
}

const nums = [1, 2, 3, 4, 5];

const doubled = mapArray(nums, (n) => n * 2);
const even = filterArray(nums, (n) => n % 2 === 0);
const sum = reduceArray(nums, (acc, n) => acc + n, 0);

console.log(`mapArray([1,2,3,4,5], n => n*2): [${doubled}]`);
console.log(`filterArray([1,2,3,4,5], isEven): [${even}]`);
console.log(`reduceArray([1,2,3,4,5], sum, 0): ${sum}`);

// ==============================================
// 9. GENERIC UTILITY FUNCTIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC UTILITY FUNCTIONS");
console.log("=".repeat(60));

// Pluck values
function pluck<T, K extends keyof T>(arr: T[], key: K): T[K][] {
    return arr.map(item => item[key]);
}

// Unique values
function unique<T>(arr: T[]): T[] {
    return [...new Set(arr)];
}

// Shuffle array
function shuffle<T>(arr: T[]): T[] {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

const users = [
    { id: 1, name: "Alice", role: "admin" },
    { id: 2, name: "Bob", role: "user" },
    { id: 3, name: "Charlie", role: "user" },
    { id: 4, name: "Diana", role: "admin" }
];

console.log(`pluck(users, "name"):`, pluck(users, "name"));
console.log(`pluck(users, "role"):`, pluck(users, "role"));
console.log(`unique([1,2,2,3,3,3,4]):`, unique([1, 2, 2, 3, 3, 3, 4]));
console.log(`shuffle([1,2,3,4,5]):`, shuffle([1, 2, 3, 4, 5]));

// ==============================================
// 10. GENERIC FUNCTION WITH MULTIPLE CONSTRAINTS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC WITH MULTIPLE CONSTRAINTS");
console.log("=".repeat(60));

interface Identifiable {
    id: number;
}

interface Timestamped {
    createdAt: Date;
}

// Multiple constraints using intersection
function processItem<T extends Identifiable & Timestamped>(item: T): string {
    return `Item ${item.id} created at ${item.createdAt.toISOString()}`;
}

const validItem = {
    id: 1,
    createdAt: new Date(),
    name: "Test"
};

console.log(processItem(validItem));

// ==============================================
// 11. GENERIC FUNCTION WITH CONDITIONAL LOGIC
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC WITH CONDITIONAL LOGIC");
console.log("=".repeat(60));

// Function that works with both single items and arrays
function wrapInArray<T>(value: T | T[]): T[] {
    if (Array.isArray(value)) {
        return value;
    }
    return [value];
}

console.log(`wrapInArray(42):`, wrapInArray(42));
console.log(`wrapInArray([1,2,3]):`, wrapInArray([1, 2, 3]));

// ==============================================
// 12. PRACTICAL EXAMPLE: CACHE
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL: GENERIC CACHE");
console.log("=".repeat(60));

class Cache<T> {
    private data: Map<string, T> = new Map();

    set(key: string, value: T): void {
        this.data.set(key, value);
        console.log(`  Cached: ${key} ->`, value);
    }

    get(key: string): T | undefined {
        return this.data.get(key);
    }

    has(key: string): boolean {
        return this.data.has(key);
    }

    clear(): void {
        this.data.clear();
    }
}

const numberCache = new Cache<number>();
numberCache.set("age", 25);
numberCache.set("score", 100);
console.log(`numberCache.get("age"): ${numberCache.get("age")}`);

const userCache = new Cache<{ name: string; age: number }>();
userCache.set("user1", { name: "Alice", age: 25 });
console.log(`userCache.get("user1"):`, userCache.get("user1"));

export {};