/**
 * Module 05: Generics
 * Example 1: Generic Functions
 */

// ==============================================
// 1. BASIC GENERIC FUNCTIONS
// ==============================================

console.log("=".repeat(60));
console.log("BASIC GENERIC FUNCTIONS");
console.log("=".repeat(60));

// Identity function
function identity<T>(value: T): T {
    return value;
}

console.log(`identity<number>(42): ${identity<number>(42)}`);
console.log(`identity<string>("hello"): ${identity<string>("hello")}`);
console.log(`identity<boolean>(true): ${identity<boolean>(true)}`);

// Type inference
console.log(`\nidentity(42): ${identity(42)} (${typeof identity(42)})`);
console.log(`identity("hello"): ${identity("hello")} (${typeof identity("hello")})`);

// ==============================================
// 2. GENERIC ARRAY FUNCTIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC ARRAY FUNCTIONS");
console.log("=".repeat(60));

// First element
function first<T>(arr: T[]): T | undefined {
    return arr[0];
}

// Last element
function last<T>(arr: T[]): T | undefined {
    return arr[arr.length - 1];
}

// Reverse array
function reverse<T>(arr: T[]): T[] {
    return [...arr].reverse();
}

const numbers = [1, 2, 3, 4, 5];
const strings = ["a", "b", "c", "d"];
const booleans = [true, false, true];

console.log(`first([1,2,3,4,5]): ${first(numbers)}`);
console.log(`last([1,2,3,4,5]): ${last(numbers)}`);
console.log(`reverse([1,2,3,4,5]): [${reverse(numbers)}]`);

console.log(`\nfirst(["a","b","c"]): ${first(strings)}`);
console.log(`last(["a","b","c"]): ${last(strings)}`);
console.log(`reverse(["a","b","c"]): [${reverse(strings)}]`);

// Usamos booleans para demostrar su uso
console.log(`\nfirst([true,false,true]): ${first(booleans)}`);
console.log(`last([true,false,true]): ${last(booleans)}`);
console.log(`reverse([true,false,true]): [${reverse(booleans)}]`);

// ==============================================
// 3. GENERIC FUNCTIONS WITH MULTIPLE PARAMETERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE TYPE PARAMETERS");
console.log("=".repeat(60));

// Pair function
function pair<T, U>(first: T, second: U): [T, U] {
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

console.log(`pair<number, string>(42, "hello"):`, pair<number, string>(42, "hello"));
console.log(`pair<string, boolean>("active", true):`, pair("active", true));

const zipped = zip([1, 2, 3], ["a", "b", "c"]);
console.log(`zip([1,2,3], ["a","b","c"]):`, zipped);

// ==============================================
// 4. GENERIC FUNCTIONS WITH CALLBACKS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC FUNCTIONS WITH CALLBACKS");
console.log("=".repeat(60));

// Map function
function map<T, U>(arr: T[], callback: (item: T, index: number) => U): U[] {
    return arr.map(callback);
}

// Filter function
function filter<T>(arr: T[], predicate: (item: T) => boolean): T[] {
    return arr.filter(predicate);
}

// Reduce function
function reduce<T, U>(
    arr: T[],
    callback: (acc: U, item: T, index: number) => U,
    initial: U
): U {
    return arr.reduce(callback, initial);
}

const nums = [1, 2, 3, 4, 5];

const doubled = map(nums, (n) => n * 2);
const even = filter(nums, (n) => n % 2 === 0);
const sum = reduce(nums, (acc, n) => acc + n, 0);

console.log(`map([1,2,3,4,5], n => n*2): [${doubled}]`);
console.log(`filter([1,2,3,4,5], isEven): [${even}]`);
console.log(`reduce([1,2,3,4,5], sum, 0): ${sum}`);

// ==============================================
// 5. GENERIC FUNCTIONS WITH DEFAULT TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC FUNCTIONS WITH DEFAULT TYPES");
console.log("=".repeat(60));

// Default type parameter
function createArray<T = string>(length: number, value: T): T[] {
    return Array(length).fill(value);
}

console.log(`createArray(3, "x"):`, createArray(3, "x"));
console.log(`createArray<number>(3, 5):`, createArray<number>(3, 5));
console.log(`createArray<boolean>(3, true):`, createArray<boolean>(3, true));

// ==============================================
// 6. GENERIC FUNCTION TYPE ALIASES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC FUNCTION TYPE ALIASES");
console.log("=".repeat(60));

type Transformer<T, U> = (input: T) => U;
type Predicate<T> = (value: T) => boolean;
type Comparator<T> = (a: T, b: T) => number;

const toString: Transformer<number, string> = (n) => `Number: ${n}`;
const isEven: Predicate<number> = (n) => n % 2 === 0;
const numberCompare: Comparator<number> = (a, b) => a - b;

console.log(`toString(42): ${toString(42)}`);
console.log(`isEven(4): ${isEven(4)}`);
console.log(`numberCompare(5,3): ${numberCompare(5, 3)}`);

// ==============================================
// 7. GENERIC FUNCTION COMPOSITION
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC FUNCTION COMPOSITION");
console.log("=".repeat(60));

function compose<T, U, V>(f: (x: U) => V, g: (x: T) => U): (x: T) => V {
    return (x: T) => f(g(x));
}

const add1 = (x: number) => x + 1;
const double = (x: number) => x * 2;
const add1ThenDouble = compose(double, add1);

console.log(`add1ThenDouble(5): ${add1ThenDouble(5)}`);

// ==============================================
// 8. PRACTICAL: GENERIC API FUNCTION
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL: GENERIC API FUNCTION");
console.log("=".repeat(60));

interface ApiResponse<T> {
    data: T;
    status: number;
    message: string;
}

async function fetchApi<T>(url: string): Promise<ApiResponse<T>> {
    // Simulate API call - usamos el parámetro url para logging
    console.log(`  Fetching from URL: ${url}`);
    
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                data: { id: 1, name: "Test" } as T,
                status: 200,
                message: "Success"
            });
        }, 100);
    });
}

interface User {
    id: number;
    name: string;
}

interface Product {
    id: number;
    price: number;
    name?: string; // Añadimos name opcional para que coincida con la estructura
}

async function testApi() {
    console.log("  Making API calls with different URLs:");
    
    const userResponse = await fetchApi<User>("/users/1");
    console.log("  User API response:", userResponse.data.name);

    const productResponse = await fetchApi<Product>("/products/1");
    console.log("  Product API response:", productResponse.data.price);
    
    // Demostramos otra URL diferente
    const anotherResponse = await fetchApi<User>("/users/2");
    console.log("  Another response status:", anotherResponse.status);
}

testApi();

export {};