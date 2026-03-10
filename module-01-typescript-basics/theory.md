# Module 01: TypeScript Basics - Theory

## 1. What is TypeScript? 🤔

TypeScript is a **superset of JavaScript** that adds **static typing** to the language. Think of it as JavaScript with superpowers!

### JavaScript vs TypeScript
```typescript
// JavaScript (no errors until runtime)
function add(a, b) {
    return a + b;
}
add(5, "10");  // Returns "510" (string concatenation) - probably not what you wanted!

// TypeScript (catches errors at compile time)
function add(a: number, b: number): number {
    return a + b;  // Now this is SAFE!
}
add(5, "10");  // ERROR! Argument of type 'string' is not assignable to parameter of type 'number'
```

### Why TypeScript?
- ✅ **Catch errors early** - Before running your code
- ✅ **Better IDE support** - Autocomplete, refactoring, navigation
- ✅ **Self-documenting code** - Types document your intent
- ✅ **Safer refactoring** - Compiler tells you what breaks
- ✅ **Used in big projects** - Angular, React, Vue all support TS

## 2. Setting Up TypeScript 🛠️

### Installation
```bash
# Install TypeScript globally
npm install -g typescript

# Or install locally in your project
npm install --save-dev typescript

# Check version
tsc --version
```

### Creating a TypeScript Project
```bash
# Create a new folder
mkdir my-ts-project
cd my-ts-project

# Initialize npm project
npm init -y

# Install TypeScript
npm install --save-dev typescript

# Create tsconfig.json
tsc --init
```

### The tsconfig.json File
```json
{
  "compilerOptions": {
    "target": "ES2020",           // JavaScript version to compile to
    "module": "commonjs",          // Module system
    "outDir": "./dist",            // Output folder for compiled JS
    "rootDir": "./src",            // Source folder for TS files
    "strict": true,                // Enable all strict type checks
    "esModuleInterop": true,       // Better module compatibility
    "skipLibCheck": true,          // Skip type checking of declaration files
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"],         // Files to include
  "exclude": ["node_modules"]      // Files to exclude
}
```

### Compiling TypeScript
```bash
# Compile a single file
tsc hello.ts

# Watch mode (auto-compile on changes)
tsc --watch

# Compile entire project (uses tsconfig.json)
tsc
```

## 3. Basic Types 📝

TypeScript provides several basic types that build on JavaScript's types.

### Number
```typescript
let age: number = 25;
let price: number = 19.99;
let hex: number = 0xFF;      // 255 in hex
let binary: number = 0b1010;  // 10 in binary
let octal: number = 0o744;     // 484 in octal
```

### String
```typescript
let firstName: string = "John";
let lastName: string = 'Doe';
let fullName: string = `Hello ${firstName} ${lastName}`;  // Template string
```

### Boolean
```typescript
let isDone: boolean = false;
let isActive: boolean = true;
let isEven: boolean = (10 % 2 === 0);  // true
```

### Array
```typescript
// Two ways to declare arrays
let numbers: number[] = [1, 2, 3, 4, 5];
let fruits: Array<string> = ['apple', 'banana', 'orange'];

// Mixed types? Use union types (see Module 2)
let mixed: (number | string)[] = [1, 'two', 3, 'four'];
```

### Tuple
Tuples are arrays with fixed number of elements and known types.
```typescript
let person: [string, number, boolean] = ['Alice', 25, true];
// person = [25, 'Alice', true];  // ERROR! Wrong order

// Access elements
let name = person[0];  // string
let age = person[1];    // number

// Optional elements
let optionalTuple: [string, number?] = ['Hello'];  // Second element optional
```

### Enum
Enums allow you to define a set of named constants.
```typescript
enum Direction {
    Up,      // 0
    Down,    // 1
    Left,    // 2
    Right    // 3
}

let move: Direction = Direction.Up;
console.log(move);  // 0

// Custom values
enum StatusCode {
    Success = 200,
    NotFound = 404,
    Error = 500
}

let code: StatusCode = StatusCode.Success;
console.log(code);  // 200

// String enums
enum Colors {
    Red = "RED",
    Green = "GREEN",
    Blue = "BLUE"
}
```

### Any
Use `any` when you don't know the type (avoid when possible).
```typescript
let notSure: any = 4;
notSure = "maybe a string";      // OK
notSure = false;                  // OK
notSure.whatever();               // OK (but no type checking!)

// Be careful - any defeats TypeScript's purpose!
let looselyTyped: any = {};
looselyTyped.doSomething();       // No error, but might crash at runtime
```

### Unknown
Safer alternative to `any` - you must check the type before using.
```typescript
let notKnown: unknown = 4;
notKnown = "string";              // OK

// Can't use unknown value without checking
// let len: number = notKnown.length;  // ERROR!

// Type checking required
if (typeof notKnown === "string") {
    let len: number = notKnown.length;  // OK now
}
```

### Void
`void` represents the absence of a type - used for functions that don't return anything.
```typescript
function logMessage(message: string): void {
    console.log(message);
    // No return statement
}

let unusable: void = undefined;    // Only undefined can be assigned
```

### Null and Undefined
```typescript
let u: undefined = undefined;
let n: null = null;

// With strictNullChecks off, these are assignable to any type
// With strictNullChecks on, they're only assignable to their own types
```

### Never
`never` represents values that never occur - functions that throw or infinite loops.
```typescript
function throwError(message: string): never {
    throw new Error(message);
}

function infiniteLoop(): never {
    while (true) {
        // infinite loop
    }
}
```

## 4. Type Annotations and Inference 🔍

### Type Annotations (Explicit)
You tell TypeScript what type a variable should be.
```typescript
let age: number = 25;
let name: string = "John";
let isStudent: boolean = true;
```

### Type Inference (Implicit)
TypeScript guesses the type based on the value.
```typescript
let age = 25;        // TypeScript infers 'number'
let name = "John";    // TypeScript infers 'string'
let isStudent = true; // TypeScript infers 'boolean'

// age = "25";  // ERROR! TypeScript knows age is number
```

### When to use each?
- Use **inference** for simple assignments
- Use **annotations** when:
  - Function returns a specific type
  - Variable is declared but not initialized
  - You want to enforce a specific type

```typescript
// Use annotation - no initial value
let scores: number[];
scores = [85, 92, 78];

// Use annotation - function return type
function add(a: number, b: number): number {
    return a + b;
}

// Inference is fine here
let result = add(5, 3);  // TypeScript infers 'number'
```

## 5. Functions in TypeScript 🎯

### Function Parameters and Return Types
```typescript
// Regular function with types
function add(x: number, y: number): number {
    return x + y;
}

// Arrow function with types
const multiply = (x: number, y: number): number => {
    return x * y;
};

// Void return type (no return)
function log(message: string): void {
    console.log(message);
}
```

### Optional Parameters
```typescript
function greet(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello, ${name}!`;
}

console.log(greet("Alice"));           // "Hello, Alice!"
console.log(greet("Bob", "Hi"));        // "Hi, Bob!"
```

### Default Parameters
```typescript
function createUser(name: string, isAdmin: boolean = false): string {
    return `${name} is ${isAdmin ? "admin" : "user"}`;
}

console.log(createUser("Alice"));        // "Alice is user"
console.log(createUser("Bob", true));     // "Bob is admin"
```

### Rest Parameters
```typescript
function sum(...numbers: number[]): number {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3));           // 6
console.log(sum(1, 2, 3, 4, 5));     // 15
```

## 6. Type Assertions 🎭

Type assertions tell TypeScript "trust me, I know what I'm doing".

```typescript
let someValue: unknown = "this is a string";

// Method 1: angle-bracket syntax (not in .tsx files)
let strLength1: number = (<string>someValue).length;

// Method 2: as syntax (preferred)
let strLength2: number = (someValue as string).length;

// Use cases
let input = document.getElementById("input") as HTMLInputElement;
input.value = "Hello";  // Now TypeScript knows it's an input element
```

## 7. Type Aliases 📛

Create custom names for types.

```typescript
// Simple alias
type Age = number;
let userAge: Age = 25;

// Object type alias
type Person = {
    name: string;
    age: number;
    email?: string;  // Optional property
};

let alice: Person = {
    name: "Alice",
    age: 25,
    email: "alice@email.com"
};

// Union type alias
type ID = number | string;
let userId: ID = 123;
userId = "abc123";
```

## 8. Common Errors and How to Fix Them 🐛

### Error 1: Type 'string' is not assignable to type 'number'
```typescript
// ❌ Error
let age: number = "25";

// ✅ Fix
let age: number = 25;  // Use correct type
```

### Error 2: Object is possibly 'null' or 'undefined'
```typescript
// ❌ Error (with strict mode)
let element = document.getElementById("button");
element.addEventListener("click", handleClick);  // Object is possibly 'null'

// ✅ Fix 1: Check if exists
let element = document.getElementById("button");
if (element) {
    element.addEventListener("click", handleClick);
}

// ✅ Fix 2: Non-null assertion (when you're sure)
let element = document.getElementById("button")!;
element.addEventListener("click", handleClick);
```

### Error 3: Property doesn't exist on type
```typescript
// ❌ Error
let person = { name: "Alice" };
console.log(person.age);  // Property 'age' doesn't exist

// ✅ Fix 1: Add property
let person = { name: "Alice", age: 25 };
console.log(person.age);

// ✅ Fix 2: Type assertion
let person = { name: "Alice" };
console.log((person as any).age);  // Use cautiously!
```

## 9. Best Practices 🌟

### 1. Use `const` over `let` when possible
```typescript
// Good
const PI = 3.14159;
const user = { name: "Alice", age: 25 };

// When you need to reassign
let counter = 0;
counter++;
```

### 2. Avoid `any` like the plague
```typescript
// Bad
let data: any = fetchData();
data.doSomething();  // Could crash at runtime

// Good
let data: unknown = fetchData();
if (typeof data === "object" && data && "doSomething" in data) {
    (data as any).doSomething();
}
```

### 3. Use type inference for simple cases
```typescript
// Unnecessary annotation
let age: number = 25;  // TypeScript already knows it's number

// Better
let age = 25;
```

### 4. Be explicit with function returns
```typescript
// Good - clear intent
function add(a: number, b: number): number {
    return a + b;
}

// Also good - TypeScript infers, but explicit is clearer
function multiply(a: number, b: number) {
    return a * b;
}
```

### 5. Use meaningful names
```typescript
// Bad
let d: number = 25;
let n: string = "John";

// Good
let age: number = 25;
let name: string = "John";
```

## Key Takeaways 🎯

After this module, you should understand:
- ✅ What TypeScript is and why it's useful
- ✅ How to set up a TypeScript project
- ✅ Basic types: number, string, boolean, array, tuple, enum
- ✅ Special types: any, unknown, void, null, undefined, never
- ✅ Type annotations vs inference
- ✅ Function typing
- ✅ Type assertions
- ✅ Type aliases
- ✅ Common errors and fixes

## Practice Questions 🤔

1. What's the difference between JavaScript and TypeScript?
2. When would you use `unknown` instead of `any`?
3. What's the purpose of a tuple?
4. How do enums make code more readable?
5. What's the difference between type annotations and type inference?
6. When should you use type assertions?
7. Why is it better to avoid `any`?
8. How do optional parameters work in functions?