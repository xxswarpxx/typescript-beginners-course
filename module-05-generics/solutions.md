# Module 05: Generics - Solutions

## Solution 1: Basic Generic Functions

```typescript
// 1. Identity function
function identity<T>(value: T): T {
    return value;
}

// 2. First element
function firstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

// 3. Last element
function lastElement<T>(arr: T[]): T | undefined {
    return arr[arr.length - 1];
}

// 4. Reverse array
function reverseArray<T>(arr: T[]): T[] {
    return [...arr].reverse();
}

// Test the functions
console.log("=== BASIC GENERIC FUNCTIONS ===\n");

console.log("identity:");
console.log(`  identity(42) = ${identity(42)} (${typeof identity(42)})`);
console.log(`  identity("hello") = ${identity("hello")} (${typeof identity("hello")})`);
console.log(`  identity(true) = ${identity(true)} (${typeof identity(true)})`);

console.log("\nfirstElement:");
console.log(`  firstElement([1,2,3]) = ${firstElement([1, 2, 3])}`);
console.log(`  firstElement(["a","b","c"]) = ${firstElement(["a", "b", "c"])}`);
console.log(`  firstElement([]) = ${firstElement([])}`);

console.log("\nlastElement:");
console.log(`  lastElement([1,2,3]) = ${lastElement([1, 2, 3])}`);
console.log(`  lastElement(["a","b","c"]) = ${lastElement(["a", "b", "c"])}`);

console.log("\nreverseArray:");
console.log(`  reverseArray([1,2,3]) = [${reverseArray([1, 2, 3])}]`);
console.log(`  reverseArray(["a","b","c"]) = [${reverseArray(["a", "b", "c"])}]`);

// Type inference demonstration
const num = identity(42);        // Type: number
const str = identity("hello");    // Type: string
const bool = identity(true);      // Type: boolean

console.log("\nType inference works!");
```

## Solution 2: Generic Functions with Multiple Parameters

```typescript
// 1. Pair function
function pair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

// 2. Zip function
function zip<T, U>(arr1: T[], arr2: U[]): [T, U][] {
    const length = Math.min(arr1.length, arr2.length);
    const result: [T, U][] = [];
    
    for (let i = 0; i < length; i++) {
        result.push([arr1[i], arr2[i]]);
    }
    
    return result;
}

// 3. Merge function
function merge<T extends object, U extends object>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

// 4. Map pair function
function mapPair<T, U, V, W>(
    [first, second]: [T, U],
    mapFirst: (value: T) => V,
    mapSecond: (value: U) => W
): [V, W] {
    return [mapFirst(first), mapSecond(second)];
}

// Test the functions
console.log("=== GENERIC FUNCTIONS WITH MULTIPLE PARAMETERS ===\n");

console.log("pair:");
console.log(`  pair(42, "hello"):`, pair(42, "hello"));
console.log(`  pair(true, { name: "Alice" }):`, pair(true, { name: "Alice" }));

console.log("\nzip:");
console.log(`  zip([1,2,3], ["a","b","c"]):`, zip([1, 2, 3], ["a", "b", "c"]));
console.log(`  zip([1,2], ["x","y","z"]):`, zip([1, 2], ["x", "y", "z"]));

console.log("\nmerge:");
const merged = merge({ name: "Alice" }, { age: 25 });
console.log(`  merge({name: "Alice"}, {age: 25}):`, merged);

console.log("\nmapPair:");
const mapped = mapPair(
    [1, "hello"],
    (n) => n * 2,
    (s) => s.toUpperCase()
);
console.log(`  mapPair([1, "hello"], double, uppercase):`, mapped);
```

## Solution 3: Generic Constraints

```typescript
// 1. Log length function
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

// 3. Update property function
function updateProperty<T, K extends keyof T>(
    obj: T,
    key: K,
    value: T[K]
): void {
    obj[key] = value;
}

// 4. Pluck function
function pluck<T, K extends keyof T>(arr: T[], key: K): T[K][] {
    return arr.map(item => item[key]);
}

// 5. Group by function
function groupBy<T, K extends keyof T>(arr: T[], key: K): Map<T[K], number> {
    const map = new Map<T[K], number>();
    
    arr.forEach(item => {
        const value = item[key];
        map.set(value, (map.get(value) || 0) + 1);
    });
    
    return map;
}

// Test the functions
console.log("=== GENERIC CONSTRAINTS ===\n");

console.log("logLength:");
logLength("hello");
logLength([1, 2, 3, 4]);
logLength({ length: 10, name: "test" });

console.log("\ngetProperty:");
const person = { name: "Alice", age: 25, city: "New York" };
console.log(`  getProperty(person, "name"): ${getProperty(person, "name")}`);
console.log(`  getProperty(person, "age"): ${getProperty(person, "age")}`);

console.log("\nupdateProperty:");
updateProperty(person, "age", 26);
console.log(`  After update, age: ${person.age}`);

console.log("\npluck:");
const users = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 35 }
];
console.log(`  pluck(users, "name"):`, pluck(users, "name"));
console.log(`  pluck(users, "age"):`, pluck(users, "age"));

console.log("\ngroupBy:");
const items = [
    { type: "A", value: 1 },
    { type: "B", value: 2 },
    { type: "A", value: 3 },
    { type: "C", value: 4 }
];
const grouped = groupBy(items, "type");
console.log("  groupBy(items, 'type'):");
grouped.forEach((count, type) => {
    console.log(`    ${type}: ${count}`);
});
```

## Solution 4: Generic Interfaces

```typescript
// 1. Box interface
interface Box<T> {
    value: T;
    getValue(): T;
    setValue(value: T): void;
}

// 2. Pair interface
interface Pair<T, U> {
    first: T;
    second: U;
    getFirst(): T;
    getSecond(): U;
    setFirst(value: T): void;
    setSecond(value: U): void;
    swap(): Pair<U, T>;
}

// 3. Result interface
interface Result<T> {
    success: boolean;
    data?: T;
    error?: string;
    code?: number;
}

// 4. Repository interface
interface Repository<T> {
    find(id: string | number): T | undefined;
    findAll(): T[];
    create(item: T): void;
    update(id: string | number, item: T): boolean;
    delete(id: string | number): boolean;
}

// Implementations
class SimpleBox<T> implements Box<T> {
    constructor(private _value: T) {}

    get value(): T {
        return this._value;
    }

    set value(value: T) {
        this._value = value;
    }

    getValue(): T {
        return this._value;
    }

    setValue(value: T): void {
        this._value = value;
    }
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

class InMemoryRepository<T extends { id: string | number }> implements Repository<T> {
    private items: Map<string | number, T> = new Map();

    find(id: string | number): T | undefined {
        return this.items.get(id);
    }

    findAll(): T[] {
        return Array.from(this.items.values());
    }

    create(item: T): void {
        this.items.set(item.id, item);
    }

    update(id: string | number, item: T): boolean {
        if (!this.items.has(id)) return false;
        this.items.set(id, item);
        return true;
    }

    delete(id: string | number): boolean {
        return this.items.delete(id);
    }
}

// Test implementations
console.log("=== GENERIC INTERFACES ===\n");

console.log("Box implementations:");
const numBox = new SimpleBox<number>(42);
const strBox = new SimpleBox<string>("hello");
console.log(`  numberBox: ${numBox.getValue()}`);
console.log(`  stringBox: ${strBox.getValue()}`);

console.log("\nPair implementations:");
const pair1 = new SimplePair<number, string>(1, "one");
const pair2 = pair1.swap();
console.log(`  Original: (${pair1.first}, ${pair1.second})`);
console.log(`  Swapped: (${pair2.first}, ${pair2.second})`);

console.log("\nResult implementations:");
const success: Result<number> = { success: true, data: 42 };
const error: Result<string> = { success: false, error: "Not found", code: 404 };
console.log(`  Success:`, success);
console.log(`  Error:`, error);

console.log("\nRepository implementations:");
interface User {
    id: number;
    name: string;
}

const userRepo = new InMemoryRepository<User>();
userRepo.create({ id: 1, name: "Alice" });
userRepo.create({ id: 2, name: "Bob" });

console.log(`  find(1):`, userRepo.find(1));
console.log(`  findAll:`, userRepo.findAll());
userRepo.update(1, { id: 1, name: "Alice Smith" });
console.log(`  after update:`, userRepo.find(1));
userRepo.delete(2);
console.log(`  after delete:`, userRepo.findAll());
```

## Solution 5: Generic Classes

```typescript
// 1. Stack class
class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
        console.log(`  Pushed: ${item}`);
    }

    pop(): T | undefined {
        const item = this.items.pop();
        console.log(`  Popped: ${item}`);
        return item;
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

    display(): void {
        console.log(`  Stack: [${this.items.join(", ")}]`);
    }
}

// 2. Queue class
class Queue<T> {
    private items: T[] = [];

    enqueue(item: T): void {
        this.items.push(item);
        console.log(`  Enqueued: ${item}`);
    }

    dequeue(): T | undefined {
        const item = this.items.shift();
        console.log(`  Dequeued: ${item}`);
        return item;
    }

    front(): T | undefined {
        return this.items[0];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    display(): void {
        console.log(`  Queue: [${this.items.join(" <- ")}]`);
    }
}

// 3. PriorityQueue class
class PriorityQueue<T> {
    private items: { item: T; priority: number }[] = [];

    enqueue(item: T, priority: number): void {
        this.items.push({ item, priority });
        this.items.sort((a, b) => b.priority - a.priority);
        console.log(`  Enqueued: ${item} (priority: ${priority})`);
    }

    dequeue(): T | undefined {
        const item = this.items.shift();
        return item?.item;
    }

    peek(): T | undefined {
        return this.items[0]?.item;
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    display(): void {
        console.log(`  Priority Queue:`, this.items.map(i => `${i.item}(${i.priority})`));
    }
}

// 4. Cache class with TTL
class Cache<K, V> {
    private cache: Map<K, { value: V; timestamp: number }> = new Map();

    constructor(private ttlMs: number = 60000) {} // Default 1 minute

    set(key: K, value: V): void {
        this.cache.set(key, {
            value,
            timestamp: Date.now()
        });
        console.log(`  Cached: ${key} = ${value}`);
    }

    get(key: K): V | undefined {
        const entry = this.cache.get(key);
        
        if (!entry) {
            console.log(`  Cache miss: ${key}`);
            return undefined;
        }

        if (Date.now() - entry.timestamp > this.ttlMs) {
            this.cache.delete(key);
            console.log(`  Cache expired: ${key}`);
            return undefined;
        }

        console.log(`  Cache hit: ${key} = ${entry.value}`);
        return entry.value;
    }

    clear(): void {
        this.cache.clear();
        console.log(`  Cache cleared`);
    }

    size(): number {
        return this.cache.size;
    }
}

// Test all classes
console.log("=== GENERIC CLASSES ===\n");

console.log("Stack<number>:");
const numStack = new Stack<number>();
numStack.push(1);
numStack.push(2);
numStack.push(3);
numStack.display();
numStack.pop();
numStack.display();

console.log("\nQueue<string>:");
const strQueue = new Queue<string>();
strQueue.enqueue("a");
strQueue.enqueue("b");
strQueue.enqueue("c");
strQueue.display();
strQueue.dequeue();
strQueue.display();

console.log("\nPriorityQueue:");
const priorityQueue = new PriorityQueue<string>();
priorityQueue.enqueue("Low", 1);
priorityQueue.enqueue("High", 3);
priorityQueue.enqueue("Medium", 2);
priorityQueue.display();
console.log(`  Dequeued: ${priorityQueue.dequeue()}`);

console.log("\nCache<string,number>:");
const cache = new Cache<string, number>(2000); // 2 seconds TTL
cache.set("age", 25);
cache.set("score", 100);
console.log(`  get("age"): ${cache.get("age")}`);
console.log(`  get("score"): ${cache.get("score")}`);
console.log(`  get("invalid"): ${cache.get("invalid")}`);

console.log("\n  Waiting 3 seconds...");
setTimeout(() => {
    console.log(`  get("age") after TTL: ${cache.get("age")}`);
}, 3000);
```

## Solution 7: Default Generic Types

```typescript
// 1. Container with default type
class Container<T = string> {
    constructor(private value: T) {}

    getValue(): T {
        return this.value;
    }

    setValue(value: T): void {
        this.value = value;
    }

    getType(): string {
        return typeof this.value;
    }
}

// 2. Generic function with default type
function createArray<T = number>(length: number, value: T): T[] {
    return Array(length).fill(value);
}

// 3. Response interface with default type
interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    timestamp: Date;
}

// 4. Store class with default type
class DataStore<T = object> {
    private data: T[] = [];

    add(item: T): void {
        this.data.push(item);
    }

    getAll(): T[] {
        return [...this.data];
    }

    count(): number {
        return this.data.length;
    }
}

// Test default types
console.log("=== DEFAULT GENERIC TYPES ===\n");

console.log("Container (default string):");
const defaultContainer = new Container("hello");
console.log(`  value: ${defaultContainer.getValue()}, type: ${defaultContainer.getType()}`);

const numberContainer = new Container<number>(42);
console.log(`  numberContainer: ${numberContainer.getValue()}, type: ${numberContainer.getType()}`);

console.log("\ncreateArray (default number):");
const defaultArray = createArray(3, 5);
console.log(`  defaultArray: [${defaultArray}], type: ${typeof defaultArray[0]}`);

const stringArray = createArray<string>(3, "x");
console.log(`  stringArray: [${stringArray}], type: ${typeof stringArray[0]}`);

console.log("\nApiResponse (default any):");
const response1: ApiResponse = {
    success: true,
    data: { id: 1, name: "Alice" },
    timestamp: new Date()
};
console.log("  response1:", response1);

const response2: ApiResponse<number> = {
    success: true,
    data: 42,
    timestamp: new Date()
};
console.log("  response2:", response2);

console.log("\nDataStore (default object):");
const objectStore = new DataStore();
objectStore.add({ id: 1, name: "Alice" });
objectStore.add({ id: 2, name: "Bob" });
console.log(`  objectStore count: ${objectStore.count()}`);

const numberStore = new DataStore<number>();
numberStore.add(10);
numberStore.add(20);
numberStore.add(30);
console.log(`  numberStore count: ${numberStore.count()}`);
console.log(`  numberStore data: [${numberStore.getAll()}]`);
```


## Solution 8: Generic Utility Types


```typescript

// Example interfaces
interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    age?: number;
    phone?: string;
}

interface Config {
    host?: string;
    port?: number;
    timeout?: number;
}

interface Point {
    readonly x: number;
    readonly y: number;
}

// Demo function
function demonstrateUtilityTypes() {
    console.log("=== GENERIC UTILITY TYPES ===\n");

    // 1. Partial<T>
    console.log("1. Partial<T> - makes all properties optional:");
    function updateUser(id: number, updates: Partial<User>): User {
        console.log(`  Updating user ${id} with:`, updates);
        // Simulate update
        return { id, name: "Alice", email: "a@b.com", password: "***", ...updates };
    }

    updateUser(1, { name: "Alice Smith" });
    updateUser(1, { age: 26, phone: "555-1234" });

    // 2. Required<T>
    console.log("\n2. Required<T> - makes all properties required:");
    function validateConfig(config: Required<Config>): boolean {
        console.log(`  Validating config:`, config);
        return config.host !== undefined && config.port !== undefined;
    }

    const config: Required<Config> = {
        host: "localhost",
        port: 3000,
        timeout: 5000
    };
    validateConfig(config);

    // 3. Readonly<T>
    console.log("\n3. Readonly<T> - makes all properties readonly:");
    const point: Readonly<Point> = { x: 10, y: 20 };
    console.log(`  Point:`, point);
    // point.x = 15; // Error: readonly

    // 4. Record<K, T>
    console.log("\n4. Record<K, T> - creates dictionary type:");
    const userRoles: Record<string, string> = {
        admin: "Administrator",
        user: "Regular User",
        guest: "Guest"
    };
    console.log(`  userRoles:`, userRoles);

    const pages: Record<"home" | "about" | "contact", { title: string }> = {
        home: { title: "Home Page" },
        about: { title: "About Us" },
        contact: { title: "Contact" }
    };
    console.log(`  pages:`, pages);

    // 5. Pick<T, K>
    console.log("\n5. Pick<T, K> - selects specific properties:");
    type UserPreview = Pick<User, "id" | "name" | "email">;
    const preview: UserPreview = {
        id: 1,
        name: "Alice",
        email: "alice@email.com"
    };
    console.log(`  UserPreview:`, preview);

    // 6. Omit<T, K>
    console.log("\n6. Omit<T, K> - omits specific properties:");
    type UserWithoutSensitive = Omit<User, "password" | "id">;
    const publicUser: UserWithoutSensitive = {
        name: "Alice",
        email: "alice@email.com",
        age: 25
    };
    console.log(`  PublicUser:`, publicUser);

    // 7. Exclude<T, U>
    console.log("\n7. Exclude<T, U> - excludes types from union:");
    type Status = "success" | "error" | "loading" | "idle";
    type NonErrorStatus = Exclude<Status, "error">;
    const status1: NonErrorStatus = "success"; // OK
    // const status2: NonErrorStatus = "error"; // Error

    // 8. Extract<T, U>
    console.log("\n8. Extract<T, U> - extracts types from union:");
    type Extracted = Extract<Status, "success" | "error">;
    const extracted1: Extracted = "success"; // OK
    const extracted2: Extracted = "error";   // OK
    // const extracted3: Extracted = "loading"; // Error

    // 9. NonNullable<T>
    console.log("\n9. NonNullable<T> - removes null/undefined:");
    type NullableString = string | null | undefined;
    type NonNullString = NonNullable<NullableString>;
    const str: NonNullString = "hello"; // OK
    // const str2: NonNullString = null; // Error
}

demonstrateUtilityTypes();
```


## Solution 9: Generic Conditional Types

```typescript
// 1. IsString type
type IsString<T> = T extends string ? true : false;

// 2. IsArray type
type IsArray<T> = T extends any[] ? true : false;

// 3. ElementType type
type ElementType<T> = T extends (infer U)[] ? U : T;

// 4. ReturnType (custom implementation)
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

// 5. NonNullable (custom implementation)
type MyNonNullable<T> = T extends null | undefined ? never : T;

// 6. DeepReadonly type
type DeepReadonly<T> = {
    readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

// 7. Conditional function
function processValue<T>(value: T): IsString<T> extends true ? string : number {
    if (typeof value === "string") {
        return value.toUpperCase() as any;
    }
    return (value as any) * 2;
}

// Test conditional types
console.log("=== GENERIC CONDITIONAL TYPES ===\n");

console.log("1. IsString<T>:");
type Test1 = IsString<string>;  // true
type Test2 = IsString<number>;  // false
type Test3 = IsString<boolean>; // false

console.log(`  IsString<string> = true`);
console.log(`  IsString<number> = false`);

console.log("\n2. IsArray<T>:");
type Test4 = IsArray<number[]>;   // true
type Test5 = IsArray<number>;     // false
console.log(`  IsArray<number[]> = true`);
console.log(`  IsArray<number> = false`);

console.log("\n3. ElementType<T>:");
type Test6 = ElementType<string[]>;  // string
type Test7 = ElementType<number[]>;  // number
type Test8 = ElementType<boolean>;    // boolean
console.log(`  ElementType<string[]> = string`);
console.log(`  ElementType<number[]> = number`);
console.log(`  ElementType<boolean> = boolean`);

console.log("\n4. MyReturnType<T>:");
type Test9 = MyReturnType<() => string>;        // string
type Test10 = MyReturnType<(a: number) => boolean>; // boolean
console.log(`  MyReturnType<() => string> = string`);
console.log(`  MyReturnType<(a: number) => boolean> = boolean`);

console.log("\n5. MyNonNullable<T>:");
type Test11 = MyNonNullable<string | null>;      // string
type Test12 = MyNonNullable<number | undefined>; // number
console.log(`  MyNonNullable<string | null> = string`);
console.log(`  MyNonNullable<number | undefined> = number`);

console.log("\n6. DeepReadonly<T>:");
interface Nested {
    a: number;
    b: {
        c: string;
        d: {
            e: boolean;
        };
    };
}

type ReadonlyNested = DeepReadonly<Nested>;
console.log(`  DeepReadonly makes all nested properties readonly`);

console.log("\n7. Conditional function:");
const result1 = processValue("hello");
const result2 = processValue(42);
console.log(`  processValue("hello"): ${result1}`);
console.log(`  processValue(42): ${result2}`);
```


## Solution 10: Generic Mapped Types


```typescript

// 1. Nullable<T> - makes all properties nullable
type Nullable<T> = {
    [P in keyof T]: T[P] | null;
};

// 2. Stringify<T> - converts all properties to string
type Stringify<T> = {
    [P in keyof T]: string;
};

// 3. Clone<T> - creates mutable copy (removes readonly)
type Clone<T> = {
    -readonly [P in keyof T]: T[P];
};

// 4. DeepReadonly<T> - makes all nested properties readonly
type DeepReadonly2<T> = {
    readonly [P in keyof T]: T[P] extends object ? DeepReadonly2<T[P]> : T[P];
};

// 5. Functional<T> - converts methods to function signatures
type Functional<T> = {
    [P in keyof T]: T[P] extends (...args: infer A) => infer R
        ? (...args: A) => R
        : T[P];
};

// 6. Optional<T> - makes all properties optional
type Optional<T> = {
    [P in keyof T]?: T[P];
};

// 7. Required<T> - makes all properties required
type Required2<T> = {
    [P in keyof T]-?: T[P];
};

// Test mapped types
console.log("=== GENERIC MAPPED TYPES ===\n");

interface Point {
    x: number;
    y: number;
}

interface Person {
    name: string;
    age: number;
    address: {
        street: string;
        city: string;
    };
    greet(): string;
}

console.log("1. Nullable<T>:");
type NullablePoint = Nullable<Point>;
const p1: NullablePoint = { x: 10, y: null };
const p2: NullablePoint = { x: null, y: 20 };
console.log(`  NullablePoint allows null:`, p1);

console.log("\n2. Stringify<T>:");
type StringifyPoint = Stringify<Point>;
const p3: StringifyPoint = { x: "10", y: "20" };
console.log(`  StringifyPoint:`, p3);

console.log("\n3. Clone<T>:");
interface ReadonlyPoint {
    readonly x: number;
    readonly y: number;
}
type MutablePoint = Clone<ReadonlyPoint>;
const p4: MutablePoint = { x: 10, y: 20 };
p4.x = 15; // OK now
console.log(`  Clone removed readonly:`, p4);

console.log("\n4. DeepReadonly<T>:");
type ReadonlyPerson = DeepReadonly2<Person>;
const person: ReadonlyPerson = {
    name: "Alice",
    age: 25,
    address: {
        street: "123 Main St",
        city: "New York"
    },
    greet: () => "Hello"
};
// person.address.city = "Boston"; // Error: readonly

console.log("\n5. Functional<T>:");
type FunctionalPerson = Functional<Person>;
const fnPerson: FunctionalPerson = {
    name: "Alice",
    age: 25,
    address: { street: "Main", city: "NYC" },
    greet: () => "Hello"
};
console.log(`  greet() returned: ${fnPerson.greet()}`);

console.log("\n6. Optional<T>:");
type OptionalPoint = Optional<Point>;
const p5: OptionalPoint = { x: 10 }; // y is optional
console.log(`  OptionalPoint:`, p5);

console.log("\n7. Required<T>:");
interface PartialPerson {
    name?: string;
    age?: number;
}
type RequiredPerson = Required2<PartialPerson>;
const p6: RequiredPerson = { name: "Alice", age: 25 }; // Both required
console.log(`  RequiredPerson:`, p6);
```


## Solution 11: Generic Repository Pattern

```typescript

// Generic Repository interface
interface Repository<T, ID> {
    findById(id: ID): T | undefined;
    findAll(): T[];
    create(item: T): T;
    update(id: ID, item: Partial<T>): T | undefined;
    delete(id: ID): boolean;
    count(): number;
    exists(id: ID): boolean;
}

// Base entity interface
interface Entity {
    id: string | number;
    createdAt?: Date;
    updatedAt?: Date;
}

// Base Repository with common functionality
abstract class BaseRepository<T extends Entity, ID> implements Repository<T, ID> {
    protected items: Map<ID, T> = new Map();
    protected events: RepositoryEvent[] = [];

    abstract generateId(): ID;

    findById(id: ID): T | undefined {
        return this.items.get(id);
    }

    findAll(): T[] {
        return Array.from(this.items.values());
    }

    create(item: T): T {
        const newItem = {
            ...item,
            id: item.id || this.generateId(),
            createdAt: item.createdAt || new Date(),
            updatedAt: new Date()
        };
        this.items.set(newItem.id as any, newItem);
        this.emitEvent("create", newItem);
        return newItem;
    }

    update(id: ID, item: Partial<T>): T | undefined {
        const existing = this.items.get(id);
        if (!existing) return undefined;

        const updated = {
            ...existing,
            ...item,
            updatedAt: new Date()
        };
        this.items.set(id, updated);
        this.emitEvent("update", updated);
        return updated;
    }

    delete(id: ID): boolean {
        const deleted = this.items.delete(id);
        if (deleted) {
            this.emitEvent("delete", { id } as T);
        }
        return deleted;
    }

    count(): number {
        return this.items.size;
    }

    exists(id: ID): boolean {
        return this.items.has(id);
    }

    // Event handling
    on(event: RepositoryEventType, handler: (item: T) => void): void {
        this.events.push({ type: event, handler });
    }

    protected emitEvent(type: RepositoryEventType, item: T): void {
        this.events
            .filter(e => e.type === type)
            .forEach(e => e.handler(item));
    }

    // Query methods
    findWhere(predicate: (item: T) => boolean): T[] {
        return this.findAll().filter(predicate);
    }

    findFirst(predicate: (item: T) => boolean): T | undefined {
        return this.findAll().find(predicate);
    }
}

// Event types
type RepositoryEventType = "create" | "update" | "delete";
interface RepositoryEvent {
    type: RepositoryEventType;
    handler: (item: any) => void;
}

// In-memory repository implementation
class InMemoryRepository<T extends Entity, ID> extends BaseRepository<T, ID> {
    private currentId: number = 1;

    generateId(): ID {
        return (this.currentId++ as any) as ID;
    }

    // Additional query methods
    findByIds(ids: ID[]): T[] {
        return ids
            .map(id => this.findById(id))
            .filter((item): item is T => item !== undefined);
    }

    deleteWhere(predicate: (item: T) => boolean): number {
        const toDelete = this.findWhere(predicate);
        toDelete.forEach(item => this.delete(item.id as any));
        return toDelete.length;
    }

    updateWhere(predicate: (item: T) => boolean, updates: Partial<T>): number {
        const toUpdate = this.findWhere(predicate);
        toUpdate.forEach(item => {
            this.update(item.id as any, updates);
        });
        return toUpdate.length;
    }
}

// Example entities
interface User extends Entity {
    name: string;
    email: string;
    age?: number;
}

interface Product extends Entity {
    name: string;
    price: number;
    inStock: boolean;
}

// Test the repository
console.log("=== GENERIC REPOSITORY PATTERN ===\n");

// Create repositories
const userRepo = new InMemoryRepository<User, number>();
const productRepo = new InMemoryRepository<Product, string>();

// Add event listeners
userRepo.on("create", (user) => console.log(`  👤 User created: ${user.name}`));
userRepo.on("update", (user) => console.log(`  📝 User updated: ${user.name}`));
userRepo.on("delete", (user) => console.log(`  🗑️ User deleted`));

// Create users
const user1 = userRepo.create({
    name: "Alice",
    email: "alice@email.com",
    age: 25
} as User);

const user2 = userRepo.create({
    name: "Bob",
    email: "bob@email.com",
    age: 30
} as User);

console.log(`\nAll users:`, userRepo.findAll());

// Update user
userRepo.update(user1.id as number, { name: "Alice Smith", age: 26 });

// Find user
const found = userRepo.findById(user1.id as number);
console.log(`\nFound user:`, found);

// Query users
const adults = userRepo.findWhere(user => (user.age || 0) >= 18);
console.log(`\nAdults:`, adults);

// Delete user
userRepo.delete(user2.id as number);
console.log(`\nAfter delete, count: ${userRepo.count()}`);

// Test with products
console.log("\n--- Products ---");
const product1 = productRepo.create({
    name: "Laptop",
    price: 999.99,
    inStock: true
} as Product);

const product2 = productRepo.create({
    name: "Mouse",
    price: 29.99,
    inStock: true
} as Product);

console.log(`Products:`, productRepo.findAll());
console.log(`In stock:`, productRepo.findWhere(p => p.inStock).length);
```


## Solution 12: Generic Event System


```typescript

// Event types
type EventMap = Record<string, any>;

type EventKey<T extends EventMap> = string & keyof T;
type EventReceiver<T> = (payload: T) => void;

// Generic Event Emitter
class EventEmitter<T extends EventMap> {
    private listeners: Map<EventKey<T>, Set<EventReceiver<T[EventKey<T>]>>> = new Map();
    private wildcardListeners: Set<(event: EventKey<T>, payload: any) => void> = new Set();

    // Subscribe to an event
    on<K extends EventKey<T>>(
        event: K,
        listener: EventReceiver<T[K]>
    ): () => void {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }
        this.listeners.get(event)!.add(listener);

        // Return unsubscribe function
        return () => this.off(event, listener);
    }

    // Subscribe to all events (wildcard)
    onAny(listener: (event: EventKey<T>, payload: any) => void): () => void {
        this.wildcardListeners.add(listener);
        return () => this.wildcardListeners.delete(listener);
    }

    // Unsubscribe
    off<K extends EventKey<T>>(
        event: K,
        listener: EventReceiver<T[K]>
    ): void {
        this.listeners.get(event)?.delete(listener);
    }

    // Emit an event
    emit<K extends EventKey<T>>(event: K, payload: T[K]): void {
        console.log(`\n  📢 Emitting '${event}':`, payload);

        // Call specific listeners
        this.listeners.get(event)?.forEach(listener => {
            try {
                listener(payload);
            } catch (error) {
                console.error(`    Error in listener for ${event}:`, error);
            }
        });

        // Call wildcard listeners
        this.wildcardListeners.forEach(listener => {
            try {
                listener(event, payload);
            } catch (error) {
                console.error(`    Error in wildcard listener:`, error);
            }
        });
    }

    // Clear all listeners for an event
    clear(event: EventKey<T>): void {
        this.listeners.delete(event);
    }

    // Clear all listeners
    clearAll(): void {
        this.listeners.clear();
        this.wildcardListeners.clear();
    }

    // Get listener count for an event
    listenerCount(event: EventKey<T>): number {
        return this.listeners.get(event)?.size || 0;
    }
}

// Define event types
interface AppEvents {
    'user:created': { id: number; name: string; email: string };
    'user:updated': { id: number; changes: Partial<{ name: string; email: string }> };
    'user:deleted': { id: number };
    'product:created': { id: number; name: string; price: number };
    'product:updated': { id: number; changes: Partial<{ name: string; price: number }> };
    'order:placed': { orderId: string; userId: number; total: number };
    'system:error': { code: number; message: string };
}

// Test the event system
console.log("=== GENERIC EVENT SYSTEM ===\n");

const events = new EventEmitter<AppEvents>();

// Subscribe to specific events
const unsubscribeUserCreated = events.on('user:created', (user) => {
    console.log(`    👤 Handler: User created - ${user.name} (${user.email})`);
});

events.on('user:updated', (data) => {
    console.log(`    📝 Handler: User ${data.id} updated with:`, data.changes);
});

events.on('product:created', (product) => {
    console.log(`    📦 Handler: New product - ${product.name} ($${product.price})`);
});

events.on('system:error', (error) => {
    console.log(`    ❌ Handler: Error ${error.code} - ${error.message}`);
});

// Subscribe to all events
events.onAny((event, payload) => {
    console.log(`    🔍 Wildcard: Event '${event}' occurred`);
});

// Emit events
console.log("Emitting events:");

events.emit('user:created', {
    id: 1,
    name: "Alice",
    email: "alice@email.com"
});

events.emit('user:updated', {
    id: 1,
    changes: { name: "Alice Smith" }
});

events.emit('product:created', {
    id: 101,
    name: "Laptop",
    price: 999.99
});

events.emit('system:error', {
    code: 500,
    message: "Database connection failed"
});

// Show listener counts
console.log("\n=== LISTENER STATS ===");
console.log(`  user:created: ${events.listenerCount('user:created')} listener(s)`);
console.log(`  product:created: ${events.listenerCount('product:created')} listener(s)`);
console.log(`  order:placed: ${events.listenerCount('order:placed')} listener(s)`);

// Unsubscribe and test
console.log("\n=== AFTER UNSUBSCRIBE ===");
unsubscribeUserCreated();

events.emit('user:created', {
    id: 2,
    name: "Bob",
    email: "bob@email.com"
}); // This won't trigger the specific handler, but wildcard still works
```


## Solution 13: Generic Validation System


```typescript

// Validation result type
interface ValidationResult {
    isValid: boolean;
    errors: string[];
}

// Generic Validator interface
interface Validator<T> {
    validate(value: T): ValidationResult;
}

// Base validator class
abstract class BaseValidator<T> implements Validator<T> {
    protected errors: string[] = [];

    abstract validate(value: T): ValidationResult;

    protected addError(message: string): void {
        this.errors.push(message);
    }

    protected clearErrors(): void {
        this.errors = [];
    }

    protected createResult(): ValidationResult {
        return {
            isValid: this.errors.length === 0,
            errors: [...this.errors]
        };
    }
}

// String validators
class StringValidator extends BaseValidator<string> {
    constructor(
        private options: {
            minLength?: number;
            maxLength?: number;
            pattern?: RegExp;
            required?: boolean;
        } = {}
    ) {
        super();
    }

    validate(value: string): ValidationResult {
        this.clearErrors();

        if (this.options.required && (!value || value.trim().length === 0)) {
            this.addError("Value is required");
        }

        if (value) {
            if (this.options.minLength && value.length < this.options.minLength) {
                this.addError(`Minimum length is ${this.options.minLength}`);
            }

            if (this.options.maxLength && value.length > this.options.maxLength) {
                this.addError(`Maximum length is ${this.options.maxLength}`);
            }

            if (this.options.pattern && !this.options.pattern.test(value)) {
                this.addError(`Value does not match required pattern`);
            }
        }

        return this.createResult();
    }
}

// Number validators
class NumberValidator extends BaseValidator<number> {
    constructor(
        private options: {
            min?: number;
            max?: number;
            integer?: boolean;
            positive?: boolean;
        } = {}
    ) {
        super();
    }

    validate(value: number): ValidationResult {
        this.clearErrors();

        if (this.options.positive && value <= 0) {
            this.addError("Value must be positive");
        }

        if (this.options.integer && !Number.isInteger(value)) {
            this.addError("Value must be an integer");
        }

        if (this.options.min !== undefined && value < this.options.min) {
            this.addError(`Minimum value is ${this.options.min}`);
        }

        if (this.options.max !== undefined && value > this.options.max) {
            this.addError(`Maximum value is ${this.options.max}`);
        }

        return this.createResult();
    }
}

// Email validator
class EmailValidator extends StringValidator {
    constructor() {
        super({
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            required: true
        });
    }
}

// Object validator
class ObjectValidator<T extends object> extends BaseValidator<T> {
    private validators: {
        [K in keyof T]?: Validator<T[K]>;
    } = {};

    constructor(private schema: { [K in keyof T]?: Validator<T[K]> }) {
        super();
        this.validators = schema;
    }

    validate(value: T): ValidationResult {
        this.clearErrors();

        for (const key in this.validators) {
            const validator = this.validators[key];
            const fieldValue = value[key];

            if (validator) {
                const result = validator.validate(fieldValue);
                if (!result.isValid) {
                    result.errors.forEach(err => {
                        this.addError(`${String(key)}: ${err}`);
                    });
                }
            }
        }

        return this.createResult();
    }
}

// Compose validators
class AndValidator<T> extends BaseValidator<T> {
    constructor(private validators: Validator<T>[]) {
        super();
    }

    validate(value: T): ValidationResult {
        this.clearErrors();

        for (const validator of this.validators) {
            const result = validator.validate(value);
            if (!result.isValid) {
                this.errors.push(...result.errors);
            }
        }

        return this.createResult();
    }
}

class OrValidator<T> extends BaseValidator<T> {
    constructor(private validators: Validator<T>[]) {
        super();
    }

    validate(value: T): ValidationResult {
        this.clearErrors();

        const results = this.validators.map(v => v.validate(value));
        const anyValid = results.some(r => r.isValid);

        if (!anyValid) {
            results.forEach(r => this.errors.push(...r.errors));
        }

        return this.createResult();
    }
}

// Test validation system
console.log("=== GENERIC VALIDATION SYSTEM ===\n");

// String validation
console.log("String Validation:");
const nameValidator = new StringValidator({ minLength: 2, maxLength: 50, required: true });
console.log(`  "Alice":`, nameValidator.validate("Alice"));
console.log(`  "A":`, nameValidator.validate("A"));
console.log(`  "":`, nameValidator.validate(""));

// Email validation
console.log("\nEmail Validation:");
const emailValidator = new EmailValidator();
console.log(`  "test@email.com":`, emailValidator.validate("test@email.com"));
console.log(`  "invalid":`, emailValidator.validate("invalid"));

// Number validation
console.log("\nNumber Validation:");
const ageValidator = new NumberValidator({ min: 0, max: 150, integer: true });
console.log(`  age 25:`, ageValidator.validate(25));
console.log(`  age -5:`, ageValidator.validate(-5));
console.log(`  age 200:`, ageValidator.validate(200));

// Object validation
console.log("\nObject Validation:");
interface Person {
    name: string;
    age: number;
    email: string;
}

const personValidator = new ObjectValidator<Person>({
    name: nameValidator,
    age: ageValidator,
    email: emailValidator
});

const validPerson = { name: "Alice", age: 25, email: "alice@email.com" };
const invalidPerson = { name: "A", age: -5, email: "invalid" };

console.log(`  Valid person:`, personValidator.validate(validPerson));
console.log(`  Invalid person:`, personValidator.validate(invalidPerson));

// Composed validators
console.log("\nComposed Validators:");
const positiveEvenValidator = new AndValidator<number>([
    new NumberValidator({ positive: true }),
    new NumberValidator({ integer: true }),
    {
        validate: (n) => ({
            isValid: n % 2 === 0,
            errors: n % 2 !== 0 ? ["Must be even"] : []
        })
    }
]);

console.log(`  positiveEvenValidator(4):`, positiveEvenValidator.validate(4));
console.log(`  positiveEvenValidator(5):`, positiveEvenValidator.validate(5));
```


## Solution 14: Generic API Client

```typescript

// API Response types
interface ApiResponse<T> {
    data: T;
    status: number;
    statusText: string;
    headers: Record<string, string>;
}

interface ApiError {
    message: string;
    code: number;
    details?: any;
}

// Request interceptor type
type RequestInterceptor = (config: RequestConfig) => RequestConfig;
type ResponseInterceptor = <T>(response: ApiResponse<T>) => ApiResponse<T>;
type ErrorInterceptor = (error: ApiError) => ApiError;

// Request configuration
interface RequestConfig {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    url: string;
    headers?: Record<string, string>;
    params?: Record<string, string>;
    data?: any;
    timeout?: number;
    withCredentials?: boolean;
}

// Cache entry
interface CacheEntry<T> {
    data: T;
    timestamp: number;
    expiresAt: number;
}

// Generic API Client
class ApiClient {
    private baseURL: string;
    private defaultHeaders: Record<string, string>;
    private requestInterceptors: RequestInterceptor[] = [];
    private responseInterceptors: ResponseInterceptor[] = [];
    private errorInterceptors: ErrorInterceptor[] = [];
    private cache: Map<string, CacheEntry<any>> = new Map();
    private defaultTimeout: number = 30000;

    constructor(baseURL: string, defaultHeaders: Record<string, string> = {}) {
        this.baseURL = baseURL;
        this.defaultHeaders = {
            'Content-Type': 'application/json',
            ...defaultHeaders
        };
    }

    // Interceptor registration
    addRequestInterceptor(interceptor: RequestInterceptor): () => void {
        this.requestInterceptors.push(interceptor);
        return () => {
            const index = this.requestInterceptors.indexOf(interceptor);
            if (index > -1) this.requestInterceptors.splice(index, 1);
        };
    }

    addResponseInterceptor(interceptor: ResponseInterceptor): () => void {
        this.responseInterceptors.push(interceptor);
        return () => {
            const index = this.responseInterceptors.indexOf(interceptor);
            if (index > -1) this.responseInterceptors.splice(index, 1);
        };
    }

    addErrorInterceptor(interceptor: ErrorInterceptor): () => void {
        this.errorInterceptors.push(interceptor);
        return () => {
            const index = this.errorInterceptors.indexOf(interceptor);
            if (index > -1) this.errorInterceptors.splice(index, 1);
        };
    }

    // Cache management
    setCache<T>(key: string, data: T, ttlMs: number = 60000): void {
        const now = Date.now();
        this.cache.set(key, {
            data,
            timestamp: now,
            expiresAt: now + ttlMs
        });
    }

    getCache<T>(key: string): T | null {
        const entry = this.cache.get(key);
        if (!entry) return null;
        
        if (Date.now() > entry.expiresAt) {
            this.cache.delete(key);
            return null;
        }
        
        return entry.data as T;
    }

    clearCache(): void {
        this.cache.clear();
    }

    // Request method
    private async request<T>(config: RequestConfig): Promise<ApiResponse<T>> {
        // Apply request interceptors
        let finalConfig = { ...config };
        this.requestInterceptors.forEach(interceptor => {
            finalConfig = interceptor(finalConfig);
        });

        // Build URL
        const url = new URL(finalConfig.url, this.baseURL);
        if (finalConfig.params) {
            Object.entries(finalConfig.params).forEach(([key, value]) => {
                url.searchParams.append(key, value);
            });
        }

        // Check cache for GET requests
        const cacheKey = url.toString();
        if (finalConfig.method === 'GET') {
            const cached = this.getCache<T>(cacheKey);
            if (cached) {
                console.log(`  [CACHE] Returning cached data for ${finalConfig.url}`);
                return {
                    data: cached,
                    status: 200,
                    statusText: 'OK (cached)',
                    headers: {}
                };
            }
        }

        // Prepare fetch options
        const options: RequestInit = {
            method: finalConfig.method,
            headers: {
                ...this.defaultHeaders,
                ...finalConfig.headers
            },
            credentials: finalConfig.withCredentials ? 'include' : 'same-origin'
        };

        if (finalConfig.data) {
            options.body = JSON.stringify(finalConfig.data);
        }

        // Add timeout
        const timeout = finalConfig.timeout || this.defaultTimeout;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);
        options.signal = controller.signal;

        try {
            // Make request
            console.log(`  [API] ${finalConfig.method} ${finalConfig.url}`);
            const response = await fetch(url.toString(), options);
            clearTimeout(timeoutId);

            let data = await response.json();

            // Create response object
            let apiResponse: ApiResponse<T> = {
                data,
                status: response.status,
                statusText: response.statusText,
                headers: Object.fromEntries(response.headers.entries())
            };

            // Apply response interceptors
            this.responseInterceptors.forEach(interceptor => {
                apiResponse = interceptor(apiResponse);
            });

            // Cache GET responses
            if (finalConfig.method === 'GET' && response.status === 200) {
                this.setCache(cacheKey, data);
            }

            return apiResponse;
        } catch (error) {
            let apiError: ApiError = {
                message: error instanceof Error ? error.message : 'Unknown error',
                code: 500
            };

            // Apply error interceptors
            this.errorInterceptors.forEach(interceptor => {
                apiError = interceptor(apiError);
            });

            throw apiError;
        }
    }

    // HTTP methods
    async get<T>(url: string, params?: Record<string, string>, config?: Partial<RequestConfig>): Promise<ApiResponse<T>> {
        return this.request<T>({
            method: 'GET',
            url,
            params,
            ...config
        });
    }

    async post<T>(url: string, data?: any, config?: Partial<RequestConfig>): Promise<ApiResponse<T>> {
        return this.request<T>({
            method: 'POST',
            url,
            data,
            ...config
        });
    }

    async put<T>(url: string, data?: any, config?: Partial<RequestConfig>): Promise<ApiResponse<T>> {
        return this.request<T>({
            method: 'PUT',
            url,
            data,
            ...config
        });
    }

    async patch<T>(url: string, data?: any, config?: Partial<RequestConfig>): Promise<ApiResponse<T>> {
        return this.request<T>({
            method: 'PATCH',
            url,
            data,
            ...config
        });
    }

    async delete<T>(url: string, config?: Partial<RequestConfig>): Promise<ApiResponse<T>> {
        return this.request<T>({
            method: 'DELETE',
            url,
            ...config
        });
    }
}

// Test the API client
console.log("=== GENERIC API CLIENT ===\n");

// Create client
const api = new ApiClient('https://jsonplaceholder.typicode.com');

// Add interceptors
api.addRequestInterceptor(config => {
    console.log(`  [Interceptor] Request: ${config.method} ${config.url}`);
    return {
        ...config,
        headers: {
            ...config.headers,
            'X-Custom-Header': 'test'
        }
    };
});

api.addResponseInterceptor(response => {
    console.log(`  [Interceptor] Response: ${response.status}`);
    return response;
});

// Test requests
async function testApi() {
    try {
        // GET request
        console.log("\n1. GET /posts/1");
        const post = await api.get<{ id: number; title: string }>('/posts/1');
        console.log(`  Status: ${post.status}`);
        console.log(`  Data:`, post.data);

        // GET with params
        console.log("\n2. GET /posts with params");
        const posts = await api.get<{ id: number; title: string }[]>('/posts', {
            userId: '1'
        });
        console.log(`  Found ${posts.data.length} posts`);

        // POST request
        console.log("\n3. POST /posts");
        const newPost = await api.post<{ id: number }>('/posts', {
            title: 'Test Post',
            body: 'This is a test',
            userId: 1
        });
        console.log(`  Created post with ID: ${newPost.data.id}`);

        // Cached GET
        console.log("\n4. Cached GET (same request)");
        const cachedPost = await api.get<{ id: number; title: string }>('/posts/1');
        console.log(`  Status: ${cachedPost.status}`);
        console.log(`  Data:`, cachedPost.data);

        // Error handling
        console.log("\n5. Error handling");
        try {
            await api.get('/posts/999999');
        } catch (error) {
            console.log(`  Error caught:`, error);
        }

    } catch (error) {
        console.error('Test failed:', error);
    }
}

// Run tests
testApi();
```


## Solution 15: Complete Generic Library


```typescript

// ==============================================
// COMPLETE GENERIC LIBRARY
// ==============================================

// ==============================================
// 1. COLLECTION UTILITIES
// ==============================================

namespace CollectionUtils {
    export function map<T, U>(items: T[], fn: (item: T, index: number) => U): U[] {
        return items.map(fn);
    }

    export function filter<T>(items: T[], predicate: (item: T) => boolean): T[] {
        return items.filter(predicate);
    }

    export function reduce<T, U>(
        items: T[],
        fn: (acc: U, item: T, index: number) => U,
        initial: U
    ): U {
        return items.reduce(fn, initial);
    }

    export function find<T>(items: T[], predicate: (item: T) => boolean): T | undefined {
        return items.find(predicate);
    }

    export function some<T>(items: T[], predicate: (item: T) => boolean): boolean {
        return items.some(predicate);
    }

    export function every<T>(items: T[], predicate: (item: T) => boolean): boolean {
        return items.every(predicate);
    }

    export function groupBy<T, K extends keyof T>(items: T[], key: K): Map<T[K], T[]> {
        const map = new Map<T[K], T[]>();
        items.forEach(item => {
            const value = item[key];
            if (!map.has(value)) {
                map.set(value, []);
            }
            map.get(value)!.push(item);
        });
        return map;
    }

    export function partition<T>(
        items: T[],
        predicate: (item: T) => boolean
    ): [T[], T[]] {
        return items.reduce(
            ([pass, fail], item) =>
                predicate(item) ? [[...pass, item], fail] : [pass, [...fail, item]],
            [[] as T[], [] as T[]]
        );
    }

    export function chunk<T>(items: T[], size: number): T[][] {
        const result: T[][] = [];
        for (let i = 0; i < items.length; i += size) {
            result.push(items.slice(i, i + size));
        }
        return result;
    }

    export function shuffle<T>(items: T[]): T[] {
        const result = [...items];
        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    }
}

// ==============================================
// 2. FUNCTION UTILITIES
// ==============================================

namespace FunctionUtils {
    export function compose<T, U, V>(f: (x: U) => V, g: (x: T) => U): (x: T) => V {
        return (x: T) => f(g(x));
    }

    export function pipe<T, U, V>(f: (x: T) => U, g: (x: U) => V): (x: T) => V {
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

    export function memoize<T, U>(fn: (arg: T) => U): (arg: T) => U {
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

    export function throttle<T extends (...args: any[]) => any>(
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
}

// ==============================================
// 3. TYPE UTILITIES
// ==============================================

namespace TypeUtils {
    export type Partial<T> = {
        [P in keyof T]?: T[P];
    };

    export type Required<T> = {
        [P in keyof T]-?: T[P];
    };

    export type Readonly<T> = {
        readonly [P in keyof T]: T[P];
    };

    export type Pick<T, K extends keyof T> = {
        [P in K]: T[P];
    };

    export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

    export type Record<K extends keyof any, T> = {
        [P in K]: T;
    };

    export type NonNullable<T> = T extends null | undefined ? never : T;

    export type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

    export type Parameters<T> = T extends (...args: infer P) => any ? P : never;
}

// ==============================================
// 4. DATA STRUCTURES
// ==============================================

namespace DataStructures {
    // LinkedList
    export class LinkedList<T> {
        private head: ListNode<T> | null = null;
        private tail: ListNode<T> | null = null;
        private size: number = 0;

        append(value: T): void {
            const node = new ListNode(value);
            if (!this.head) {
                this.head = node;
                this.tail = node;
            } else {
                this.tail!.next = node;
                this.tail = node;
            }
            this.size++;
        }

        prepend(value: T): void {
            const node = new ListNode(value);
            if (!this.head) {
                this.head = node;
                this.tail = node;
            } else {
                node.next = this.head;
                this.head = node;
            }
            this.size++;
        }

        delete(value: T): boolean {
            if (!this.head) return false;

            if (this.head.value === value) {
                this.head = this.head.next;
                this.size--;
                return true;
            }

            let current = this.head;
            while (current.next) {
                if (current.next.value === value) {
                    current.next = current.next.next;
                    this.size--;
                    return true;
                }
                current = current.next;
            }
            return false;
        }

        find(value: T): boolean {
            let current = this.head;
            while (current) {
                if (current.value === value) return true;
                current = current.next;
            }
            return false;
        }

        toArray(): T[] {
            const result: T[] = [];
            let current = this.head;
            while (current) {
                result.push(current.value);
                current = current.next;
            }
            return result;
        }

        getSize(): number {
            return this.size;
        }
    }

    class ListNode<T> {
        constructor(public value: T, public next: ListNode<T> | null = null) {}
    }

    // BinaryTree
    export class BinaryTree<T> {
        private root: TreeNode<T> | null = null;

        insert(value: T): void {
            this.root = this.insertNode(this.root, value);
        }

        private insertNode(node: TreeNode<T> | null, value: T): TreeNode<T> {
            if (!node) return new TreeNode(value);

            if (value < node.value) {
                node.left = this.insertNode(node.left, value);
            } else {
                node.right = this.insertNode(node.right, value);
            }
            return node;
        }

        search(value: T): boolean {
            return this.searchNode(this.root, value);
        }

        private searchNode(node: TreeNode<T> | null, value: T): boolean {
            if (!node) return false;
            if (node.value === value) return true;
            if (value < node.value) return this.searchNode(node.left, value);
            return this.searchNode(node.right, value);
        }

        inOrder(): T[] {
            const result: T[] = [];
            this.inOrderTraversal(this.root, result);
            return result;
        }

        private inOrderTraversal(node: TreeNode<T> | null, result: T[]): void {
            if (node) {
                this.inOrderTraversal(node.left, result);
                result.push(node.value);
                this.inOrderTraversal(node.right, result);
            }
        }
    }

    class TreeNode<T> {
        constructor(
            public value: T,
            public left: TreeNode<T> | null = null,
            public right: TreeNode<T> | null = null
        ) {}
    }

    // Graph
    export class Graph<T> {
        private adjacencyList: Map<T, Set<T>> = new Map();

        addVertex(vertex: T): void {
            if (!this.adjacencyList.has(vertex)) {
                this.adjacencyList.set(vertex, new Set());
            }
        }

        addEdge(v1: T, v2: T): void {
            this.addVertex(v1);
            this.addVertex(v2);
            this.adjacencyList.get(v1)!.add(v2);
            this.adjacencyList.get(v2)!.add(v1);
        }

        getNeighbors(vertex: T): T[] {
            return Array.from(this.adjacencyList.get(vertex) || []);
        }

        bfs(start: T): T[] {
            const visited = new Set<T>();
            const queue: T[] = [start];
            const result: T[] = [];

            visited.add(start);

            while (queue.length) {
                const vertex = queue.shift()!;
                result.push(vertex);

                this.getNeighbors(vertex).forEach(neighbor => {
                    if (!visited.has(neighbor)) {
                        visited.add(neighbor);
                        queue.push(neighbor);
                    }
                });
            }

            return result;
        }
    }
}

// ==============================================
// 5. ALGORITHMS
// ==============================================

namespace Algorithms {
    export function bubbleSort<T>(arr: T[], compare?: (a: T, b: T) => number): T[] {
        const result = [...arr];
        const cmp = compare || ((a: any, b: any) => a - b);
        
        for (let i = 0; i < result.length - 1; i++) {
            for (let j = 0; j < result.length - i - 1; j++) {
                if (cmp(result[j], result[j + 1]) > 0) {
                    [result[j], result[j + 1]] = [result[j + 1], result[j]];
                }
            }
        }
        return result;
    }

    export function quickSort<T>(arr: T[], compare?: (a: T, b: T) => number): T[] {
        if (arr.length <= 1) return arr;
        
        const cmp = compare || ((a: any, b: any) => a - b);
        const pivot = arr[Math.floor(arr.length / 2)];
        const left = arr.filter(x => cmp(x, pivot) < 0);
        const middle = arr.filter(x => cmp(x, pivot) === 0);
        const right = arr.filter(x => cmp(x, pivot) > 0);
        
        return [...quickSort(left, cmp), ...middle, ...quickSort(right, cmp)];
    }

    export function binarySearch<T>(arr: T[], target: T, compare?: (a: T, b: T) => number): number {
        const cmp = compare || ((a: any, b: any) => a - b);
        let left = 0;
        let right = arr.length - 1;

        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            const comparison = cmp(arr[mid], target);

            if (comparison === 0) return mid;
            if (comparison < 0) left = mid + 1;
            else right = mid - 1;
        }

        return -1;
    }
}

// ==============================================
// TEST THE LIBRARY
// ==============================================

console.log("=== COMPLETE GENERIC LIBRARY ===\n");

// Test CollectionUtils
console.log("1. Collection Utilities:");
const numbers = [5, 2, 8, 1, 9, 3];
console.log(`  Original: [${numbers}]`);
console.log(`  filter even: [${CollectionUtils.filter(numbers, n => n % 2 === 0)}]`);
console.log(`  map double: [${CollectionUtils.map(numbers, n => n * 2)}]`);
console.log(`  reduce sum: ${CollectionUtils.reduce(numbers, (a, b) => a + b, 0)}`);
console.log(`  partition (even/odd):`, CollectionUtils.partition(numbers, n => n % 2 === 0));
console.log(`  chunk(2):`, CollectionUtils.chunk(numbers, 2));

// Test FunctionUtils
console.log("\n2. Function Utilities:");
const add = (a: number, b: number) => a + b;
const curriedAdd = FunctionUtils.curry(add);
console.log(`  curriedAdd(1)(2)(3): ${curriedAdd(1)(2)(3)}`);

// Test DataStructures
console.log("\n3. Data Structures:");
const list = new DataStructures.LinkedList<number>();
list.append(1);
list.append(2);
list.append(3);
console.log(`  LinkedList:`, list.toArray());

const tree = new DataStructures.BinaryTree<number>();
tree.insert(5);
tree.insert(3);
tree.insert(7);
tree.insert(2);
tree.insert(4);
console.log(`  BinaryTree inOrder:`, tree.inOrder());

const graph = new DataStructures.Graph<string>();
graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
console.log(`  Graph BFS from A:`, graph.bfs("A"));

// Test Algorithms
console.log("\n4. Algorithms:");
console.log(`  bubbleSort: [${Algorithms.bubbleSort([3, 1, 4, 1, 5, 9, 2, 6])}]`);
console.log(`  quickSort: [${Algorithms.quickSort([3, 1, 4, 1, 5, 9, 2, 6])}]`);
console.log(`  binarySearch index of 5: ${Algorithms.binarySearch([1,2,3,4,5,6,7], 5)}`);
```






