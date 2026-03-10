# Module 03: Functions - Solutions

## Solution 1: Basic Functions

```typescript
// 1. Add function
function add(a: number, b: number): number {
    return a + b;
}

// 2. Greet function
function greet(name: string): string {
    return `Hello, ${name}!`;
}

// 3. IsEven function
function isEven(num: number): boolean {
    return num % 2 === 0;
}

// 4. Log message function
function logMessage(message: string): void {
    console.log(`[LOG] ${message}`);
}

// Test all functions
console.log("=== BASIC FUNCTIONS ===\n");

console.log(`add(5, 3) = ${add(5, 3)}`);
console.log(`add(10, -2) = ${add(10, -2)}`);

console.log(`\ngreet("Alice") = ${greet("Alice")}`);
console.log(`greet("Bob") = ${greet("Bob")}`);

console.log(`\nisEven(4) = ${isEven(4)}`);
console.log(`isEven(7) = ${isEven(7)}`);
console.log(`isEven(0) = ${isEven(0)}`);

logMessage("Testing log function");
logMessage("Another message");

// Arrow function versions
const addArrow = (a: number, b: number): number => a + b;
const greetArrow = (name: string): string => `Hello, ${name}!`;
const isEvenArrow = (num: number): boolean => num % 2 === 0;

console.log("\n=== ARROW FUNCTIONS ===");
console.log(`addArrow(5,3): ${addArrow(5, 3)}`);
console.log(`greetArrow("Charlie"): ${greetArrow("Charlie")}`);
console.log(`isEvenArrow(6): ${isEvenArrow(6)}`);
```

## Solution 2: Optional and Default Parameters

```typescript
// 1. Create user function
function createUser(
    name: string,
    age?: number,
    email?: string,
    isActive: boolean = true
): object {
    const user: any = { name, isActive };
    
    if (age !== undefined) {
        user.age = age;
    }
    
    if (email !== undefined) {
        user.email = email;
    }
    
    return user;
}

// 2. Format date function
function formatDate(date: Date, format: string = "YYYY-MM-DD"): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    switch (format) {
        case "YYYY-MM-DD":
            return `${year}-${month}-${day}`;
        case "MM/DD/YYYY":
            return `${month}/${day}/${year}`;
        case "DD/MM/YYYY":
            return `${day}/${month}/${year}`;
        default:
            return `${year}-${month}-${day}`;
    }
}

// 3. Calculate price function
function calculatePrice(
    basePrice: number,
    tax: number = 0.08,
    discount?: number
): number {
    let price = basePrice * (1 + tax);
    
    if (discount !== undefined) {
        price -= discount;
    }
    
    return price;
}

// Test all functions
console.log("=== OPTIONAL AND DEFAULT PARAMETERS ===\n");

console.log("createUser:");
console.log(`  createUser("Alice"):`, createUser("Alice"));
console.log(`  createUser("Bob", 25):`, createUser("Bob", 25));
console.log(`  createUser("Charlie", 30, "charlie@email.com"):`, 
    createUser("Charlie", 30, "charlie@email.com"));
console.log(`  createUser("David", 28, "david@email.com", false):`, 
    createUser("David", 28, "david@email.com", false));

const today = new Date();
console.log(`\nformatDate:`);
console.log(`  formatDate(today): ${formatDate(today)}`);
console.log(`  formatDate(today, "MM/DD/YYYY"): ${formatDate(today, "MM/DD/YYYY")}`);
console.log(`  formatDate(today, "DD/MM/YYYY"): ${formatDate(today, "DD/MM/YYYY")}`);

console.log(`\ncalculatePrice:`);
console.log(`  calculatePrice(100): $${calculatePrice(100).toFixed(2)}`);
console.log(`  calculatePrice(100, 0.1): $${calculatePrice(100, 0.1).toFixed(2)}`);
console.log(`  calculatePrice(100, 0.1, 20): $${calculatePrice(100, 0.1, 20).toFixed(2)}`);
```

## Solution 3: Rest Parameters

```typescript
// 1. Sum function
function sum(...numbers: number[]): number {
    return numbers.reduce((total, n) => total + n, 0);
}

// 2. Average function
function average(...numbers: number[]): number {
    if (numbers.length === 0) return 0;
    return sum(...numbers) / numbers.length;
}

// 3. Max function
function max(...numbers: number[]): number {
    if (numbers.length === 0) throw new Error("Cannot find max of empty array");
    return Math.max(...numbers);
}

// 4. Merge strings function
function mergeStrings(separator: string, ...strings: string[]): string {
    return strings.join(separator);
}

// 5. Create product function
function createProduct(
    name: string,
    price: number,
    category: string,
    ...tags: string[]
): object {
    return {
        name,
        price,
        category,
        tags: tags.length > 0 ? tags : undefined
    };
}

// Test all functions
console.log("=== REST PARAMETERS ===\n");

console.log(`sum(1,2,3,4) = ${sum(1, 2, 3, 4)}`);
console.log(`sum(10,20) = ${sum(10, 20)}`);
console.log(`sum(1,2,3,4,5,6,7,8,9,10) = ${sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)}`);

console.log(`\naverage(10,20,30) = ${average(10, 20, 30)}`);
console.log(`average(5,5,5,5) = ${average(5, 5, 5, 5)}`);

console.log(`\nmax(5,2,8,1,9) = ${max(5, 2, 8, 1, 9)}`);
console.log(`max(100, 200, 150) = ${max(100, 200, 150)}`);

console.log(`\nmergeStrings("-", "a", "b", "c") = ${mergeStrings("-", "a", "b", "c")}`);
console.log(`mergeStrings(" ", "Hello", "World") = ${mergeStrings(" ", "Hello", "World")}`);

console.log(`\ncreateProduct("Laptop", 999, "electronics", "gaming", "portable"):`, 
    createProduct("Laptop", 999, "electronics", "gaming", "portable"));
console.log(`createProduct("Mouse", 29.99, "accessories"):`, 
    createProduct("Mouse", 29.99, "accessories"));

// Function with rest and regular parameters
function processItems(operation: string, ...items: number[]): number[] {
    switch (operation) {
        case "double": return items.map(x => x * 2);
        case "square": return items.map(x => x * x);
        default: return items;
    }
}

console.log(`\nprocessItems("double", 1,2,3):`, processItems("double", 1, 2, 3));
console.log(`processItems("square", 1,2,3):`, processItems("square", 1, 2, 3));
```

## Solution 4: Function Overloads

```typescript
// 1. Format function overloads
function format(value: number): string;
function format(value: string): string;
function format(value: Date): string;
function format(value: boolean): string;
function format(value: any): string {
    if (typeof value === "number") {
        return `$${value.toFixed(2)}`;
    } else if (typeof value === "string") {
        return value.toUpperCase();
    } else if (value instanceof Date) {
        const year = value.getFullYear();
        const month = String(value.getMonth() + 1).padStart(2, '0');
        const day = String(value.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    } else if (typeof value === "boolean") {
        return value ? "YES" : "NO";
    }
    return String(value);
}

// 2. Convert function overloads
function convert(value: number): string;
function convert(value: string): number;
function convert(value: boolean): string;
function convert(value: any): any {
    if (typeof value === "number") {
        return value.toString();
    } else if (typeof value === "string") {
        const num = parseFloat(value);
        if (isNaN(num)) {
            throw new Error(`Cannot convert "${value}" to number`);
        }
        return num;
    } else if (typeof value === "boolean") {
        return value ? "true" : "false";
    }
    throw new Error(`Unsupported type: ${typeof value}`);
}

// 3. Get display value overloads
function getDisplayValue(value: number): string;
function getDisplayValue(value: string): string;
function getDisplayValue(value: Date): string;
function getDisplayValue(value: any): string {
    if (typeof value === "number") {
        return `Number: ${value}`;
    } else if (typeof value === "string") {
        return `String: "${value}"`;
    } else if (value instanceof Date) {
        return `Date: ${value.toLocaleDateString()}`;
    }
    return `Value: ${value}`;
}

// Test overloads
console.log("=== FUNCTION OVERLOADS ===\n");

console.log("format overloads:");
console.log(`  format(42) → ${format(42)}`);
console.log(`  format("hello") → ${format("hello")}`);
console.log(`  format(new Date()) → ${format(new Date())}`);
console.log(`  format(true) → ${format(true)}`);
console.log(`  format(false) → ${format(false)}`);

console.log("\nconvert overloads:");
console.log(`  convert(123) → ${convert(123)} (${typeof convert(123)})`);
console.log(`  convert("456") → ${convert("456")} (${typeof convert("456")})`);
console.log(`  convert(true) → ${convert(true)} (${typeof convert(true)})`);

try {
    convert("abc");
} catch (error) {
    console.log(`  convert("abc") → Error: ${(error as Error).message}`);
}

console.log("\ngetDisplayValue overloads:");
console.log(`  getDisplayValue(42) → ${getDisplayValue(42)}`);
console.log(`  getDisplayValue("hello") → ${getDisplayValue("hello")}`);
console.log(`  getDisplayValue(new Date()) → ${getDisplayValue(new Date())}`);

// Practical example: search function overloads
interface User {
    id: number;
    name: string;
    email: string;
}

const users: User[] = [
    { id: 1, name: "Alice", email: "alice@email.com" },
    { id: 2, name: "Bob", email: "bob@email.com" },
    { id: 3, name: "Charlie", email: "charlie@email.com" }
];

function findUser(id: number): User | undefined;
function findUser(email: string): User | undefined;
function findUser(name: string, byName: true): User | undefined;
function findUser(value: string | number, byName?: boolean): User | undefined {
    if (typeof value === "number") {
        return users.find(u => u.id === value);
    } else if (byName) {
        return users.find(u => u.name.toLowerCase() === value.toLowerCase());
    } else {
        return users.find(u => u.email.toLowerCase() === value.toLowerCase());
    }
}

console.log("\nsearch overloads:");
console.log(`  findUser(2):`, findUser(2));
console.log(`  findUser("bob@email.com"):`, findUser("bob@email.com"));
console.log(`  findUser("Charlie", true):`, findUser("Charlie", true));
```

## Solution 5: Generic Functions

```typescript
// 1. Identity function
function identity<T>(value: T): T {
    return value;
}

// 2. Reverse array function
function reverseArray<T>(array: T[]): T[] {
    return [...array].reverse();
}

// 3. First element function
function first<T>(array: T[]): T | undefined {
    return array[0];
}

// 4. Last element function
function last<T>(array: T[]): T | undefined {
    return array[array.length - 1];
}

// 5. Zip function
function zip<T, U>(array1: T[], array2: U[]): [T, U][] {
    const length = Math.min(array1.length, array2.length);
    const result: [T, U][] = [];
    
    for (let i = 0; i < length; i++) {
        result.push([array1[i], array2[i]]);
    }
    
    return result;
}

// Test generic functions
console.log("=== GENERIC FUNCTIONS ===\n");

console.log(`identity(42): ${identity(42)} (${typeof identity(42)})`);
console.log(`identity("hello"): ${identity("hello")} (${typeof identity("hello")})`);
console.log(`identity(true): ${identity(true)} (${typeof identity(true)})`);

console.log(`\nreverseArray([1,2,3]): [${reverseArray([1, 2, 3])}]`);
console.log(`reverseArray(["a","b","c"]): [${reverseArray(["a", "b", "c"])}]`);

console.log(`\nfirst([1,2,3]): ${first([1, 2, 3])}`);
console.log(`first(["a","b","c"]): ${first(["a", "b", "c"])}`);
console.log(`first([]): ${first([])}`);

console.log(`\nlast([1,2,3]): ${last([1, 2, 3])}`);
console.log(`last(["a","b","c"]): ${last(["a", "b", "c"])}`);

console.log(`\nzip([1,2], ["a","b"]):`, zip([1, 2], ["a", "b"]));
console.log(`zip([1,2,3], ["a","b"]):`, zip([1, 2, 3], ["a", "b"]));

// Generic function with multiple type parameters
function pair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

console.log(`\npair(42, "hello"):`, pair(42, "hello"));
console.log(`pair(true, [1,2,3]):`, pair(true, [1, 2, 3]));

// Generic function with default type
function createArray<T = string>(length: number, value: T): T[] {
    return Array(length).fill(value);
}

console.log(`\ncreateArray(3, "x"):`, createArray(3, "x"));
console.log(`createArray<number>(3, 5):`, createArray<number>(3, 5));
```

## Solution 6: Generic Constraints

```typescript
// 1. Log length function (constrained to types with length)
interface HasLength {
    length: number;
}

function logLength<T extends HasLength>(item: T): T {
    console.log(`  Length: ${item.length}`);
    return item;
}

// 2. Get property function
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

// 3. Merge function
function merge<T extends object, U extends object>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

// 4. Pluck function
function pluck<T, K extends keyof T>(array: T[], key: K): T[K][] {
    return array.map(item => item[key]);
}

// 5. Group by function
function groupBy<T, K extends keyof T>(array: T[], key: K): Map<T[K], number> {
    const map = new Map<T[K], number>();
    
    array.forEach(item => {
        const value = item[key];
        map.set(value, (map.get(value) || 0) + 1);
    });
    
    return map;
}

// Test constrained generics
console.log("=== GENERIC CONSTRAINTS ===\n");

console.log("logLength:");
logLength("hello");
logLength([1, 2, 3, 4]);
logLength({ length: 10, name: "test" });
// logLength(123); // Error: number doesn't have length

console.log("\ngetProperty:");
const obj = { name: "Alice", age: 25, city: "New York" };
console.log(`  getProperty(obj, "name"): ${getProperty(obj, "name")}`);
console.log(`  getProperty(obj, "age"): ${getProperty(obj, "age")}`);
// getProperty(obj, "invalid"); // Error

console.log("\nmerge:");
const merged = merge({ name: "Alice" }, { age: 25 });
console.log("  merged:", merged);

console.log("\npluck:");
const users = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 35 }
];
console.log("  pluck(users, 'name'):", pluck(users, "name"));
console.log("  pluck(users, 'age'):", pluck(users, "age"));

console.log("\ngroupBy:");
const items = [
    { type: "A", value: 1 },
    { type: "B", value: 2 },
    { type: "A", value: 3 },
    { type: "C", value: 4 },
    { type: "B", value: 5 }
];
const grouped = groupBy(items, "type");
console.log("  groupBy(items, 'type'):");
grouped.forEach((count, type) => {
    console.log(`    ${type}: ${count}`);
});
```

## Solution 7: Function Types

```typescript
// 1. Binary operation type
type BinaryOperation = (a: number, b: number) => number;

// 2. Unary operation type
type UnaryOperation = (a: number) => number;

// 3. String transformer type
type StringTransformer = (input: string) => string;

// 4. Predicate type
type Predicate<T> = (value: T) => boolean;

// 5. Comparator type
type Comparator<T> = (a: T, b: T) => number;

// Implement binary operations
const add: BinaryOperation = (a, b) => a + b;
const subtract: BinaryOperation = (a, b) => a - b;
const multiply: BinaryOperation = (a, b) => a * b;
const divide: BinaryOperation = (a, b) => {
    if (b === 0) throw new Error("Division by zero");
    return a / b;
};
const power: BinaryOperation = (a, b) => Math.pow(a, b);

// Implement unary operations
const square: UnaryOperation = (a) => a * a;
const cube: UnaryOperation = (a) => a * a * a;
const negate: UnaryOperation = (a) => -a;

// Implement string transformers
const uppercase: StringTransformer = (s) => s.toUpperCase();
const lowercase: StringTransformer = (s) => s.toLowerCase();
const reverse: StringTransformer = (s) => s.split('').reverse().join('');
const capitalize: StringTransformer = (s) => {
    if (s.length === 0) return s;
    return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
};

// Implement predicates
const isEven: Predicate<number> = (n) => n % 2 === 0;
const isPositive: Predicate<number> = (n) => n > 0;
const isString: Predicate<any> = (value) => typeof value === "string";
const isNumber: Predicate<any> = (value) => typeof value === "number";

// Implement comparators
const numericCompare: Comparator<number> = (a, b) => a - b;
const stringCompare: Comparator<string> = (a, b) => a.localeCompare(b);
const descendingCompare: Comparator<number> = (a, b) => b - a;

// Test function types
console.log("=== FUNCTION TYPES ===\n");

console.log("Binary Operations:");
console.log(`  add(5,3) = ${add(5, 3)}`);
console.log(`  subtract(10,4) = ${subtract(10, 4)}`);
console.log(`  multiply(6,7) = ${multiply(6, 7)}`);
console.log(`  divide(15,3) = ${divide(15, 3)}`);
console.log(`  power(2,8) = ${power(2, 8)}`);

console.log("\nUnary Operations:");
console.log(`  square(4) = ${square(4)}`);
console.log(`  cube(3) = ${cube(3)}`);
console.log(`  negate(42) = ${negate(42)}`);

console.log("\nString Transformers:");
console.log(`  uppercase("hello") = ${uppercase("hello")}`);
console.log(`  lowercase("WORLD") = ${lowercase("WORLD")}`);
console.log(`  reverse("hello") = ${reverse("hello")}`);
console.log(`  capitalize("hELLO") = ${capitalize("hELLO")}`);

console.log("\nPredicates:");
console.log(`  isEven(4) = ${isEven(4)}`);
console.log(`  isEven(5) = ${isEven(5)}`);
console.log(`  isPositive(-3) = ${isPositive(-3)}`);
console.log(`  isString("hello") = ${isString("hello")}`);
console.log(`  isString(42) = ${isString(42)}`);

console.log("\nComparators:");
const numbers = [5, 2, 8, 1, 9, 3];
console.log(`  Original: [${numbers}]`);
console.log(`  Ascending: [${[...numbers].sort(numericCompare)}]`);
console.log(`  Descending: [${[...numbers].sort(descendingCompare)}]`);

const strings = ["banana", "apple", "cherry", "date"];
console.log(`\n  Strings: [${strings}]`);
console.log(`  Sorted: [${[...strings].sort(stringCompare)}]`);

// Higher-order function using function types
function operateOnArray<T>(
    array: T[],
    operation: (item: T) => T
): T[] {
    return array.map(operation);
}

console.log("\nHigher-order function:");
console.log(`  operateOnArray([1,2,3], square): [${operateOnArray([1, 2, 3], square)}]`);
console.log(`  operateOnArray(["a","b","c"], uppercase): [${operateOnArray(["a", "b", "c"], uppercase)}]`);

// Function returning function type
function createMultiplier(factor: number): UnaryOperation {
    return (x) => x * factor;
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log("\nFunction factory:");
console.log(`  double(5) = ${double(5)}`);
console.log(`  triple(5) = ${triple(5)}`);
```

## Solution 8: Higher-Order Functions

```typescript

// 1. multiplyBy - returns multiplier function
function multiplyBy(factor: number): (value: number) => number {
    return (value: number) => value * factor;
}

// 2. createValidator - returns validation function
function createValidator(min: number, max: number): (value: number) => boolean {
    return (value: number) => value >= min && value <= max;
}

// 3. createFormatter - returns string formatter
function createFormatter(formatFn: (s: string) => string): (s: string) => string {
    return (s: string) => formatFn(s);
}

// 4. compose - combines two functions (right to left)
function compose<T, U, V>(f: (x: U) => V, g: (x: T) => U): (x: T) => V {
    return (x: T) => f(g(x));
}

// 5. pipe - combines functions left to right
function pipe<T, U, V>(f: (x: T) => U, g: (x: U) => V): (x: T) => V {
    return (x: T) => g(f(x));
}

// 6. memoize - caches function results
function memoize<T, U>(fn: (arg: T) => U): (arg: T) => U {
    const cache = new Map<T, U>();
    
    return (arg: T) => {
        if (cache.has(arg)) {
            console.log(`  [CACHE HIT] ${arg} → ${cache.get(arg)}`);
            return cache.get(arg)!;
        }
        
        const result = fn(arg);
        cache.set(arg, result);
        console.log(`  [CACHE MISS] ${arg} → ${result}`);
        return result;
    };
}

// Test higher-order functions
console.log("=== HIGHER-ORDER FUNCTIONS ===\n");

// Test multiplyBy
const double2 = multiplyBy(2);
const triple2 = multiplyBy(3);
console.log("multiplyBy:");
console.log(`  double2(5) = ${double2(5)}`);
console.log(`  triple2(5) = ${triple2(5)}`);

// Test createValidator
const isAdult = createValidator(18, 120);
const isTeenager = createValidator(13, 19);
console.log("\ncreateValidator:");
console.log(`  isAdult(25) = ${isAdult(25)}`);
console.log(`  isAdult(15) = ${isAdult(15)}`);
console.log(`  isTeenager(16) = ${isTeenager(16)}`);

// Test createFormatter
const exclaim = createFormatter((s) => s + "!");
const question = createFormatter((s) => s + "?");
console.log("\ncreateFormatter:");
console.log(`  exclaim("Hello") = ${exclaim("Hello")}`);
console.log(`  question("Hello") = ${question("Hello")}`);

// Test compose
const add1 = (x: number) => x + 1;
const square2 = (x: number) => x * x;
const add1ThenSquare = compose(square2, add1);
console.log("\ncompose:");
console.log(`  add1ThenSquare(5) = ${add1ThenSquare(5)} (square(add1(5)))`);

// Test pipe
const add1ThenSquare2 = pipe(add1, square2);
console.log("\npipe:");
console.log(`  add1ThenSquare2(5) = ${add1ThenSquare2(5)} (square(add1(5)))`);

// Test memoize
const fib = memoize((n: number): number => {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
});

console.log("\nmemoize:");
console.log(`  fib(10) = ${fib(10)}`);
console.log(`  fib(10) = ${fib(10)} (cached)`);
console.log(`  fib(11) = ${fib(11)}`);

// Additional: once function (executes only once)
function once<T extends (...args: any[]) => any>(fn: T): T {
    let called = false;
    let result: ReturnType<T>;
    
    return ((...args: Parameters<T>) => {
        if (!called) {
            result = fn(...args);
            called = true;
        }
        return result;
    }) as T;
}

const initialize = once(() => {
    console.log("  Initializing...");
    return { initialized: true };
});

console.log("\nonce:");
console.log(`  first call:`, initialize());
console.log(`  second call:`, initialize()); // Won't run initialization again

// Additional: debounce (simplified)
function debounce<T extends (...args: any[]) => any>(
    fn: T,
    delay: number
): (...args: Parameters<T>) => void {
    let timeout: ReturnType<typeof setTimeout>;
    
    return (...args: Parameters<T>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn(...args), delay);
    };
}

const logDebounced = debounce((msg: string) => {
    console.log(`  Debounced: ${msg}`);
}, 1000);

console.log("\ndebounce (will execute after 1s):");
logDebounced("test");
```

## Solution 9: Callback Functions


```typescript

// 1. fetchData with callbacks
function fetchData(
    endpoint: string,
    onSuccess: (data: any) => void,
    onError: (error: Error) => void
): void {
    console.log(`  Fetching from ${endpoint}...`);
    
    // Simulate async operation
    setTimeout(() => {
        if (endpoint === "users") {
            onSuccess(["Alice", "Bob", "Charlie"]);
        } else if (endpoint === "products") {
            onSuccess(["Laptop", "Mouse", "Keyboard"]);
        } else {
            onError(new Error(`Endpoint "${endpoint}" not found`));
        }
    }, 500);
}

// 2. processArray with callback
function processArray<T, U>(
    array: T[],
    callback: (item: T, index: number) => U
): U[] {
    return array.map(callback);
}

// 3. retry with callback
function retry<T>(
    operation: (callback: (error: Error | null, result?: T) => void) => void,
    maxRetries: number,
    callback: (error: Error | null, result?: T) => void
): void {
    let attempts = 0;
    
    function attempt() {
        attempts++;
        console.log(`  Attempt ${attempts}...`);
        
        operation((error, result) => {
            if (error && attempts < maxRetries) {
                console.log(`  Failed, retrying...`);
                attempt();
            } else if (error) {
                callback(error);
            } else {
                callback(null, result);
            }
        });
    }
    
    attempt();
}

// 4. debounce
function debounce<T extends (...args: any[]) => any>(
    fn: T,
    delay: number
): (...args: Parameters<T>) => void {
    let timeout: ReturnType<typeof setTimeout>;
    
    return (...args: Parameters<T>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn(...args), delay);
    };
}

// 5. throttle
function throttle<T extends (...args: any[]) => any>(
    fn: T,
    limit: number
): (...args: Parameters<T>) => void {
    let inThrottle: boolean = false;
    
    return (...args: Parameters<T>) => {
        if (!inThrottle) {
            fn(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

// Test callback functions
console.log("=== CALLBACK FUNCTIONS ===\n");

// Test fetchData
console.log("fetchData:");
fetchData(
    "users",
    (data) => console.log(`  Success: got ${data.length} users`),
    (error) => console.log(`  Error: ${error.message}`)
);

fetchData(
    "invalid",
    (data) => console.log(`  Success: ${data}`),
    (error) => console.log(`  Error: ${error.message}`)
);

// Test processArray
console.log("\nprocessArray:");
const numbers = [1, 2, 3, 4, 5];
const doubled = processArray(numbers, (n) => n * 2);
console.log(`  Original: [${numbers}]`);
console.log(`  Doubled: [${doubled}]`);

// Test retry
console.log("\nretry:");
let failCount = 0;
retry(
    (callback) => {
        if (failCount < 2) {
            failCount++;
            callback(new Error("Temporary failure"));
        } else {
            callback(null, "Success!");
        }
    },
    3,
    (error, result) => {
        if (error) {
            console.log(`  Final error: ${error.message}`);
        } else {
            console.log(`  Final result: ${result}`);
        }
    }
);

// Test debounce
console.log("\ndebounce (will show after 1s):");
const logDebounced2 = debounce((msg: string) => {
    console.log(`  Debounced message: ${msg}`);
}, 1000);

logDebounced2("Hello");
logDebounced2("World");
logDebounced2("TypeScript"); // Only this will execute after 1s

// Test throttle
console.log("\nthrottle (at most once per second):");
const logThrottled = throttle((msg: string) => {
    console.log(`  Throttled: ${msg}`);
}, 1000);

logThrottled("First");
logThrottled("Second"); // Ignored if within 1s
setTimeout(() => logThrottled("Third"), 1100); // Will execute after throttle period
```


## Solution 10: Async Functions


```typescript

// 1. delay function
function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// 2. fetchUser function
interface User {
    id: number;
    name: string;
    email: string;
}

async function fetchUser(id: number): Promise<User> {
    console.log(`  Fetching user ${id}...`);
    
    await delay(500); // Simulate network delay
    
    // Simulate database
    const users: Record<number, User> = {
        1: { id: 1, name: "Alice", email: "alice@email.com" },
        2: { id: 2, name: "Bob", email: "bob@email.com" },
        3: { id: 3, name: "Charlie", email: "charlie@email.com" }
    };
    
    if (!users[id]) {
        throw new Error(`User ${id} not found`);
    }
    
    return users[id];
}

// 3. fetchMultiple function
async function fetchMultiple(ids: number[]): Promise<User[]> {
    const promises = ids.map(id => fetchUser(id));
    return Promise.all(promises);
}

// 4. retryWithDelay function
async function retryWithDelay<T>(
    fn: () => Promise<T>,
    maxRetries: number,
    delayMs: number
): Promise<T> {
    let lastError: Error;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            console.log(`  Attempt ${attempt}/${maxRetries}...`);
            return await fn();
        } catch (error) {
            lastError = error as Error;
            console.log(`  Failed: ${(error as Error).message}`);
            
            if (attempt < maxRetries) {
                console.log(`  Waiting ${delayMs}ms before retry...`);
                await delay(delayMs);
            }
        }
    }
    
    throw lastError!;
}

// 5. timeout function
function timeout<T>(promise: Promise<T>, ms: number): Promise<T> {
    const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error(`Operation timed out after ${ms}ms`)), ms);
    });
    
    return Promise.race([promise, timeoutPromise]);
}

// Test async functions
console.log("=== ASYNC FUNCTIONS ===\n");

async function runTests() {
    // Test delay
    console.log("1. Testing delay...");
    console.time("delay");
    await delay(1000);
    console.timeEnd("delay");
    
    // Test fetchUser
    console.log("\n2. Testing fetchUser...");
    try {
        const user = await fetchUser(1);
        console.log("  User:", user);
    } catch (error) {
        console.log("  Error:", (error as Error).message);
    }
    
    // Test error case
    try {
        const user = await fetchUser(99);
        console.log("  User:", user);
    } catch (error) {
        console.log("  Error (expected):", (error as Error).message);
    }
    
    // Test fetchMultiple
    console.log("\n3. Testing fetchMultiple...");
    const users = await fetchMultiple([1, 2, 3]);
    console.log("  Users:", users.map(u => u.name).join(", "));
    
    // Test retryWithDelay
    console.log("\n4. Testing retryWithDelay...");
    let attempts = 0;
    const flakyFunction = async () => {
        attempts++;
        if (attempts < 3) {
            throw new Error(`Flaky failure (attempt ${attempts})`);
        }
        return "Success!";
    };
    
    try {
        const result = await retryWithDelay(flakyFunction, 3, 500);
        console.log("  Result:", result);
    } catch (error) {
        console.log("  Error:", (error as Error).message);
    }
    
    // Test timeout
    console.log("\n5. Testing timeout...");
    try {
        const result = await timeout(fetchUser(1), 2000);
        console.log("  Result within timeout:", result);
    } catch (error) {
        console.log("  Error:", (error as Error).message);
    }
    
    try {
        const result = await timeout(delay(3000), 1000);
        console.log("  Result:", result);
    } catch (error) {
        console.log("  Timeout error (expected):", (error as Error).message);
    }
    
    // Test parallel execution
    console.log("\n6. Testing parallel execution...");
    console.time("parallel");
    const [user1, user2, user3] = await Promise.all([
        fetchUser(1),
        fetchUser(2),
        fetchUser(3)
    ]);
    console.timeEnd("parallel");
    console.log("  All users fetched:", [user1.name, user2.name, user3.name].join(", "));
    
    // Test sequential execution
    console.log("\n7. Testing sequential execution...");
    console.time("sequential");
    const u1 = await fetchUser(1);
    const u2 = await fetchUser(2);
    const u3 = await fetchUser(3);
    console.timeEnd("sequential");
    console.log("  All users fetched:", [u1.name, u2.name, u3.name].join(", "));
}

// Run all tests
runTests().catch(console.error);
```

## Solution 11: Function Composition

```typescript
// 1. compose (right to left)
function compose<T, U, V>(f: (x: U) => V, g: (x: T) => U): (x: T) => V {
    return (x: T) => f(g(x));
}

// 2. pipe (left to right)
function pipe<T, U, V>(f: (x: T) => U, g: (x: U) => V): (x: T) => V {
    return (x: T) => g(f(x));
}

// 3. curry
function curry<T extends any[], U>(
    fn: (...args: T) => U
): (...args: any[]) => any {
    return function curried(...args: any[]) {
        if (args.length >= fn.length) {
            return fn(...(args as T));
        }
        return (...nextArgs: any[]) => curried(...args, ...nextArgs);
    };
}

// 4. partial
function partial<T extends any[], U>(
    fn: (...args: T) => U,
    ...presetArgs: Partial<T>
): (...args: any[]) => U {
    return (...laterArgs: any[]) => 
        fn(...([...presetArgs, ...laterArgs] as T));
}

// 5. flip
function flip<T, U, V>(fn: (a: T, b: U) => V): (b: U, a: T) => V {
    return (b: U, a: T) => fn(a, b);
}

// Test functions
console.log("=== FUNCTION COMPOSITION ===\n");

// Basic functions for testing
const add1 = (x: number) => x + 1;
const double2 = (x: number) => x * 2;
const square3 = (x: number) => x * x;
const toString = (x: number) => x.toString();
const exclaim2 = (s: string) => s + "!";

console.log("Basic functions:");
console.log(`  add1(5) = ${add1(5)}`);
console.log(`  double2(5) = ${double2(5)}`);
console.log(`  square3(5) = ${square3(5)}`);

// Test compose
console.log("\ncompose (right to left):");
const add1ThenDouble = compose(double2, add1);
const doubleThenAdd1 = compose(add1, double2);
const squareThenDouble = compose(double2, square3);

console.log(`  compose(double2, add1)(5) = ${add1ThenDouble(5)} (double(add1(5)))`);
console.log(`  compose(add1, double2)(5) = ${doubleThenAdd1(5)} (add1(double(5)))`);
console.log(`  compose(double2, square3)(5) = ${squareThenDouble(5)} (double(square(5)))`);

// Test pipe
console.log("\npipe (left to right):");
const add1ThenDoublePipe = pipe(add1, double2);
const doubleThenAdd1Pipe = pipe(double2, add1);

console.log(`  pipe(add1, double2)(5) = ${add1ThenDoublePipe(5)} (double(add1(5)))`);
console.log(`  pipe(double2, add1)(5) = ${doubleThenAdd1Pipe(5)} (add1(double(5)))`);

// Compose multiple functions
const add1DoubleSquare = compose(square3, compose(double2, add1));
console.log(`\ncompose(square3, compose(double2, add1))(5) = ${add1DoubleSquare(5)}`);

// Test curry
console.log("\ncurry:");
const add3 = (a: number, b: number, c: number) => a + b + c;
const curriedAdd = curry(add3);

console.log(`  curriedAdd(1)(2)(3) = ${curriedAdd(1)(2)(3)}`);
console.log(`  curriedAdd(1,2)(3) = ${curriedAdd(1, 2)(3)}`);
console.log(`  curriedAdd(1)(2,3) = ${curriedAdd(1)(2, 3)}`);

// Test partial
console.log("\npartial:");
const greet = (greeting: string, name: string) => `${greeting}, ${name}!`;
const greetHello = partial(greet, "Hello");
const greetHi = partial(greet, "Hi");

console.log(`  greetHello("Alice") = ${greetHello("Alice")}`);
console.log(`  greetHi("Bob") = ${greetHi("Bob")}`);

// Test flip
console.log("\nflip:");
const divide = (a: number, b: number) => a / b;
const flippedDivide = flip(divide);

console.log(`  divide(10, 2) = ${divide(10, 2)}`);
console.log(`  flippedDivide(10, 2) = ${flippedDivide(10, 2)} (swapped arguments)`);

// Practical example: data processing pipeline
interface User3 {
    name: string;
    age: number;
    score: number;
}

const users3: User3[] = [
    { name: "Alice", age: 25, score: 85 },
    { name: "Bob", age: 30, score: 92 },
    { name: "Charlie", age: 22, score: 78 },
    { name: "Diana", age: 28, score: 95 }
];

const filterByAge = (minAge: number) => (users: User3[]) => 
    users.filter(u => u.age >= minAge);

const mapToNames = (users: User3[]) => users.map(u => u.name);

const sortByName = (names: string[]) => [...names].sort();

const pipeline = pipe(
    filterByAge(25),
    mapToNames,
    sortByName
);

console.log("\nData pipeline:");
console.log("  Users over 25:", pipeline(users3));
```

## Solution 12: Predicate Functions

```typescript
// Basic predicates
const isEven2 = (n: number): boolean => n % 2 === 0;
const isOdd2 = (n: number): boolean => n % 2 !== 0;
const isPositive2 = (n: number): boolean => n > 0;
const isNegative = (n: number): boolean => n < 0;
const isZero = (n: number): boolean => n === 0;
const isString2 = (value: any): boolean => typeof value === "string";
const isNumber2 = (value: any): boolean => typeof value === "number";

// 1. and - combines predicates with logical AND
function and<T>(...predicates: Array<(value: T) => boolean>): (value: T) => boolean {
    return (value: T) => predicates.every(p => p(value));
}

// 2. or - combines predicates with logical OR
function or<T>(...predicates: Array<(value: T) => boolean>): (value: T) => boolean {
    return (value: T) => predicates.some(p => p(value));
}

// 3. not - negates a predicate
function not<T>(predicate: (value: T) => boolean): (value: T) => boolean {
    return (value: T) => !predicate(value);
}

// 4. filter with predicate
function filterWithPredicate<T>(array: T[], predicate: (value: T) => boolean): T[] {
    return array.filter(predicate);
}

// 5. partition array with predicate
function partition<T>(array: T[], predicate: (value: T) => boolean): [T[], T[]] {
    return array.reduce(
        ([pass, fail], item) => 
            predicate(item) ? [[...pass, item], fail] : [pass, [...fail, item]],
        [[] as T[], [] as T[]]
    );
}

// Test predicates
console.log("=== PREDICATE FUNCTIONS ===\n");

// Test basic predicates
console.log("Basic predicates:");
console.log(`  isEven(4): ${isEven2(4)}`);
console.log(`  isEven(5): ${isEven2(5)}`);
console.log(`  isPositive(5): ${isPositive2(5)}`);
console.log(`  isPositive(-5): ${isPositive2(-5)}`);

// Test combined predicates
console.log("\nCombined predicates:");
const isEvenAndPositive = and(isEven2, isPositive2);
const isOddOrNegative = or(isOdd2, isNegative);
const isNotEven = not(isEven2);

console.log(`  and(isEven, isPositive)(4): ${isEvenAndPositive(4)}`);
console.log(`  and(isEven, isPositive)(-4): ${isEvenAndPositive(-4)}`);
console.log(`  or(isOdd, isNegative)(-3): ${isOddOrNegative(-3)}`);
console.log(`  or(isOdd, isNegative)(2): ${isOddOrNegative(2)}`);
console.log(`  not(isEven)(3): ${isNotEven(3)}`);

// Test with arrays
const numbers2 = [-3, -2, -1, 0, 1, 2, 3, 4, 5];
console.log("\nArray filtering:");
console.log(`  Original: [${numbers2}]`);

const evens = filterWithPredicate(numbers2, isEven2);
const positives = filterWithPredicate(numbers2, isPositive2);
const evensAndPositives = filterWithPredicate(numbers2, and(isEven2, isPositive2));

console.log(`  Evens: [${evens}]`);
console.log(`  Positives: [${positives}]`);
console.log(`  Evens & Positives: [${evensAndPositives}]`);

// Test partition
const [pass, fail] = partition(numbers2, isEvenAndPositive);
console.log("\nPartition:");
console.log(`  Pass (even & positive): [${pass}]`);
console.log(`  Fail: [${fail}]`);

// Complex predicate example
interface Person4 {
    name: string;
    age: number;
    score: number;
}

const people: Person4[] = [
    { name: "Alice", age: 25, score: 85 },
    { name: "Bob", age: 17, score: 92 },
    { name: "Charlie", age: 30, score: 78 },
    { name: "Diana", age: 15, score: 95 },
    { name: "Eve", age: 22, score: 88 }
];

const isAdult2 = (p: Person4) => p.age >= 18;
const hasHighScore = (p: Person4) => p.score >= 80;
const isQualified = and(isAdult2, hasHighScore);

console.log("\nComplex predicates:");
console.log("  Qualified people:", people.filter(isQualified).map(p => p.name));

// Predicate factory
function createRangePredicate(min: number, max: number): (value: number) => boolean {
    return (value: number) => value >= min && value <= max;
}

const isBetween1And10 = createRangePredicate(1, 10);
const isBetween20And30 = createRangePredicate(20, 30);

console.log("\nPredicate factory:");
console.log(`  isBetween1And10(5): ${isBetween1And10(5)}`);
console.log(`  isBetween1And10(15): ${isBetween1And10(15)}`);
```

## Solution 13: Error Handling Functions

```typescript
// Result type for safe operations
type Result<T, E = Error> = 
    | { success: true; data: T }
    | { success: false; error: E };

// 1. tryCatch - wraps risky operation
function tryCatch<T>(fn: () => T): Result<T> {
    try {
        const data = fn();
        return { success: true, data };
    } catch (error) {
        return { 
            success: false, 
            error: error instanceof Error ? error : new Error(String(error))
        };
    }
}

// 2. result - creates Result from promise
async function result<T>(promise: Promise<T>): Promise<Result<T>> {
    try {
        const data = await promise;
        return { success: true, data };
    } catch (error) {
        return { 
            success: false, 
            error: error instanceof Error ? error : new Error(String(error))
        };
    }
}

// 3. withDefault - provides fallback value
function withDefault<T>(fn: () => T, defaultValue: T): T {
    try {
        return fn();
    } catch {
        return defaultValue;
    }
}

// 4. validate - throws typed errors
class ValidationError extends Error {
    constructor(message: string, public field?: string) {
        super(message);
        this.name = "ValidationError";
    }
}

function validate<T>(value: T, predicate: (value: T) => boolean, message: string): T {
    if (!predicate(value)) {
        throw new ValidationError(message);
    }
    return value;
}

// 5. assert - checks condition
function assert(condition: boolean, message: string): asserts condition {
    if (!condition) {
        throw new AssertionError(message);
    }
}

class AssertionError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "AssertionError";
    }
}

// Test error handling functions
console.log("=== ERROR HANDLING FUNCTIONS ===\n");

// Test tryCatch
console.log("tryCatch:");
const safeParse = (json: string) => tryCatch(() => JSON.parse(json));

const validJson = safeParse('{"name":"Alice"}');
const invalidJson = safeParse('invalid json');

console.log("  Valid JSON:", validJson);
console.log("  Invalid JSON:", invalidJson);

if (validJson.success) {
    console.log(`    Parsed data:`, validJson.data);
}

// Test withDefault
console.log("\nwithDefault:");
const riskyParse = (json: string) => JSON.parse(json);
const port = withDefault(() => parseInt(process.env.PORT || ""), 3000);
const safeConfig = withDefault(() => riskyParse('{"port": 8080}'), { port: 3000 });

console.log(`  Port from env: ${port}`);
console.log(`  Config:`, safeConfig);

// Test validate
console.log("\nvalidate:");
const isAdult3 = (age: number) => age >= 18;
const isEmail = (email: string) => email.includes("@") && email.includes(".");

try {
    validate(25, isAdult3, "Must be adult");
    console.log("  Adult validation passed");
} catch (error) {
    console.log("  Error:", (error as Error).message);
}

try {
    validate(15, isAdult3, "Must be adult");
    console.log("  Adult validation passed");
} catch (error) {
    console.log("  Expected error:", (error as ValidationError).message);
}

// Test assert
console.log("\nassert:");
try {
    const user = { name: "Alice", age: 25 };
    assert(user !== null, "User is required");
    assert(user.age >= 18, "User must be adult");
    console.log("  All assertions passed");
} catch (error) {
    console.log("  Assertion failed:", (error as Error).message);
}

// Test result with promises
async function testResult() {
    console.log("\nresult (async):");
    
    const successResult = await result(Promise.resolve({ id: 1, name: "Alice" }));
    const failResult = await result(Promise.reject(new Error("Database error")));
    
    console.log("  Success result:", successResult);
    console.log("  Fail result:", failResult);
    
    if (successResult.success) {
        console.log(`    Data:`, successResult.data);
    }
    
    if (!failResult.success) {
        console.log(`    Error: ${failResult.error.message}`);
    }
}

testResult();

// Practical example: safe object access
function safeGet<T, K extends keyof T>(obj: T, key: K): Result<T[K]> {
    return tryCatch(() => obj[key]);
}

const data = { name: "Alice", age: 25 };
const nameResult = safeGet(data, "name");
const invalidResult = safeGet(data, "invalid" as any);

console.log("\nsafeGet:");
console.log("  Valid key:", nameResult);
console.log("  Invalid key:", invalidResult);

// Pipeline with error handling
function processUserData(input: string): Result<{ name: string; age: number }> {
    return tryCatch(() => {
        const parsed = JSON.parse(input);
        const validated = validate(parsed, (p) => p.name && p.age, "Invalid user data");
        assert(validated.age > 0, "Age must be positive");
        return validated;
    });
}

console.log("\nPipeline with error handling:");
const userResult = processUserData('{"name":"Alice","age":25}');
console.log("  Valid input:", userResult);

const invalidUserResult = processUserData('{"name":"Bob"}');
console.log("  Invalid input:", invalidUserResult);
```


## Solution 14: Memoization and Caching

```typescript

// 1. Simple memoize for one-argument functions
function memoizeSimple<T, U>(fn: (arg: T) => U): (arg: T) => U {
    const cache = new Map<T, U>();
    
    return (arg: T) => {
        if (cache.has(arg)) {
            console.log(`  [CACHE HIT] ${arg} → ${cache.get(arg)}`);
            return cache.get(arg)!;
        }
        
        const result = fn(arg);
        cache.set(arg, result);
        console.log(`  [CACHE MISS] ${arg} → ${result}`);
        return result;
    };
}

// 2. Deep memoize for multiple arguments
function memoizeDeep<T extends any[], U>(fn: (...args: T) => U): (...args: T) => U {
    const cache = new Map<string, U>();
    
    return (...args: T) => {
        const key = JSON.stringify(args);
        
        if (cache.has(key)) {
            console.log(`  [CACHE HIT] ${key} → ${cache.get(key)}`);
            return cache.get(key)!;
        }
        
        const result = fn(...args);
        cache.set(key, result);
        console.log(`  [CACHE MISS] ${key} → ${result}`);
        return result;
    };
}

// 3. Memoize with TTL (time to live)
function memoizeWithTTL<T, U>(
    fn: (arg: T) => U,
    ttlMs: number
): (arg: T) => U {
    interface CacheEntry {
        value: U;
        timestamp: number;
    }
    
    const cache = new Map<T, CacheEntry>();
    
    return (arg: T) => {
        const now = Date.now();
        const entry = cache.get(arg);
        
        if (entry && (now - entry.timestamp) < ttlMs) {
            console.log(`  [CACHE HIT] ${arg} (age: ${now - entry.timestamp}ms)`);
            return entry.value;
        }
        
        const result = fn(arg);
        cache.set(arg, { value: result, timestamp: now });
        console.log(`  [CACHE MISS] ${arg}`);
        return result;
    };
}

// 4. Memoize with LRU (least recently used)
function memoizeWithLRU<T, U>(
    fn: (arg: T) => U,
    maxSize: number
): (arg: T) => U {
    const cache = new Map<T, U>();
    const accessOrder: T[] = [];
    
    return (arg: T) => {
        if (cache.has(arg)) {
            // Move to front (most recent)
            const index = accessOrder.indexOf(arg);
            accessOrder.splice(index, 1);
            accessOrder.push(arg);
            
            console.log(`  [CACHE HIT] ${arg}`);
            return cache.get(arg)!;
        }
        
        const result = fn(arg);
        
        if (cache.size >= maxSize) {
            // Remove least recently used
            const lru = accessOrder.shift()!;
            cache.delete(lru);
            console.log(`  [CACHE EVICT] ${lru}`);
        }
        
        cache.set(arg, result);
        accessOrder.push(arg);
        console.log(`  [CACHE MISS] ${arg}`);
        
        return result;
    };
}

// 5. Clearable cache
function createCache<T, U>() {
    const cache = new Map<T, U>();
    
    return {
        get: (key: T) => cache.get(key),
        set: (key: T, value: U) => cache.set(key, value),
        has: (key: T) => cache.has(key),
        clear: () => cache.clear(),
        size: () => cache.size,
        delete: (key: T) => cache.delete(key)
    };
}

// Test functions
console.log("=== MEMOIZATION AND CACHING ===\n");

// Test simple memoize
console.log("1. Simple memoize:");
const fib2 = memoizeSimple((n: number): number => {
    if (n <= 1) return n;
    return fib2(n - 1) + fib2(n - 2);
});

console.time("fib(10) first");
console.log(`  fib(10) = ${fib2(10)}`);
console.timeEnd("fib(10) first");

console.time("fib(10) second");
console.log(`  fib(10) = ${fib2(10)}`);
console.timeEnd("fib(10) second");

// Test deep memoize
console.log("\n2. Deep memoize:");
const sum3 = memoizeDeep((a: number, b: number, c: number) => {
    console.log("  Computing sum...");
    return a + b + c;
});

console.log(`  sum3(1,2,3) = ${sum3(1, 2, 3)}`);
console.log(`  sum3(1,2,3) = ${sum3(1, 2, 3)} (cached)`);
console.log(`  sum3(2,3,4) = ${sum3(2, 3, 4)}`);

// Test memoize with TTL
console.log("\n3. Memoize with TTL:");
const expensiveOp = memoizeWithTTL((n: number) => {
    console.log(`  Computing expensive operation for ${n}...`);
    return n * n;
}, 2000);

console.log(`  expensiveOp(5) = ${expensiveOp(5)}`);
console.log(`  expensiveOp(5) = ${expensiveOp(5)} (cached)`);
console.log("  Waiting 3 seconds...");
setTimeout(() => {
    console.log(`  expensiveOp(5) after 3s = ${expensiveOp(5)} (should recompute)`);
}, 3000);

// Test memoize with LRU
console.log("\n4. Memoize with LRU:");
const lruCache = memoizeWithLRU((n: number) => {
    console.log(`  Computing for ${n}...`);
    return n * 10;
}, 3);

console.log(`  lruCache(1) = ${lruCache(1)}`);
console.log(`  lruCache(2) = ${lruCache(2)}`);
console.log(`  lruCache(3) = ${lruCache(3)}`);
console.log(`  lruCache(1) = ${lruCache(1)} (hit)`);
console.log(`  lruCache(4) = ${lruCache(4)} (should evict least used)`);
console.log(`  lruCache(2) = ${lruCache(2)} (hit)`);
console.log(`  lruCache(1) = ${lruCache(1)} (hit)`);
console.log(`  lruCache(3) = ${lruCache(3)} (miss, was evicted?)`);

// Test clearable cache
console.log("\n5. Clearable cache:");
const cache = createCache<number, number>();

cache.set(1, 100);
cache.set(2, 200);
cache.set(3, 300);

console.log(`  Cache size: ${cache.size()}`);
console.log(`  Get 2: ${cache.get(2)}`);
console.log(`  Has 3: ${cache.has(3)}`);

cache.delete(2);
console.log(`  After delete, has 2: ${cache.has(2)}`);

cache.clear();
console.log(`  After clear, size: ${cache.size()}`);
```

## Solution 15: Complete Function Library

```typescript

// ==============================================
// COMPLETE FUNCTION LIBRARY
// ==============================================

// ==============================================
// 1. ARRAY UTILITIES
// ==============================================

namespace ArrayUtils {
    export function map<T, U>(array: T[], fn: (item: T, index: number) => U): U[] {
        return array.map(fn);
    }
    
    export function filter<T>(array: T[], predicate: (item: T) => boolean): T[] {
        return array.filter(predicate);
    }
    
    export function reduce<T, U>(
        array: T[],
        fn: (acc: U, item: T, index: number) => U,
        initial: U
    ): U {
        return array.reduce(fn, initial);
    }
    
    export function chunk<T>(array: T[], size: number): T[][] {
        const result: T[][] = [];
        for (let i = 0; i < array.length; i += size) {
            result.push(array.slice(i, i + size));
        }
        return result;
    }
    
    export function unique<T>(array: T[]): T[] {
        return [...new Set(array)];
    }
    
    export function flatten<T>(array: (T | T[])[]): T[] {
        return array.reduce((acc, val) => 
            acc.concat(Array.isArray(val) ? flatten(val) : val), [] as T[]
        );
    }
}

// ==============================================
// 2. STRING UTILITIES
// ==============================================

namespace StringUtils {
    export function truncate(str: string, length: number, suffix: string = "..."): string {
        if (str.length <= length) return str;
        return str.substring(0, length - suffix.length) + suffix;
    }
    
    export function padLeft(str: string, length: number, char: string = " "): string {
        if (str.length >= length) return str;
        return char.repeat(length - str.length) + str;
    }
    
    export function padRight(str: string, length: number, char: string = " "): string {
        if (str.length >= length) return str;
        return str + char.repeat(length - str.length);
    }
    
    export function capitalize(str: string): string {
        if (str.length === 0) return str;
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }
    
    export function camelCase(str: string): string {
        return str
            .toLowerCase()
            .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
    }
    
    export function countWords(str: string): number {
        return str.trim().split(/\s+/).length;
    }
}

// ==============================================
// 3. MATH UTILITIES
// ==============================================

namespace MathUtils {
    export function sum(...numbers: number[]): number {
        return numbers.reduce((a, b) => a + b, 0);
    }
    
    export function product(...numbers: number[]): number {
        return numbers.reduce((a, b) => a * b, 1);
    }
    
    export function average(...numbers: number[]): number {
        if (numbers.length === 0) return 0;
        return sum(...numbers) / numbers.length;
    }
    
    export function factorial(n: number): number {
        if (n < 0) throw new Error("Factorial of negative number");
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
    
    export function fibonacci(n: number): number {
        if (n < 0) throw new Error("Fibonacci of negative number");
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
    
    export function isPrime(n: number): boolean {
        if (n < 2) return false;
        if (n === 2) return true;
        if (n % 2 === 0) return false;
        
        const limit = Math.sqrt(n);
        for (let i = 3; i <= limit; i += 2) {
            if (n % i === 0) return false;
        }
        return true;
    }
}

// ==============================================
// 4. OBJECT UTILITIES
// ==============================================

namespace ObjectUtils {
    export function pick<T extends object, K extends keyof T>(
        obj: T,
        keys: K[]
    ): Pick<T, K> {
        const result = {} as Pick<T, K>;
        keys.forEach(key => {
            if (key in obj) {
                result[key] = obj[key];
            }
        });
        return result;
    }
    
    export function omit<T extends object, K extends keyof T>(
        obj: T,
        keys: K[]
    ): Omit<T, K> {
        const result = { ...obj } as any;
        keys.forEach(key => delete result[key]);
        return result;
    }
    
    export function merge<T extends object, U extends object>(
        obj1: T,
        obj2: U
    ): T & U {
        return { ...obj1, ...obj2 };
    }
    
    export function deepClone<T>(obj: T): T {
        return JSON.parse(JSON.stringify(obj));
    }
    
    export function isEmpty(obj: object): boolean {
        return Object.keys(obj).length === 0;
    }
    
    export function mapValues<T extends object, U>(
        obj: T,
        fn: (value: T[keyof T], key: keyof T) => U
    ): Record<keyof T, U> {
        const result = {} as Record<keyof T, U>;
        (Object.keys(obj) as Array<keyof T>).forEach(key => {
            result[key] = fn(obj[key], key);
        });
        return result;
    }
}

// ==============================================
// 5. FUNCTION UTILITIES
// ==============================================

namespace FunctionUtils {
    export function compose<T, U, V>(
        f: (x: U) => V,
        g: (x: T) => U
    ): (x: T) => V {
        return (x: T) => f(g(x));
    }
    
    export function pipe<T, U, V>(
        f: (x: T) => U,
        g: (x: U) => V
    ): (x: T) => V {
        return (x: T) => g(f(x));
    }
    
    export function curry<T extends any[], U>(
        fn: (...args: T) => U
    ): (...args: any[]) => any {
        return function curried(...args: any[]) {
            if (args.length >= fn.length) {
                return fn(...(args as T));
            }
            return (...nextArgs: any[]) => curried(...args, ...nextArgs);
        };
    }
    
    export function memoize<T, U>(
        fn: (arg: T) => U
    ): (arg: T) => U {
        const cache = new Map<T, U>();
        return (arg: T) => {
            if (cache.has(arg)) return cache.get(arg)!;
            const result = fn(arg);
            cache.set(arg, result);
            return result;
        };
    }
    
    export function once<T extends (...args: any[]) => any>(
        fn: T
    ): (...args: Parameters<T>) => ReturnType<T> {
        let called = false;
        let result: ReturnType<T>;
        
        return (...args: Parameters<T>) => {
            if (!called) {
                result = fn(...args);
                called = true;
            }
            return result;
        };
    }
    
    export function debounce<T extends (...args: any[]) => any>(
        fn: T,
        delay: number
    ): (...args: Parameters<T>) => void {
        let timeout: ReturnType<typeof setTimeout>;
        
        return (...args: Parameters<T>) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn(...args), delay);
        };
    }
}

// ==============================================
// TEST THE LIBRARY
// ==============================================

console.log("=== COMPLETE FUNCTION LIBRARY ===\n");

// Test Array Utilities
console.log("1. ARRAY UTILITIES:");
const numbers3 = [1, 2, 3, 4, 5, 1, 2, 3];
console.log(`  Original: [${numbers3}]`);
console.log(`  map(double): [${ArrayUtils.map(numbers3, n => n * 2)}]`);
console.log(`  filter(even): [${ArrayUtils.filter(numbers3, n => n % 2 === 0)}]`);
console.log(`  reduce(sum): ${ArrayUtils.reduce(numbers3, (a, b) => a + b, 0)}`);
console.log(`  chunk(2):`, ArrayUtils.chunk(numbers3, 2));
console.log(`  unique: [${ArrayUtils.unique(numbers3)}]`);
console.log(`  flatten([1,[2,3],4]):`, ArrayUtils.flatten([1, [2, 3], 4]));

// Test String Utilities
console.log("\n2. STRING UTILITIES:");
const text = "hello world from TypeScript";
console.log(`  Original: "${text}"`);
console.log(`  truncate(10): "${StringUtils.truncate(text, 10)}"`);
console.log(`  padLeft("42", 5): "${StringUtils.padLeft("42", 5)}"`);
console.log(`  padRight("42", 5): "${StringUtils.padRight("42", 5)}"`);
console.log(`  capitalize("hello"): "${StringUtils.capitalize("hello")}"`);
console.log(`  camelCase("hello-world-test"): "${StringUtils.camelCase("hello-world-test")}"`);
console.log(`  countWords: ${StringUtils.countWords(text)}`);

// Test Math Utilities
console.log("\n3. MATH UTILITIES:");
console.log(`  sum(1,2,3,4,5): ${MathUtils.sum(1, 2, 3, 4, 5)}`);
console.log(`  product(1,2,3,4,5): ${MathUtils.product(1, 2, 3, 4, 5)}`);
console.log(`  average(10,20,30): ${MathUtils.average(10, 20, 30)}`);
console.log(`  factorial(5): ${MathUtils.factorial(5)}`);
console.log(`  fibonacci(10): ${MathUtils.fibonacci(10)}`);
console.log(`  isPrime(17): ${MathUtils.isPrime(17)}`);
console.log(`  isPrime(20): ${MathUtils.isPrime(20)}`);

// Test Object Utilities
console.log("\n4. OBJECT UTILITIES:");
const obj4 = { a: 1, b: 2, c: 3, d: 4 };
console.log(`  Original:`, obj4);
console.log(`  pick(obj, ["a","c"]):`, ObjectUtils.pick(obj4, ["a", "c"]));
console.log(`  omit(obj, ["b","d"]):`, ObjectUtils.omit(obj4, ["b", "d"]));
console.log(`  merge({a:1}, {b:2}):`, ObjectUtils.merge({ a: 1 }, { b: 2 }));
console.log(`  mapValues(obj, x => x*2):`, ObjectUtils.mapValues(obj4, x => x * 2));

// Test Function Utilities
console.log("\n5. FUNCTION UTILITIES:");

// compose and pipe
const add2 = (x: number) => x + 2;
const multiply3 = (x: number) => x * 3;
const composed = FunctionUtils.compose(multiply3, add2);
const piped = FunctionUtils.pipe(add2, multiply3);
console.log(`  compose(multiply3, add2)(5): ${composed(5)}`);
console.log(`  pipe(add2, multiply3)(5): ${piped(5)}`);

// curry
const add3 = (a: number, b: number, c: number) => a + b + c;
const curriedAdd = FunctionUtils.curry(add3);
console.log(`  curry(add)(1)(2)(3): ${curriedAdd(1)(2)(3)}`);

// memoize
const fib3 = FunctionUtils.memoize((n: number): number => {
    if (n <= 1) return n;
    return fib3(n - 1) + fib3(n - 2);
});
console.log(`  memoize(fib)(40): ${fib3(40)} (cached)`);

// once
const initialize = FunctionUtils.once(() => {
    console.log("    Initializing...");
    return { initialized: true };
});
console.log(`  once():`, initialize());
console.log(`  once() again:`, initialize()); // Won't initialize again

// debounce (will execute after 1s)
const logDebounced3 = FunctionUtils.debounce((msg: string) => {
    console.log(`    Debounced: ${msg}`);
}, 1000);
logDebounced3("test");
```



