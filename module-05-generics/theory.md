# Module 05: Generics - Theory

## 1. Introduction to Generics 🎯

Generics are a powerful feature that allow you to create **reusable components** that work with **any type** while maintaining **type safety**. Think of them as "type parameters" or "type variables" that can be specified when using the component.

### Why Generics?
```typescript
// Without Generics (using any) - loses type safety
function identity(value: any): any {
    return value;
}
const result = identity("hello"); // result is 'any', no type checking!

// With Generics - preserves type information
function identity<T>(value: T): T {
    return value;
}
const result = identity("hello"); // result is 'string'
result.toUpperCase(); // TypeScript knows it's a string!
```

### Real-World Analogy
Imagine a **generic box** that can hold anything:
- Without generics: You'd need a separate box for each item type
- With generics: One box design that works for any item, with type safety

```
Box<T> (Generic Box)
┌─────────────────┐
│  ┌───────────┐  │
│  │    T      │  │  ← Can hold any type T
│  └───────────┘  │
└─────────────────┘

Box<number> → contains number
Box<string> → contains string
Box<Person> → contains Person
```

## 2. Generic Functions 🔧

### Basic Generic Function
```typescript
function identity<T>(arg: T): T {
    return arg;
}

// Usage with explicit type
let output1 = identity<string>("hello");  // Type: string
let output2 = identity<number>(42);       // Type: number

// Usage with type inference (TypeScript infers the type)
let output3 = identity("hello");  // Type: string
let output4 = identity(42);        // Type: number
```

### Generic Array Functions
```typescript
// First element of an array
function firstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

const num = firstElement([1, 2, 3]);     // Type: number
const str = firstElement(["a", "b"]);    // Type: string

// Reverse array
function reverseArray<T>(arr: T[]): T[] {
    return [...arr].reverse();
}

const numbers = reverseArray([1, 2, 3]);  // Type: number[]
const strings = reverseArray(["a", "b"]); // Type: string[]
```

### Generic Functions with Multiple Parameters
```typescript
function pair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

const p1 = pair(42, "hello");        // Type: [number, string]
const p2 = pair(true, { name: "Bob" }); // Type: [boolean, object]

// Zip two arrays
function zip<T, U>(arr1: T[], arr2: U[]): [T, U][] {
    const length = Math.min(arr1.length, arr2.length);
    const result: [T, U][] = [];
    
    for (let i = 0; i < length; i++) {
        result.push([arr1[i], arr2[i]]);
    }
    
    return result;
}

const zipped = zip([1, 2, 3], ["a", "b", "c"]); // Type: [number, string][]
```

## 3. Generic Constraints 🔗

Sometimes you need to restrict what types can be used with a generic.

### Basic Constraint
```typescript
interface HasLength {
    length: number;
}

// T must have a 'length' property
function logLength<T extends HasLength>(item: T): T {
    console.log(`Length: ${item.length}`);
    return item;
}

logLength("hello");        // OK - string has length
logLength([1, 2, 3]);      // OK - array has length
logLength({ length: 10 }); // OK - object with length property
// logLength(42);          // Error - number has no length
```

### Using keyof Constraint
```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const person = { name: "Alice", age: 25, city: "New York" };
const name = getProperty(person, "name");  // OK
const age = getProperty(person, "age");    // OK
// const invalid = getProperty(person, "invalid"); // Error
```

### Multiple Constraints
```typescript
interface Identifiable {
    id: number;
}

interface Timestamped {
    createdAt: Date;
}

// T must satisfy both constraints
function processItem<T extends Identifiable & Timestamped>(item: T): string {
    return `Item ${item.id} created at ${item.createdAt.toISOString()}`;
}

const item = {
    id: 1,
    createdAt: new Date(),
    name: "Test"
};
processItem(item); // OK
```

## 4. Generic Interfaces 📋

### Basic Generic Interface
```typescript
interface Box<T> {
    value: T;
    getValue(): T;
    setValue(value: T): void;
}

class StringBox implements Box<string> {
    private content: string = "";
    
    get value(): string {
        return this.content;
    }
    
    set value(value: string) {
        this.content = value;
    }
    
    getValue(): string {
        return this.content;
    }
    
    setValue(value: string): void {
        this.content = value;
    }
}

class NumberBox implements Box<number> {
    constructor(private content: number) {}
    
    get value(): number {
        return this.content;
    }
    
    set value(value: number) {
        this.content = value;
    }
    
    getValue(): number {
        return this.content;
    }
    
    setValue(value: number): void {
        this.content = value;
    }
}
```

### Generic Interface with Methods
```typescript
interface Pair<T, U> {
    first: T;
    second: U;
    getFirst(): T;
    getSecond(): U;
    setFirst(value: T): void;
    setSecond(value: U): void;
    swap(): Pair<U, T>;
}

class SimplePair<T, U> implements Pair<T, U> {
    constructor(
        public first: T,
        public second: U
    ) {}

    getFirst(): T {
        return this.first;
    }

    getSecond(): U {
        return this.second;
    }

    setFirst(value: T): void {
        this.first = value;
    }

    setSecond(value: U): void {
        this.second = value;
    }

    swap(): Pair<U, T> {
        return new SimplePair(this.second, this.first);
    }
}
```

## 5. Generic Classes 🏭

### Basic Generic Class
```typescript
class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }

    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }
}

// Usage
const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
console.log(numberStack.pop()); // 2

const stringStack = new Stack<string>();
stringStack.push("hello");
stringStack.push("world");
console.log(stringStack.pop()); // "world"
```

### Generic Class with Constructor
```typescript
class Queue<T> {
    private items: T[] = [];

    constructor(private capacity: number = Infinity) {}

    enqueue(item: T): boolean {
        if (this.items.length >= this.capacity) {
            return false;
        }
        this.items.push(item);
        return true;
    }

    dequeue(): T | undefined {
        return this.items.shift();
    }

    front(): T | undefined {
        return this.items[0];
    }

    isFull(): boolean {
        return this.items.length >= this.capacity;
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }
}

const queue = new Queue<string>(3);
queue.enqueue("a");
queue.enqueue("b");
queue.enqueue("c");
queue.enqueue("d"); // Returns false - queue is full
```

## 6. Generic Constraints with Classes

```typescript
interface HasId {
    id: number;
}

class Repository<T extends HasId> {
    private items: Map<number, T> = new Map();

    add(item: T): void {
        this.items.set(item.id, item);
    }

    get(id: number): T | undefined {
        return this.items.get(id);
    }

    update(item: T): boolean {
        if (!this.items.has(item.id)) {
            return false;
        }
        this.items.set(item.id, item);
        return true;
    }

    delete(id: number): boolean {
        return this.items.delete(id);
    }

    getAll(): T[] {
        return Array.from(this.items.values());
    }
}

interface User extends HasId {
    name: string;
    email: string;
}

const userRepo = new Repository<User>();
userRepo.add({ id: 1, name: "Alice", email: "alice@email.com" });
```

## 7. Generic Default Types

```typescript
// Default type parameter
class Container<T = string> {
    private value: T;

    constructor(value: T) {
        this.value = value;
    }

    getValue(): T {
        return this.value;
    }
}

const container1 = new Container("hello");     // Type: Container<string>
const container2 = new Container<number>(42);  // Type: Container<number>

// Generic function with default
function createArray<T = string>(length: number, value: T): T[] {
    return Array(length).fill(value);
}

const arr1 = createArray(3, "x");        // Type: string[]
const arr2 = createArray<number>(3, 5);   // Type: number[]
```

## 8. Generic Utility Types

TypeScript provides several built-in generic utility types:

### Partial<T>
Makes all properties optional:
```typescript
interface User {
    name: string;
    age: number;
    email: string;
}

function updateUser(id: number, updates: Partial<User>) {
    // updates can have any subset of User properties
}

updateUser(1, { name: "Alice" });           // OK
updateUser(1, { age: 25, email: "a@b.com" }); // OK
```

### Required<T>
Makes all properties required:
```typescript
interface Config {
    host?: string;
    port?: number;
}

function initialize(config: Required<Config>) {
    // Both host and port are now required
    console.log(`${config.host}:${config.port}`);
}
```

### Readonly<T>
Makes all properties readonly:
```typescript
interface Point {
    x: number;
    y: number;
}

const point: Readonly<Point> = { x: 10, y: 20 };
// point.x = 5; // Error: Cannot assign to 'x' because it is read-only
```

### Record<K, T>
Creates a type with keys of type K and values of type T:
```typescript
type UserRoles = Record<string, string>;
const roles: UserRoles = {
    admin: "Administrator",
    user: "Regular User",
    guest: "Guest"
};

type PageInfo = Record<"home" | "about" | "contact", { title: string }>;
const pages: PageInfo = {
    home: { title: "Home Page" },
    about: { title: "About Us" },
    contact: { title: "Contact" }
};
```

### Pick<T, K>
Picks specific properties from a type:
```typescript
interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    inStock: boolean;
}

type ProductPreview = Pick<Product, "id" | "name" | "price">;

const preview: ProductPreview = {
    id: 1,
    name: "Laptop",
    price: 999.99
};
```

### Omit<T, K>
Omits specific properties from a type:
```typescript
type ProductWithoutSensitive = Omit<Product, "description" | "inStock">;
```

## 9. Generic Conditional Types

```typescript
type IsString<T> = T extends string ? true : false;
type IsNumber<T> = T extends number ? true : false;

type A = IsString<string>;  // true
type B = IsString<number>;  // false
type C = IsNumber<number>;  // true

// Infer type from array
type ElementType<T> = T extends (infer U)[] ? U : T;

type D = ElementType<string[]>;  // string
type E = ElementType<number[]>;  // number
type F = ElementType<boolean>;    // boolean
```

## 10. Generic Mapped Types

```typescript
// Make all properties optional
type Partial<T> = {
    [P in keyof T]?: T[P];
};

// Make all properties readonly
type Readonly<T> = {
    readonly [P in keyof T]: T[P];
};

// Make all properties nullable
type Nullable<T> = {
    [P in keyof T]: T[P] | null;
};

interface Person {
    name: string;
    age: number;
}

type PartialPerson = Partial<Person>;
type ReadonlyPerson = Readonly<Person>;
type NullablePerson = Nullable<Person>;
```

## 11. Best Practices 🌟

### 1. Use Descriptive Type Parameter Names
```typescript
// Good
function map<TItem, TResult>(items: TItem[], fn: (item: TItem) => TResult): TResult[] {}

// Acceptable for simple cases
function identity<T>(value: T): T {}
```

### 2. Constrain When Necessary
```typescript
// Better
function process<T extends { id: number }>(item: T) {}

// Than
function process(item: any) {}
```

### 3. Use Utility Types
```typescript
// Instead of manually defining partial types
function update(id: number, changes: Partial<User>) {}

// Instead of
function update(id: number, changes: { name?: string; age?: number }) {}
```

### 4. Avoid Over-Genericizing
```typescript
// Too generic - loses meaning
function doSomething<T>(a: T, b: T): T { /* ... */ }

// Better - specific intent
function add(a: number, b: number): number { /* ... */ }
```

### 5. Use Type Inference When Possible
```typescript
// Let TypeScript infer
const result = identity("hello");  // Good

// Unnecessary explicit typing
const result = identity<string>("hello");  // Unnecessary
```

## Key Takeaways 🎯

After this module, you should understand:
- ✅ What generics are and why they're useful
- ✅ Generic functions and type inference
- ✅ Generic constraints with `extends`
- ✅ Generic interfaces and classes
- ✅ Multiple type parameters
- ✅ Default generic types
- ✅ Built-in utility types (Partial, Readonly, Pick, etc.)
- ✅ Conditional and mapped types
- ✅ Best practices for using generics

## Practice Questions 🤔

1. When would you use generics instead of `any`?
2. How do generic constraints improve type safety?
3. What's the difference between `T extends U` and just using `U`?
4. How do utility types like `Partial<T>` work?
5. When would you create a custom generic type?
6. How do conditional types help with type transformations?
7. What's the purpose of the `infer` keyword?