# Module 03: Functions in TypeScript - Theory

## 1. Introduction to Functions in TypeScript 🎯

Functions are the building blocks of any application. TypeScript enhances JavaScript functions with **type safety**, making them more predictable and easier to debug.

### Why TypeScript Functions?
- ✅ **Parameter type checking** - Catch errors at compile time
- ✅ **Return type inference** - TypeScript knows what your function returns
- ✅ **Better tooling** - Autocomplete and documentation
- ✅ **Safer refactoring** - Compiler tells you what breaks
- ✅ **Self-documenting** - Types document the function's contract

## 2. Basic Function Syntax 📝

### Function Declarations
```typescript
// Regular function with types
function add(a: number, b: number): number {
    return a + b;
}

// Function with no return value (void)
function log(message: string): void {
    console.log(message);
}

// Function that might not return (never)
function throwError(message: string): never {
    throw new Error(message);
}
```

### Function Expressions
```typescript
// Assigning function to variable
const multiply = function(a: number, b: number): number {
    return a * b;
};

// Arrow function (most common)
const divide = (a: number, b: number): number => {
    if (b === 0) throw new Error("Cannot divide by zero");
    return a / b;
};

// Single expression arrow function (implicit return)
const square = (x: number): number => x * x;
```

## 3. Parameter Types 📦

### Required Parameters
```typescript
// All parameters are required by default
function greet(name: string, age: number): string {
    return `${name} is ${age} years old`;
}

greet("Alice", 25);  // OK
// greet("Alice");    // Error: Expected 2 arguments
// greet("Alice", 25, "extra"); // Error: Too many arguments
```

### Optional Parameters
Use `?` to mark parameters as optional:

```typescript
function greet(name: string, age?: number): string {
    if (age !== undefined) {
        return `${name} is ${age} years old`;
    }
    return `Hello, ${name}!`;
}

console.log(greet("Alice"));      // "Hello, Alice!"
console.log(greet("Bob", 30));     // "Bob is 30 years old"
```

**Important**: Optional parameters must come **after** required parameters:
```typescript
// ❌ Wrong
function bad(optional?: string, required: number) {}

// ✅ Correct
function good(required: number, optional?: string) {}
```

### Default Parameters
Provide default values for parameters:

```typescript
function createUser(
    name: string,
    isAdmin: boolean = false,
    age: number = 18
): object {
    return { name, isAdmin, age };
}

console.log(createUser("Alice"));           // { name: "Alice", isAdmin: false, age: 18 }
console.log(createUser("Bob", true));        // { name: "Bob", isAdmin: true, age: 18 }
console.log(createUser("Charlie", true, 25)); // { name: "Charlie", isAdmin: true, age: 25 }
```

### Rest Parameters
Handle variable number of arguments:

```typescript
function sum(...numbers: number[]): number {
    return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3));           // 6
console.log(sum(1, 2, 3, 4, 5));     // 15

// With other parameters
function multiply(factor: number, ...numbers: number[]): number[] {
    return numbers.map(n => n * factor);
}

console.log(multiply(2, 1, 2, 3, 4)); // [2, 4, 6, 8]
```

## 4. Return Types 🔙

### Explicit Return Types
```typescript
function add(a: number, b: number): number {
    return a + b;
}

function getDetails(): { name: string; age: number } {
    return { name: "Alice", age: 25 };
}
```

### Void Return Type
Functions that don't return anything:

```typescript
function logError(message: string): void {
    console.error(message);
    // No return statement
}

function process(): void {
    // Can return early, but with no value
    if (someCondition) {
        return;  // OK - returns undefined
    }
    // More processing
}
```

### Never Return Type
Functions that never complete:

```typescript
function throwError(message: string): never {
    throw new Error(message);
}

function infiniteLoop(): never {
    while (true) {
        // Infinite loop
    }
}

// Useful in exhaustive checks
function assertNever(value: never): never {
    throw new Error(`Unexpected value: ${value}`);
}
```

### Return Type Inference
TypeScript can often infer the return type:

```typescript
// TypeScript infers return type as number
const add = (a: number, b: number) => a + b;

// TypeScript infers return type as string
const greet = (name: string) => `Hello, ${name}`;

// TypeScript infers return type as { name: string; age: number }
const createPerson = (name: string, age: number) => ({ name, age });
```

## 5. Function Types 📋

### Type Aliases for Functions
```typescript
type MathOperation = (a: number, b: number) => number;

const add: MathOperation = (x, y) => x + y;
const multiply: MathOperation = (x, y) => x * y;
```

### Function Type Expressions
```typescript
// Inline function type
function process(callback: (data: string) => void): void {
    callback("Hello");
}

// Using with multiple parameters
type EventHandler = (event: string, data?: any) => void;
```

### Function Type in Interfaces
```typescript
interface Calculator {
    add(a: number, b: number): number;
    subtract(a: number, b: number): number;
    multiply(a: number, b: number): number;
    divide(a: number, b: number): number;
}

// Call signature syntax
interface MathFunc {
    (a: number, b: number): number;
    description?: string;
}
```

## 6. Function Overloads 🔄

Function overloads allow multiple call signatures for the same function:

```typescript
// Overload signatures
function format(input: number): string;
function format(input: string): string;
function format(input: Date): string;
function format(input: boolean): string;

// Implementation signature (must be compatible with all overloads)
function format(input: any): string {
    if (typeof input === "number") {
        return `$${input.toFixed(2)}`;
    } else if (typeof input === "string") {
        return input.toUpperCase();
    } else if (input instanceof Date) {
        return input.toISOString().split('T')[0];
    } else if (typeof input === "boolean") {
        return input ? "YES" : "NO";
    }
    return String(input);
}

console.log(format(42));          // "$42.00"
console.log(format("hello"));      // "HELLO"
console.log(format(new Date()));   // "2024-01-15"
console.log(format(true));         // "YES"
```

### Why Use Overloads?
- ✅ **Better documentation** - Clear what call patterns are allowed
- ✅ **Type safety** - TypeScript checks each call against overloads
- ✅ **Better IntelliSense** - IDEs show all possible signatures

### Rules for Overloads
1. Overload signatures have no implementation
2. Implementation signature must handle all cases
3. Implementation signature is not callable directly
4. Order matters - more specific overloads first

```typescript
// Good - specific first, general last
function process(x: string): void;
function process(x: number): void;
function process(x: any): void {
    // Implementation
}

// Bad - general first will hide specifics
function process(x: any): void;  // This would catch everything!
function process(x: string): void;
```

## 7. Generic Functions 🔧

Generic functions work with multiple types while maintaining type safety:

```typescript
// Basic generic function
function identity<T>(arg: T): T {
    return arg;
}

// TypeScript infers the type
let num = identity(42);        // T is number
let str = identity("hello");    // T is string

// Explicit type parameter
let bool = identity<boolean>(true);
```

### Generic Constraints
Limit what types can be used:

```typescript
interface HasLength {
    length: number;
}

function logLength<T extends HasLength>(item: T): T {
    console.log(item.length);
    return item;
}

logLength("hello");        // OK - string has length
logLength([1, 2, 3]);      // OK - array has length
// logLength(123);         // Error - number has no length
```

### Multiple Type Parameters
```typescript
function pair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

const result = pair("age", 25);  // [string, number]
```

### Generic Function Types
```typescript
type GenericIdentity<T> = (arg: T) => T;

const numberIdentity: GenericIdentity<number> = (x) => x;
const stringIdentity: GenericIdentity<string> = (x) => x;
```

## 8. Optional Chaining and Nullish Coalescing 🔗

### Optional Chaining (`?.`)
Safely access nested properties:

```typescript
interface User {
    name: string;
    address?: {
        street?: string;
        city?: string;
    };
}

function getStreet(user: User): string | undefined {
    return user.address?.street;  // Safe access
}

const user: User = { name: "Alice" };
console.log(getStreet(user));  // undefined (no error!)
```

### Nullish Coalescing (`??`)
Provide default values for null/undefined:

```typescript
function getPort(config: { port?: number }): number {
    return config.port ?? 3000;  // Default to 3000 if port is null/undefined
}

console.log(getPort({}));              // 3000
console.log(getPort({ port: 0 }));      // 0 (0 is valid, not null/undefined)
console.log(getPort({ port: 8080 }));   // 8080
```

### Non-null Assertion Operator (`!`)
Tell TypeScript a value is not null/undefined (use carefully):

```typescript
function processElement(id: string): void {
    const element = document.getElementById(id)!;  // We know it exists
    element.innerHTML = "Hello";
}
```

## 9. 'this' Typing 🎯

TypeScript allows you to type `this` in functions:

```typescript
interface User {
    name: string;
    age: number;
}

function getInfo(this: User): string {
    return `${this.name} is ${this.age} years old`;
}

const user = {
    name: "Alice",
    age: 25,
    getInfo
};

console.log(user.getInfo());  // "Alice is 25 years old"
```

### 'this' Parameters in Callbacks
```typescript
interface Button {
    text: string;
    onClick(this: HTMLButtonElement, event: MouseEvent): void;
}
```

## 10. Practical Patterns 📐

### Pattern 1: Validation Functions
```typescript
type Validator<T> = (value: T) => boolean;

const isString: Validator<any> = (value) => typeof value === "string";
const isNumber: Validator<any> = (value) => typeof value === "number";

function validate<T>(value: T, validators: Validator<T>[]): boolean {
    return validators.every(v => v(value));
}
```

### Pattern 2: Factory Functions
```typescript
type Config = {
    apiUrl: string;
    timeout: number;
    retries: number;
};

function createApiClient(config: Config) {
    return {
        get: (endpoint: string) => {
            // Implementation
        },
        post: (endpoint: string, data: any) => {
            // Implementation
        }
    };
}
```

### Pattern 3: Memoization
```typescript
function memoize<T, U>(fn: (arg: T) => U): (arg: T) => U {
    const cache = new Map<T, U>();
    
    return (arg: T) => {
        if (cache.has(arg)) {
            return cache.get(arg)!;
        }
        const result = fn(arg);
        cache.set(arg, result);
        return result;
    };
}

const expensive = memoize((n: number) => {
    console.log("Computing...");
    return n * n;
});
```

## 11. Best Practices 🌟

### 1. Use Explicit Return Types for Public APIs
```typescript
// Good for public functions
export function calculateTotal(price: number, tax: number): number {
    return price * (1 + tax);
}

// Inference is fine for internal functions
function double(x: number) {
    return x * 2;
}
```

### 2. Prefer Arrow Functions for Callbacks
```typescript
// Arrow function preserves lexical 'this'
class Handler {
    message = "Hello";
    
    // Good
    onClick = () => {
        console.log(this.message);
    }
    
    // Bad - loses 'this' context
    onHover() {
        console.log(this.message);
    }
}
```

### 3. Use Function Overloads for Complex Parameter Patterns
```typescript
// Clear what call patterns are allowed
function send(method: "GET", url: string): void;
function send(method: "POST", url: string, data: any): void;
function send(method: "PUT", url: string, data: any): void;
function send(method: string, url: string, data?: any): void {
    // Implementation
}
```

### 4. Avoid Too Many Parameters
```typescript
// Bad
function createUser(name: string, age: number, email: string, phone: string, address: string) {}

// Good - use options object
interface UserOptions {
    name: string;
    age: number;
    email?: string;
    phone?: string;
    address?: string;
}

function createUser(options: UserOptions) {}
```

### 5. Use Generic Constraints
```typescript
// Better than using 'any'
function process<T extends { id: number }>(item: T): void {
    console.log(item.id);
}
```

## Common Pitfalls ⚠️

### Pitfall 1: Optional Parameter Order
```typescript
// Wrong
function bad(optional?: string, required: string) {}  // Error

// Correct
function good(required: string, optional?: string) {}
```

### Pitfall 2: Overload Implementation Mismatch
```typescript
// Wrong - implementation doesn't handle all cases
function process(x: string): void;
function process(x: number): void;
function process(x: boolean): void;  // Missing in implementation!

// Correct
function process(x: string): void;
function process(x: number): void;
function process(x: any): void {  // Handles all
    // Implementation
}
```

### Pitfall 3: Not Handling All Cases
```typescript
type Status = "success" | "error" | "pending";

function handleStatus(status: Status): string {
    switch (status) {
        case "success": return "✅";
        case "error": return "❌";
        // Missing 'pending' case!
        default:
            const _exhaustiveCheck: never = status;  // TypeScript catches this!
            throw new Error(`Unknown status: ${status}`);
    }
}
```

## Key Takeaways 🎯

After this module, you should understand:
- ✅ Function declarations and expressions
- ✅ Parameter types (required, optional, default, rest)
- ✅ Return types (explicit, void, never)
- ✅ Function type expressions
- ✅ Function overloads
- ✅ Generic functions and constraints
- ✅ Optional chaining and nullish coalescing
- ✅ 'this' typing
- ✅ Common patterns and best practices

## Practice Questions 🤔

1. When would you use function overloads?
2. What's the difference between optional and default parameters?
3. How do generic constraints improve type safety?
4. Why use `never` return type?
5. When should you use explicit return types vs inference?
6. How does optional chaining prevent runtime errors?
7. What's the difference between `??` and `||`?