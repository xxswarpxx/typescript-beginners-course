# Module 07: Advanced Types - Solutions

## Solution 1: Union and Intersection Types

```typescript
// 1. Union types
type ID = number | string;
type Status = "pending" | "processing" | "completed" | "failed";

// 2. Base types for intersection
interface Person {
    name: string;
    age: number;
}

interface Address {
    street: string;
    city: string;
    zipCode: string;
}

type PersonWithAddress = Person & Address;

// 3. Shape union for discriminated union (preview)
type Shape = 
    | { kind: "circle"; radius: number }
    | { kind: "rectangle"; width: number; height: number }
    | { kind: "triangle"; base: number; height: number };

// Helper functions
function processId(id: ID): string {
    if (typeof id === "number") {
        return `ID ${id} is a number`;
    }
    return `ID "${id}" is a string`;
}

function getStatusMessage(status: Status): string {
    switch (status) {
        case "pending": return "⏳ Pending";
        case "processing": return "🔄 Processing";
        case "completed": return "✅ Completed";
        case "failed": return "❌ Failed";
        default: return "Unknown";
    }
}

function getArea(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "rectangle":
            return shape.width * shape.height;
        case "triangle":
            return 0.5 * shape.base * shape.height;
    }
}

// Test
console.log("=== UNION AND INTERSECTION TYPES ===\n");

console.log(processId(123));
console.log(processId("abc123"));

console.log("\nStatus:", getStatusMessage("processing"));

const personAddress: PersonWithAddress = {
    name: "Alice",
    age: 25,
    street: "123 Main St",
    city: "New York",
    zipCode: "10001"
};
console.log("\nPerson with address:", personAddress);

const shapes: Shape[] = [
    { kind: "circle", radius: 5 },
    { kind: "rectangle", width: 4, height: 6 },
    { kind: "triangle", base: 3, height: 4 }
];

console.log("\nAreas:");
shapes.forEach(shape => {
    console.log(`  ${shape.kind}: ${getArea(shape).toFixed(2)}`);
});
```

## Solution 2: Discriminated Unions

```typescript
// 1. API Response union
type ApiResponse<T> = 
    | { status: "success"; data: T; timestamp: Date }
    | { status: "error"; error: string; code?: number }
    | { status: "loading" };

// 2. User Action union
type UserAction = 
    | { type: "click"; x: number; y: number; button: number }
    | { type: "keypress"; key: string; ctrlKey: boolean; shiftKey: boolean }
    | { type: "scroll"; deltaX: number; deltaY: number }
    | { type: "resize"; width: number; height: number };

// 3. Form Field union
type FormField = 
    | { type: "text"; value: string; placeholder?: string }
    | { type: "number"; value: number; min?: number; max?: number }
    | { type: "checkbox"; checked: boolean; label: string }
    | { type: "select"; options: string[]; selected: string; multiple?: boolean };

// Helper functions with exhaustive checking
function handleApiResponse<T>(response: ApiResponse<T>): string {
    switch (response.status) {
        case "success":
            return `✅ Success: ${JSON.stringify(response.data)} at ${response.timestamp.toLocaleTimeString()}`;
        case "error":
            return `❌ Error ${response.code ? `(${response.code})` : ''}: ${response.error}`;
        case "loading":
            return "⏳ Loading...";
        default:
            // Exhaustive check
            const _exhaustive: never = response;
            return _exhaustive;
    }
}

function handleUserAction(action: UserAction): string {
    switch (action.type) {
        case "click":
            return `🖱️ Click at (${action.x}, ${action.y}) with button ${action.button}`;
        case "keypress":
            return `⌨️ Key '${action.key}' pressed ${action.ctrlKey ? '(Ctrl)' : ''} ${action.shiftKey ? '(Shift)' : ''}`;
        case "scroll":
            return `📜 Scrolled (dx: ${action.deltaX}, dy: ${action.deltaY})`;
        case "resize":
            return `📏 Resized to ${action.width}x${action.height}`;
        default:
            const _exhaustive: never = action;
            return _exhaustive;
    }
}

function renderFormField(field: FormField): string {
    switch (field.type) {
        case "text":
            return `[Text] "${field.value}"${field.placeholder ? ` (placeholder: ${field.placeholder})` : ''}`;
        case "number":
            return `[Number] ${field.value} [${field.min ?? '-∞'}, ${field.max ?? '∞'}]`;
        case "checkbox":
            return `[Checkbox] ${field.label}: ${field.checked ? '✓' : '☐'}`;
        case "select":
            return `[Select] ${field.selected} from [${field.options.join(', ')}]${field.multiple ? ' (multiple)' : ''}`;
        default:
            const _exhaustive: never = field;
            return _exhaustive;
    }
}

// Test
console.log("=== DISCRIMINATED UNIONS ===\n");

// API Responses
console.log("API Responses:");
console.log("  " + handleApiResponse({ 
    status: "success", 
    data: { id: 1, name: "Alice" }, 
    timestamp: new Date() 
}));
console.log("  " + handleApiResponse({ 
    status: "error", 
    error: "Not found", 
    code: 404 
}));
console.log("  " + handleApiResponse({ status: "loading" }));

// User Actions
console.log("\nUser Actions:");
console.log("  " + handleUserAction({ type: "click", x: 100, y: 200, button: 0 }));
console.log("  " + handleUserAction({ type: "keypress", key: "Enter", ctrlKey: false, shiftKey: false }));
console.log("  " + handleUserAction({ type: "scroll", deltaX: 0, deltaY: 50 }));
console.log("  " + handleUserAction({ type: "resize", width: 1024, height: 768 }));

// Form Fields
console.log("\nForm Fields:");
console.log("  " + renderFormField({ type: "text", value: "hello", placeholder: "Enter text" }));
console.log("  " + renderFormField({ type: "number", value: 42, min: 0, max: 100 }));
console.log("  " + renderFormField({ type: "checkbox", checked: true, label: "Accept terms" }));
console.log("  " + renderFormField({ 
    type: "select", 
    options: ["Red", "Green", "Blue"], 
    selected: "Green" 
}));
```

## Solution 3: Type Guards

```typescript
// 1. Basic type guards
function isString(value: any): value is string {
    return typeof value === "string";
}

function isNumber(value: any): value is number {
    return typeof value === "number" && !isNaN(value);
}

function isBoolean(value: any): value is boolean {
    return typeof value === "boolean";
}

function isArray(value: any): value is any[] {
    return Array.isArray(value);
}

function isDate(value: any): value is Date {
    return value instanceof Date && !isNaN(value.getTime());
}

// 2. Animal interfaces for custom type guard
interface Dog {
    breed: string;
    bark(): string;
    wagTail(): string;
}

interface Cat {
    breed: string;
    meow(): string;
    purr(): string;
}

type Animal = Dog | Cat;

// Custom type guards
function isDog(animal: Animal): animal is Dog {
    return (animal as Dog).bark !== undefined;
}

function isCat(animal: Animal): animal is Cat {
    return (animal as Cat).meow !== undefined;
}

// 3. Complex type guard with in operator
function isDogWithIn(animal: Animal): animal is Dog {
    return 'bark' in animal;
}

// 4. Type guard for null/undefined
function isDefined<T>(value: T | null | undefined): value is T {
    return value !== null && value !== undefined;
}

// Test functions using type guards
function processValue(value: any): string {
    if (isString(value)) {
        return `String: "${value}" (length: ${value.length})`;
    } else if (isNumber(value)) {
        return `Number: ${value} (squared: ${value * value})`;
    } else if (isBoolean(value)) {
        return `Boolean: ${value}`;
    } else if (isArray(value)) {
        return `Array: [${value}] (length: ${value.length})`;
    } else if (isDate(value)) {
        return `Date: ${value.toISOString()}`;
    }
    return `Unknown type: ${typeof value}`;
}

function makeSound(animal: Animal): string {
    if (isDog(animal)) {
        return `${animal.bark()} ${animal.wagTail()}`;
    } else {
        return `${animal.meow()} ${animal.purr()}`;
    }
}

// Test
console.log("=== TYPE GUARDS ===\n");

console.log("Basic type guards:");
console.log(`  isString("hello"): ${isString("hello")}`);
console.log(`  isString(42): ${isString(42)}`);
console.log(`  isNumber(42): ${isNumber(42)}`);
console.log(`  isNumber(NaN): ${isNumber(NaN)}`);
console.log(`  isArray([1,2,3]): ${isArray([1, 2, 3])}`);
console.log(`  isArray("hello"): ${isArray("hello")}`);
console.log(`  isDate(new Date()): ${isDate(new Date())}`);
console.log(`  isDate("2024"): ${isDate("2024")}`);

console.log("\nprocessValue with different types:");
console.log(`  ${processValue("hello")}`);
console.log(`  ${processValue(42)}`);
console.log(`  ${processValue(true)}`);
console.log(`  ${processValue([1, 2, 3])}`);
console.log(`  ${processValue(new Date())}`);

console.log("\nCustom type guards:");
const dog: Dog = {
    breed: "Labrador",
    bark: () => "Woof! Woof!",
    wagTail: () => "*wagging tail*"
};

const cat: Cat = {
    breed: "Siamese",
    meow: () => "Meow!",
    purr: () => "*purring*"
};

console.log(`  Dog: ${makeSound(dog)}`);
console.log(`  Cat: ${makeSound(cat)}`);

console.log("\nisDefined guard:");
console.log(`  isDefined("hello"): ${isDefined("hello")}`);
console.log(`  isDefined(null): ${isDefined(null)}`);
console.log(`  isDefined(undefined): ${isDefined(undefined)}`);

// Assertion function
function assertIsNumber(value: any): asserts value is number {
    if (typeof value !== "number") {
        throw new Error("Value must be a number");
    }
}

function multiplySafely(a: any, b: any): number {
    assertIsNumber(a);
    assertIsNumber(b);
    return a * b; // TypeScript knows a and b are numbers
}

console.log("\nAssertion function:");
console.log(`  multiplySafely(5, 3): ${multiplySafely(5, 3)}`);
```

## Solution 4: Mapped Types

```typescript
// 1. Nullable type - makes all properties nullable
type Nullable<T> = {
    [P in keyof T]: T[P] | null;
};

// 2. Stringify type - converts all properties to string
type Stringify<T> = {
    [P in keyof T]: string;
};

// 3. Clone type - removes readonly modifiers
type Clone<T> = {
    -readonly [P in keyof T]: T[P];
};

// 4. Getters type - creates getter methods
type Getters<T> = {
    [P in keyof T as `get${Capitalize<string & P>}`]: () => T[P];
};

// 5. Setters type - creates setter methods
type Setters<T> = {
    [P in keyof T as `set${Capitalize<string & P>}`]: (value: T[P]) => void;
};

// 6. DeepReadonly type - makes all nested properties readonly
type DeepReadonly<T> = {
    readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

// 7. DeepRequired type - makes all nested properties required
type DeepRequired<T> = {
    [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : T[P];
};

// 8. DeepPartial type - makes all nested properties optional
type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Test types
interface Person {
    name: string;
    age: number;
    address: {
        street: string;
        city: string;
        coordinates: {
            lat: number;
            lng: number;
        };
    };
}

interface ReadonlyPerson {
    readonly name: string;
    readonly age: number;
}

// Test the mapped types
console.log("=== MAPPED TYPES ===\n");

// Nullable example
type NullablePerson = Nullable<Person>;
const nullablePerson: NullablePerson = {
    name: null,
    age: 25,
    address: {
        street: "123 Main St",
        city: null,
        coordinates: {
            lat: 40.7128,
            lng: null
        }
    }
};
console.log("NullablePerson allows null:", nullablePerson);

// Stringify example
type StringifyPerson = Stringify<Person>;
const stringifyPerson: StringifyPerson = {
    name: "Alice",
    age: "25",
    address: {
        street: "123 Main St",
        city: "New York",
        coordinates: {
            lat: "40.7128",
            lng: "-74.0060"
        }
    }
};
console.log("\nStringifyPerson converts numbers to strings:", stringifyPerson);

// Clone example
type MutablePerson = Clone<ReadonlyPerson>;
const mutablePerson: MutablePerson = {
    name: "Bob",
    age: 30
};
mutablePerson.name = "Robert"; // OK - no longer readonly
console.log("\nClone removed readonly:", mutablePerson);

// Getters example
type PersonGetters = Getters<Person>;
const personGetters: PersonGetters = {
    getName: () => "Alice",
    getAge: () => 25,
    getAddress: () => ({ street: "Main", city: "NYC", coordinates: { lat: 0, lng: 0 } })
};
console.log("\nGetters created methods:");
console.log(`  getName(): ${personGetters.getName()}`);

// Setters example
type PersonSetters = Setters<Person>;
const personSetters: PersonSetters = {
    setName: (value) => console.log(`Setting name to: ${value}`),
    setAge: (value) => console.log(`Setting age to: ${value}`),
    setAddress: (value) => console.log(`Setting address to:`, value)
};
personSetters.setName("Alice");

// DeepReadonly example
type ReadonlyPerson2 = DeepReadonly<Person>;
const readonlyPerson2: ReadonlyPerson2 = {
    name: "Charlie",
    age: 35,
    address: {
        street: "456 Oak Ave",
        city: "Boston",
        coordinates: {
            lat: 42.3601,
            lng: -71.0589
        }
    }
};
// readonlyPerson2.address.city = "Cambridge"; // Error: readonly

console.log("\nDeepReadonly makes all nested properties readonly");

// Complex mapped type with conditional logic
type FunctionPropertyNames<T> = {
    [K in keyof T]: T[K] extends Function ? K : never;
}[keyof T];

type NonFunctionPropertyNames<T> = {
    [K in keyof T]: T[K] extends Function ? never : K;
}[keyof T];

class Example {
    name: string = "";
    age: number = 0;
    greet() { return "Hello"; }
    calculate() { return 42; }
}

type FunctionNames = FunctionPropertyNames<Example>; // "greet" | "calculate"
type NonFunctionNames = NonFunctionPropertyNames<Example>; // "name" | "age"

console.log("\nExtracting function property names:", 
    "FunctionPropertyNames<Example> =", 
    (["greet", "calculate"] as FunctionNames[]).join(", "));
```

## Solution 5: Conditional Types

```typescript

// 1. IsArray type
type IsArray<T> = T extends any[] ? true : false;

// 2. ElementType type
type ElementType<T> = T extends (infer U)[] ? U : T;

// 3. NonNullableKeys type
type NonNullableKeys<T> = {
    [K in keyof T]: null extends T[K] ? never : K;
}[keyof T];

// 4. FunctionPropertyNames type
type FunctionPropertyNames<T> = {
    [K in keyof T]: T[K] extends Function ? K : never;
}[keyof T];

// 5. ReturnTypeOf type
type ReturnTypeOf<T> = T extends (...args: any[]) => infer R ? R : never;

// 6. NestedType type
type NestedType<T, Path extends string> = 
    Path extends `${infer Key}.${infer Rest}`
        ? Key extends keyof T
            ? NestedType<T[Key], Rest>
            : never
        : Path extends keyof T
            ? T[Path]
            : never;

// 7. Conditional type with multiple conditions
type TypeName<T> = 
    T extends string ? "string" :
    T extends number ? "number" :
    T extends boolean ? "boolean" :
    T extends undefined ? "undefined" :
    T extends Function ? "function" :
    T extends any[] ? "array" :
    T extends Date ? "date" :
    "object";

// 8. Flatten type - unwraps nested promises/arrays
type Flatten<T> = T extends any[] 
    ? T[number] 
    : T extends Promise<infer U> 
        ? Flatten<U> 
        : T;

// Test types
interface User {
    id: number;
    name: string;
    email: string;
    age?: number;
    greet(): string;
}

interface Nested {
    user: {
        profile: {
            address: {
                city: string;
                zip: string;
            };
        };
    };
    tags: string[];
}

// Test the conditional types
console.log("=== CONDITIONAL TYPES ===\n");

// IsArray tests
type Test1 = IsArray<string[]>; // true
type Test2 = IsArray<number>; // false
console.log(`IsArray<string[]> = true`);
console.log(`IsArray<number> = false`);

// ElementType tests
type Test3 = ElementType<string[]>; // string
type Test4 = ElementType<number[]>; // number
type Test5 = ElementType<boolean>; // boolean
console.log(`\nElementType<string[]> = string`);
console.log(`ElementType<number[]> = number`);
console.log(`ElementType<boolean> = boolean`);

// NonNullableKeys tests
type Test6 = NonNullableKeys<User>; // "id" | "name" | "email" | "greet" (not "age")
console.log(`\nNonNullableKeys<User> = id | name | email | greet`);

// FunctionPropertyNames tests
type Test7 = FunctionPropertyNames<User>; // "greet"
console.log(`FunctionPropertyNames<User> = greet`);

// ReturnTypeOf tests
function add(a: number, b: number): number {
    return a + b;
}
function greet(name: string): string {
    return `Hello, ${name}`;
}
type Test8 = ReturnTypeOf<typeof add>; // number
type Test9 = ReturnTypeOf<typeof greet>; // string
console.log(`\nReturnTypeOf<typeof add> = number`);
console.log(`ReturnTypeOf<typeof greet> = string`);

// NestedType tests
type Test10 = NestedType<Nested, "user.profile.address.city">; // string
type Test11 = NestedType<Nested, "tags.0">; // string (array element type)
console.log(`\nNestedType<Nested, "user.profile.address.city"> = string`);
console.log(`NestedType<Nested, "tags"> = string[]`);

// TypeName tests
type Test12 = TypeName<string>; // "string"
type Test13 = TypeName<number>; // "number"
type Test14 = TypeName<boolean>; // "boolean"
type Test15 = TypeName<() => void>; // "function"
type Test16 = TypeName<Date>; // "date"
console.log(`\nTypeName<string> = string`);
console.log(`TypeName<number> = number`);
console.log(`TypeName<() => void> = function`);

// Flatten tests
type Test17 = Flatten<Promise<Promise<string[]>>>; // string[]
type Test18 = Flatten<number[]>; // number
console.log(`\nFlatten<Promise<Promise<string[]>>> = string[]`);
console.log(`Flatten<number[]> = number`);

// Distributive conditional types
type ToArray<T> = T extends any ? T[] : never;
type Test19 = ToArray<string | number>; // string[] | number[]
console.log(`\nToArray<string | number> = string[] | number[]`);

// Exclude implementation
type MyExclude<T, U> = T extends U ? never : T;
type Test20 = MyExclude<"a" | "b" | "c", "a" | "b">; // "c"
console.log(`MyExclude<"a" | "b" | "c", "a" | "b"> = c`);

// Extract implementation
type MyExtract<T, U> = T extends U ? T : never;
type Test21 = MyExtract<"a" | "b" | "c", "a" | "c">; // "a" | "c"
console.log(`MyExtract<"a" | "b" | "c", "a" | "c"> = a | c`);
```

## Solution 6: Template Literal Types

```typescript

// 1. CSS Unit type
type CSSUnit = 
    | `${number}px` 
    | `${number}em` 
    | `${number}rem` 
    | `${number}%` 
    | `${number}vh` 
    | `${number}vw`;

// 2. Alignment type
type Vertical = "top" | "middle" | "bottom";
type Horizontal = "left" | "center" | "right";
type Alignment = `${Vertical}-${Horizontal}`;

// 3. Event Listener type
type EventListener = 
    | "click" | "dblclick" | "mousedown" | "mouseup" | "mousemove"
    | "keydown" | "keyup" | "keypress"
    | "scroll" | "resize" | "load" | "error";

// 4. Event name with prefix
type EventName<T extends string> = `on${Capitalize<T>}`;

// 5. Route with parameters
type RouteParam<T extends string> = 
    T extends `${infer Start}:${infer Param}/${infer Rest}`
        ? RouteParam<Start> & Record<Param, string> & RouteParam<Rest>
        : T extends `${infer Start}:${infer Param}`
            ? RouteParam<Start> & Record<Param, string>
            : {};

// 6. Object path type
type ObjectPath<T> = {
    [K in keyof T]: T[K] extends object 
        ? K extends string 
            ? `${K}` | `${K}.${ObjectPath<T[K]>}` 
            : never
        : K extends string ? `${K}` : never;
}[keyof T];

// 7. String operations with template literals
type UpperCaseKeys<T> = {
    [K in keyof T as Uppercase<string & K>]: T[K];
};

type LowerCaseKeys<T> = {
    [K in keyof T as Lowercase<string & K>]: T[K];
};

type CapitalizeKeys<T> = {
    [K in keyof T as Capitalize<string & K>]: T[K];
};

// Test types
interface Person {
    firstName: string;
    lastName: string;
    age: number;
}

interface NestedObject {
    user: {
        profile: {
            name: string;
            address: {
                city: string;
                zip: string;
            };
        };
    };
    settings: {
        theme: "light" | "dark";
    };
}

// Test template literal types
console.log("=== TEMPLATE LITERAL TYPES ===\n");

// CSS Unit examples
const validCss: CSSUnit[] = [
    "10px",
    "2em",
    "1.5rem",
    "50%",
    "100vh",
    "100vw"
];
console.log("CSSUnit examples:", validCss.join(", "));

// Alignment examples
const alignments: Alignment[] = [
    "top-left", "top-center", "top-right",
    "middle-left", "middle-center", "middle-right",
    "bottom-left", "bottom-center", "bottom-right"
];
console.log("\nAlignment types:", alignments.join(", "));

// Event name examples
type ClickEvent = EventName<"click">; // "onClick"
type ChangeEvent = EventName<"change">; // "onChange"
console.log("\nEventName<\"click\"> = onClick");
console.log("EventName<\"change\"> = onChange");

// Route parameter extraction
type UserRoute = "/users/:id/posts/:postId/comments/:commentId";
type Params = RouteParam<UserRoute>;
// Params = { id: string; postId: string; commentId: string }

console.log("\nRoute parameter extraction:");
console.log("  Route: /users/:id/posts/:postId/comments/:commentId");
console.log("  Extracted params: id, postId, commentId");

// Object path extraction
type PersonPaths = ObjectPath<Person>;
type NestedPaths = ObjectPath<NestedObject>;

console.log("\nObject paths:");
console.log("  Person paths:", 
    (["firstName", "lastName", "age"] as PersonPaths[]).join(", "));
console.log("  Nested paths:", 
    (["user", "user.profile", "user.profile.name", 
      "user.profile.address", "user.profile.address.city",
      "settings", "settings.theme"] as NestedPaths[]).join(", "));

// Key transformations
type UpperPerson = UpperCaseKeys<Person>;
type LowerPerson = LowerCaseKeys<Person>;
type CapitalPerson = CapitalizeKeys<Person>;

console.log("\nKey transformations:");
console.log("  Original: firstName, lastName, age");
console.log("  Uppercase: FIRSTNAME, LASTNAME, AGE");
console.log("  Capitalize: FirstName, LastName, Age");

// String manipulation in types
type Concat<T extends string, U extends string> = `${T}-${U}`;
type Result = Concat<"hello", "world">; // "hello-world"
console.log("\nConcat<\"hello\", \"world\"> = hello-world");

// Join array elements
type Join<T extends string[], Separator extends string = ","> = 
    T extends [infer First extends string, ...infer Rest extends string[]]
        ? Rest extends []
            ? First
            : `${First}${Separator}${Join<Rest, Separator>}`
        : "";

type Colors = Join<["red", "green", "blue"], " | ">;
console.log("Join<[\"red\", \"green\", \"blue\"], \" | \"> = red | green | blue");
```

## Solution 7: Utility Types Practice

```typescript

// Sample interfaces for testing
interface User {
    id: number;
    name: string;
    email: string;
    age?: number;
    phone?: string;
    readonly createdAt: Date;
}

interface Config {
    host?: string;
    port?: number;
    timeout?: number;
    retries?: number;
}

interface Point {
    readonly x: number;
    readonly y: number;
}

// Test utility types
console.log("=== UTILITY TYPES PRACTICE ===\n");

// 1. Partial<T>
type PartialUser = Partial<User>;
function updateUser(id: number, updates: PartialUser): void {
    console.log(`  Updating user ${id} with:`, updates);
}

console.log("1. Partial<User> allows any subset of properties:");
updateUser(1, { name: "Alice" });
updateUser(1, { age: 26, phone: "555-1234" });

// 2. Required<T>
type RequiredConfig = Required<Config>;
function validateConfig(config: RequiredConfig): boolean {
    console.log(`  Validating config:`, config);
    return config.host !== undefined && config.port !== undefined;
}

const config: RequiredConfig = {
    host: "localhost",
    port: 3000,
    timeout: 5000,
    retries: 3
};
console.log("\n2. Required<Config> makes all properties required:");
validateConfig(config);

// 3. Readonly<T>
type ReadonlyUser = Readonly<User>;
const readonlyUser: ReadonlyUser = {
    id: 1,
    name: "Alice",
    email: "alice@email.com",
    createdAt: new Date()
};
console.log("\n3. Readonly<User> makes all properties readonly:");
console.log(`  User:`, readonlyUser);
// readonlyUser.name = "Bob"; // Error

// 4. Pick<T, K>
type UserPreview = Pick<User, "id" | "name" | "email">;
const preview: UserPreview = {
    id: 1,
    name: "Alice",
    email: "alice@email.com"
};
console.log("\n4. Pick<User, 'id' | 'name' | 'email'>:");
console.log(`  Preview:`, preview);

// 5. Omit<T, K>
type UserWithoutSensitive = Omit<User, "id" | "email" | "createdAt">;
const publicUser: UserWithoutSensitive = {
    name: "Alice",
    age: 25,
    phone: "555-1234"
};
console.log("\n5. Omit<User, 'id' | 'email' | 'createdAt'>:");
console.log(`  Public user:`, publicUser);

// 6. Record<K, T>
type UserRoles = Record<string, string[]>;
const roles: UserRoles = {
    admin: ["create", "read", "update", "delete"],
    user: ["read"],
    guest: []
};
console.log("\n6. Record<string, string[]>:");
console.log(`  Roles:`, roles);

type PageInfo = Record<"home" | "about" | "contact", { title: string; url: string }>;
const pages: PageInfo = {
    home: { title: "Home Page", url: "/" },
    about: { title: "About Us", url: "/about" },
    contact: { title: "Contact", url: "/contact" }
};
console.log(`  Pages:`, pages);

// 7. Exclude<T, U>
type Status = "success" | "error" | "loading" | "idle";
type NonErrorStatus = Exclude<Status, "error">; // "success" | "loading" | "idle"
console.log("\n7. Exclude<Status, 'error'> =", 
    (["success", "loading", "idle"] as NonErrorStatus[]).join(" | "));

// 8. Extract<T, U>
type Extracted = Extract<Status, "success" | "error">; // "success" | "error"
console.log("8. Extract<Status, 'success' | 'error'> =", 
    (["success", "error"] as Extracted[]).join(" | "));

// 9. NonNullable<T>
type NullableString = string | null | undefined;
type NonNullString = NonNullable<NullableString>; // string
console.log("9. NonNullable<string | null | undefined> = string");

// 10. Parameters<T>
function greet2(name: string, greeting?: string): string {
    return `${greeting || "Hello"}, ${name}!`;
}
type GreetParams = Parameters<typeof greet2>; // [string, (string | undefined)?]
console.log("\n10. Parameters<typeof greet2> = [string, (string | undefined)?]");

// 11. ReturnType<T>
type GreetReturn = ReturnType<typeof greet2>; // string
console.log("11. ReturnType<typeof greet2> = string");

// 12. ConstructorParameters<T>
class Person {
    constructor(public name: string, public age: number) {}
}
type PersonParams = ConstructorParameters<typeof Person>; // [string, number]
console.log("12. ConstructorParameters<typeof Person> = [string, number]");

// 13. InstanceType<T>
type PersonInstance = InstanceType<typeof Person>; // Person
console.log("13. InstanceType<typeof Person> = Person");

// 14. Awaited<T>
type PromiseResult = Awaited<Promise<string>>; // string
type NestedPromise = Awaited<Promise<Promise<number>>>; // number
console.log("\n14. Awaited<Promise<string>> = string");
console.log("    Awaited<Promise<Promise<number>>> = number");

// 15. ThisType<T>
interface MyThis {
    x: number;
    y: number;
}

const myObject = {
    x: 10,
    y: 20,
    moveBy: function(this: MyThis, dx: number, dy: number) {
        this.x += dx;
        this.y += dy;
    }
} as ThisType<MyThis>;

console.log("\n15. ThisType helps with 'this' typing");

```

## Solution 8: Indexed Access Types

```typescript

// Complex nested interfaces
interface Address {
    street: string;
    city: string;
    zipCode: string;
    coordinates: {
        lat: number;
        lng: number;
    };
}

interface User {
    id: number;
    name: string;
    email: string;
    address: Address;
    hobbies: string[];
    metadata: Map<string, any>;
    getFullName(): string;
}

// Test indexed access
console.log("=== INDEXED ACCESS TYPES ===\n");

// 1. Access property types
type UserNameType = User["name"]; // string
type UserAddressType = User["address"]; // Address
type UserHobbiesType = User["hobbies"]; // string[]

console.log("1. Property access:");
console.log(`  User['name'] = string`);
console.log(`  User['address'] = Address`);
console.log(`  User['hobbies'] = string[]`);

// 2. Access nested property types
type StreetType = User["address"]["street"]; // string
type CityType = User["address"]["city"]; // string
type LatType = User["address"]["coordinates"]["lat"]; // number

console.log("\n2. Nested access:");
console.log(`  User['address']['street'] = string`);
console.log(`  User['address']['coordinates']['lat'] = number`);

// 3. Access array element type
type HobbyType = User["hobbies"][0]; // string
console.log(`\n3. Array element access:`);
console.log(`  User['hobbies'][0] = string`);

// 4. Union of property types
type UserValueTypes = User[keyof User]; // Union of all property types
console.log("\n4. Union of all property types:");
console.log(`  User[keyof User] = string | number | Address | string[] | Map<any, any> | (() => string)`);

// 5. Conditional access with union
type StringProps = {
    [K in keyof User]: User[K] extends string ? K : never;
}[keyof User]; // "name" | "email"

console.log("\n5. Property names with string values:");
console.log(`  StringProps = name | email`);

// 6. Type-safe property getter
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const user: User = {
    id: 1,
    name: "Alice",
    email: "alice@email.com",
    address: {
        street: "123 Main St",
        city: "New York",
        zipCode: "10001",
        coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    hobbies: ["reading", "gaming"],
    metadata: new Map(),
    getFullName() { return this.name; }
};

console.log("\n6. Type-safe getter:");
console.log(`  getProperty(user, 'name'): ${getProperty(user, 'name')}`);
console.log(`  getProperty(user, 'address.city'): ${getProperty(user.address, 'city')}`);

// 7. Deep property access type
type DeepType<T, Path extends string> = 
    Path extends `${infer Key}.${infer Rest}`
        ? Key extends keyof T
            ? DeepType<T[Key], Rest>
            : never
        : Path extends keyof T
            ? T[Path]
            : never;

type CityType2 = DeepType<User, "address.city">; // string
type LatType2 = DeepType<User, "address.coordinates.lat">; // number
type HobbyType2 = DeepType<User, "hobbies.0">; // string

console.log("\n7. Deep property access type:");
console.log(`  DeepType<User, 'address.city'> = string`);
console.log(`  DeepType<User, 'address.coordinates.lat'> = number`);
console.log(`  DeepType<User, 'hobbies.0'> = string`);

// 8. Indexed access with templates
type WithId<T extends { id: any }> = T["id"];
type UserId = WithId<User>; // number

console.log("\n8. Template indexed access:");
console.log(`  WithId<User> = number`);

// 9. Multiple key access
type UserKeys = "id" | "name" | "email";
type UserPart = User[UserKeys]; // string | number

console.log("\n9. Multiple key access:");
console.log(`  User[UserKeys] = string | number`);

// 10. Conditional indexed access
type NullableKeys<T> = {
    [K in keyof T]: null extends T[K] ? K : never;
}[keyof T];

interface NullableUser {
    id: number;
    name: string | null;
    age?: number;
    email: string;
}

type NullableProps = NullableKeys<NullableUser>; // "name" | "age"
console.log("\n10. Nullable property names:");
console.log(`  NullableKeys<NullableUser> = name | age`);
```

## Solution 9: Keyof and Typeof

```typescript

// Sample interface for testing
interface Person {
    name: string;
    age: number;
    email: string;
    address: {
        street: string;
        city: string;
        zipCode: string;
    };
    tags: string[];
}

// Test keyof and typeof
console.log("=== KEYOF AND TYPEOF OPERATORS ===\n");

// 1. keyof operator
type PersonKeys = keyof Person; // "name" | "age" | "email" | "address" | "tags"
console.log("1. keyof Person =", 
    (["name", "age", "email", "address", "tags"] as PersonKeys[]).join(" | "));

// 2. keyof with nested types
type AddressKeys = keyof Person["address"]; // "street" | "city" | "zipCode"
console.log("2. keyof Person['address'] =", 
    (["street", "city", "zipCode"] as AddressKeys[]).join(" | "));

// 3. typeof operator
const personConst = {
    name: "Alice",
    age: 25,
    email: "alice@email.com"
} as const;

type PersonConstType = typeof personConst;
// {
//   readonly name: "Alice";
//   readonly age: 25;
//   readonly email: "alice@email.com";
// }

console.log("\n3. typeof personConst (with as const):");
console.log(`  type = { readonly name: "Alice"; readonly age: 25; readonly email: "alice@email.com" }`);

// 4. keyof typeof
const config = {
    apiUrl: "https://api.example.com",
    timeout: 5000,
    retries: 3
} as const;

type ConfigKeys = keyof typeof config; // "apiUrl" | "timeout" | "retries"
type ConfigValues = typeof config[ConfigKeys]; // string | number

console.log("\n4. keyof typeof config =", 
    (["apiUrl", "timeout", "retries"] as ConfigKeys[]).join(" | "));

// 5. Type-safe getter using keyof
function getProperty2<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const person: Person = {
    name: "Bob",
    age: 30,
    email: "bob@email.com",
    address: {
        street: "456 Oak Ave",
        city: "Boston",
        zipCode: "02101"
    },
    tags: ["developer", "typescript"]
};

console.log("\n5. Type-safe getter:");
console.log(`  getProperty(person, 'name'): ${getProperty2(person, 'name')}`);
console.log(`  getProperty(person, 'age'): ${getProperty2(person, 'age')}`);

// 6. Type-safe setter using keyof
function setProperty<T, K extends keyof T>(obj: T, key: K, value: T[K]): void {
    obj[key] = value;
}

setProperty(person, "age", 31);
console.log(`  After setProperty(person, 'age', 31): age = ${person.age}`);

// 7. Mapped type using keyof
type ReadonlyPerson = {
    readonly [K in keyof Person]: Person[K];
};

type OptionalPerson = {
    [K in keyof Person]?: Person[K];
};

// 8. Extracting keys by value type
type KeysOfType<T, U> = {
    [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

type StringKeys = KeysOfType<Person, string>; // "name" | "email"
type NumberKeys = KeysOfType<Person, number>; // "age"
type ObjectKeys = KeysOfType<Person, object>; // "address"

console.log("\n6. Keys by value type:");
console.log(`  StringKeys = name | email`);
console.log(`  NumberKeys = age`);
console.log(`  ObjectKeys = address`);

// 9. Dynamic object creation with typeof
function createFromType<T>(): T {
    return {} as T;
}

const newPerson = createFromType<Person>();
console.log("\n7. createFromType<Person>() returns empty object with Person type");

// 10. Record with keyof
type PersonRecord = Record<keyof Person, string>;
// {
//   name: string;
//   age: string;
//   email: string;
//   address: string;
//   tags: string;
// }

console.log("\n8. Record<keyof Person, string> converts all values to string");

// 11. Template literal with keyof
type PrefixedKeys<T, P extends string> = {
    [K in keyof T as `${P}${Capitalize<string & K>}`]: T[K];
};

type PrefixedPerson = PrefixedKeys<Person, "get">;
// {
//   getName: string;
//   getAge: number;
//   getEmail: string;
//   getAddress: Address;
//   getTags: string[];
// }

console.log("\n9. PrefixedKeys<Person, 'get'> adds 'get' prefix to all keys");

```

## Solution 10: Deep Readonly and Required

```typescript

// 1. DeepReadonly type
type DeepReadonly<T> = {
    readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

// 2. DeepRequired type
type DeepRequired<T> = {
    [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : T[P];
};

// 3. DeepPartial type
type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// 4. DeepNonNullable type
type DeepNonNullable<T> = {
    [P in keyof T]: T[P] extends object 
        ? DeepNonNullable<NonNullable<T[P]>> 
        : NonNullable<T[P]>;
};

// 5. DeepMutable type (remove readonly)
type DeepMutable<T> = {
    -readonly [P in keyof T]: T[P] extends object ? DeepMutable<T[P]> : T[P];
};

// 6. DeepNullable type
type DeepNullable<T> = {
    [P in keyof T]: T[P] extends object ? DeepNullable<T[P]> | null : T[P] | null;
};

// Test interfaces
interface Address {
    street: string;
    city: string;
    zipCode?: string;
    coordinates: {
        lat: number;
        lng: number;
    };
}

interface User {
    id: number;
    name: string;
    email?: string;
    address: Address;
    tags: string[];
    metadata: Record<string, any>;
    readonly createdAt: Date;
}

// Test the deep types
console.log("=== DEEP READONLY AND REQUIRED ===\n");

// Create sample data
const userData: User = {
    id: 1,
    name: "Alice",
    email: "alice@email.com",
    address: {
        street: "123 Main St",
        city: "New York",
        zipCode: "10001",
        coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    tags: ["user", "admin"],
    metadata: { role: "admin" },
    createdAt: new Date()
};

// 1. DeepReadonly test
type ReadonlyUser = DeepReadonly<User>;
const readonlyUser: ReadonlyUser = userData as ReadonlyUser;

console.log("1. DeepReadonly makes all nested properties readonly:");
console.log(`  Original address city: ${userData.address.city}`);
// readonlyUser.address.city = "Boston"; // Error
// readonlyUser.tags.push("new"); // Error
console.log(`  ✅ Cannot modify nested properties`);

// 2. DeepRequired test
interface PartialUser {
    id?: number;
    name?: string;
    email?: string;
    address?: {
        street?: string;
        city?: string;
        zipCode?: string;
        coordinates?: {
            lat?: number;
            lng?: number;
        };
    };
    tags?: string[];
    metadata?: Record<string, any>;
    createdAt?: Date;
}

type RequiredUser = DeepRequired<PartialUser>;
const requiredUser: RequiredUser = {
    id: 1,
    name: "Bob",
    email: "bob@email.com",
    address: {
        street: "456 Oak Ave",
        city: "Boston",
        zipCode: "02101",
        coordinates: { lat: 42.3601, lng: -71.0589 }
    },
    tags: ["user"],
    metadata: {},
    createdAt: new Date()
};

console.log("\n2. DeepRequired makes all nested properties required:");
console.log(`  Required address.zipCode: ${requiredUser.address.zipCode}`);
console.log(`  Required coordinates.lat: ${requiredUser.address.coordinates.lat}`);

// 3. DeepPartial test
type PartialUser2 = DeepPartial<User>;
const partialUser: PartialUser2 = {
    id: 1,
    name: "Charlie",
    address: {
        city: "Chicago"
        // street is optional
    }
};

console.log("\n3. DeepPartial makes all nested properties optional:");
console.log(`  Partial user:`, partialUser);

// 4. DeepNonNullable test
type NullableUser = {
    id: number | null;
    name: string | null;
    address: {
        street: string | null;
        city: string | null;
        coordinates: {
            lat: number | null;
            lng: number | null;
        } | null;
    } | null;
};

type NonNullableUser2 = DeepNonNullable<NullableUser>;
// All null types removed recursively

console.log("\n4. DeepNonNullable removes null/undefined recursively:");
console.log(`  Original: id: number | null → becomes number`);

// 5. DeepMutable test
interface ReadonlyAddress {
    readonly street: string;
    readonly city: string;
    readonly coordinates: {
        readonly lat: number;
        readonly lng: number;
    };
}

type MutableAddress = DeepMutable<ReadonlyAddress>;
const mutableAddress: MutableAddress = {
    street: "123 Main",
    city: "NYC",
    coordinates: { lat: 40, lng: -74 }
};
mutableAddress.city = "Boston"; // OK
mutableAddress.coordinates.lat = 41; // OK

console.log("\n5. DeepMutable removes readonly recursively:");
console.log(`  Can modify: ${mutableAddress.city}`);

// 6. DeepNullable test
type NullableUser2 = DeepNullable<User>;
const nullableUser: NullableUser2 = {
    id: 1,
    name: null,
    email: "test@email.com",
    address: {
        street: "123 Main",
        city: null,
        zipCode: "10001",
        coordinates: {
            lat: 40.7128,
            lng: null
        }
    },
    tags: ["test"],
    metadata: {},
    createdAt: new Date()
};

console.log("\n6. DeepNullable makes all properties nullable recursively:");
console.log(`  name: ${nullableUser.name}`);
console.log(`  address.city: ${nullableUser.address?.city}`);
console.log(`  coordinates.lng: ${nullableUser.address?.coordinates?.lng}`);
```

## Solution 11: Function Types with Advanced Generics



```typescript

// 1. Compose type - combines two functions
type Compose<F, G> = F extends (x: infer A) => infer B
    ? G extends (y: B) => infer C
        ? (x: A) => C
        : never
    : never;

// 2. Curry type - converts to curried version
type Curry<F> = F extends (...args: infer Args) => infer R
    ? Args extends [infer A, ...infer Rest]
        ? (a: A) => Curry<(...args: Rest) => R>
        : R
    : never;

// 3. Memoize type - adds caching (simplified)
type Memoize<F> = F & {
    cache?: Map<any, any>;
    clearCache(): void;
};

// 4. Debounce type - adds debouncing
type Debounce<F extends (...args: any[]) => any> = (
    ...args: Parameters<F>
) => Promise<ReturnType<F>>;

// 5. Throttle type - adds throttling
type Throttle<F extends (...args: any[]) => any> = (
    ...args: Parameters<F>
) => ReturnType<F> | undefined;

// 6. Retry type - adds retry logic
type Retry<F extends (...args: any[]) => Promise<any>> = (
    ...args: Parameters<F>
) => Promise<ReturnType<F>>;

// Implementation examples
function compose<A, B, C>(
    f: (x: B) => C,
    g: (x: A) => B
): (x: A) => C {
    return (x: A) => f(g(x));
}

function curry<Args extends any[], R>(
    fn: (...args: Args) => R
): Curry<typeof fn> {
    return function curried(...args: any[]) {
        if (args.length >= fn.length) {
            return fn(...args as Args);
        }
        return (...nextArgs: any[]) => curried(...args, ...nextArgs);
    } as any;
}

function memoize<T extends (...args: any[]) => any>(fn: T): T & { clearCache(): void } {
    const cache = new Map<string, any>();
    
    const memoized = (...args: Parameters<T>): ReturnType<T> => {
        const key = JSON.stringify(args);
        if (cache.has(key)) {
            return cache.get(key);
        }
        const result = fn(...args);
        cache.set(key, result);
        return result;
    };
    
    memoized.clearCache = () => cache.clear();
    
    return memoized as T & { clearCache(): void };
}

function debounce<T extends (...args: any[]) => any>(
    fn: T,
    wait: number
): (...args: Parameters<T>) => Promise<ReturnType<T>> {
    let timeout: NodeJS.Timeout;
    
    return (...args: Parameters<T>) => {
        return new Promise((resolve) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                resolve(fn(...args));
            }, wait);
        });
    };
}

function throttle<T extends (...args: any[]) => any>(
    fn: T,
    limit: number
): (...args: Parameters<T>) => ReturnType<T> | undefined {
    let inThrottle = false;
    let lastResult: ReturnType<T>;
    
    return (...args: Parameters<T>) => {
        if (!inThrottle) {
            lastResult = fn(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
            return lastResult;
        }
        return undefined;
    };
}

function retry<T extends (...args: any[]) => Promise<any>>(
    fn: T,
    maxAttempts: number = 3,
    delay: number = 1000
): (...args: Parameters<T>) => Promise<ReturnType<T>> {
    return async (...args: Parameters<T>) => {
        let lastError: Error;
        
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                return await fn(...args);
            } catch (error) {
                lastError = error as Error;
                if (attempt < maxAttempts) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                }
            }
        }
        
        throw lastError!;
    };
}

// Test functions
console.log("=== FUNCTION TYPES WITH ADVANCED GENERICS ===\n");

// Test compose
const add1 = (x: number) => x + 1;
const double = (x: number) => x * 2;
const add1ThenDouble = compose(double, add1);
console.log(`compose(double, add1)(5) = ${add1ThenDouble(5)}`);

// Test curry
const add = (a: number, b: number, c: number) => a + b + c;
const curriedAdd = curry(add);
console.log(`\ncurry(add)(1)(2)(3) = ${curriedAdd(1)(2)(3)}`);
console.log(`curry(add)(1,2)(3) = ${curriedAdd(1, 2)(3)}`);

// Test memoize
const fib = memoize((n: number): number => {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
});

console.log(`\nmemoize(fib)(40) = ${fib(40)} (cached)`);
console.log(`memoize(fib)(40) = ${fib(40)} (cached)`);
fib.clearCache();
console.log(`After cache clear, fib(40) recomputed: ${fib(40)}`);

// Test debounce
const debouncedLog = debounce((msg: string) => {
    console.log(`  Debounced: ${msg}`);
}, 500);

console.log(`\ndebounce: calling 3 times rapidly`);
debouncedLog("Hello");
debouncedLog("World");
debouncedLog("TypeScript"); // Only this will execute after 500ms

// Test throttle
const throttledLog = throttle((msg: string) => {
    console.log(`  Throttled: ${msg}`);
}, 1000);

console.log(`\nthrottle: calling multiple times`);
throttledLog("First"); // Executes
throttledLog("Second"); // Ignored
setTimeout(() => throttledLog("Third"), 1100); // Executes after throttle period

// Test retry
let attempts = 0;
const flakyFunction = async () => {
    attempts++;
    if (attempts < 3) {
        throw new Error(`Attempt ${attempts} failed`);
    }
    return "Success!";
};

const retried = retry(flakyFunction, 3, 500);
console.log(`\nretry: will retry 3 times`);
retried().then(result => {
    console.log(`  Result after retries: ${result}`);
});
```

## Solution 12: Type-safe Event System

```typescript

// 1. Event Map definition
type EventMap = {
    'user:created': { id: number; name: string; email: string };
    'user:updated': { id: number; changes: Partial<{ name: string; email: string }> };
    'user:deleted': { id: number; reason?: string };
    'product:created': { id: number; name: string; price: number };
    'product:updated': { id: number; price: number };
    'product:deleted': { id: number };
    'system:error': { code: number; message: string; stack?: string };
    'system:warning': { code: number; message: string };
};

// 2. Event names type
type EventNames = keyof EventMap;

// 3. Event Listener type
type EventListener<E extends EventNames> = (data: EventMap[E]) => void;

// 4. Wildcard listener type
type WildcardListener = (event: EventNames, data: any) => void;

// 5. Event History entry
interface EventHistoryEntry {
    event: EventNames;
    data: any;
    timestamp: Date;
}

// 6. Type-safe Event Emitter
class EventEmitter<T extends EventMap> {
    private listeners: Map<keyof T, Set<EventListener<any>>> = new Map();
    private wildcardListeners: Set<WildcardListener> = new Set();
    private history: EventHistoryEntry[] = [];
    private maxHistorySize: number = 100;

    // Subscribe to specific event
    on<E extends keyof T>(event: E, listener: EventListener<E>): () => void {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }
        this.listeners.get(event)!.add(listener);

        // Return unsubscribe function
        return () => this.off(event, listener);
    }

    // Subscribe once
    once<E extends keyof T>(event: E, listener: EventListener<E>): () => void {
        const onceWrapper = ((data: T[E]) => {
            this.off(event, onceWrapper as EventListener<E>);
            listener(data);
        }) as EventListener<E>;

        return this.on(event, onceWrapper);
    }

    // Subscribe to all events
    onAny(listener: WildcardListener): () => void {
        this.wildcardListeners.add(listener);
        return () => this.wildcardListeners.delete(listener);
    }

    // Unsubscribe
    off<E extends keyof T>(event: E, listener: EventListener<E>): void {
        this.listeners.get(event)?.delete(listener);
    }

    // Emit event
    emit<E extends keyof T>(event: E, data: T[E]): void {
        // Add to history
        this.addToHistory(event, data);

        // Call specific listeners
        this.listeners.get(event)?.forEach(listener => {
            try {
                listener(data);
            } catch (error) {
                console.error(`Error in listener for ${String(event)}:`, error);
            }
        });

        // Call wildcard listeners
        this.wildcardListeners.forEach(listener => {
            try {
                listener(event, data);
            } catch (error) {
                console.error(`Error in wildcard listener:`, error);
            }
        });
    }

    // Async emit (waits for all listeners to complete)
    async emitAsync<E extends keyof T>(event: E, data: T[E]): Promise<void> {
        // Add to history
        this.addToHistory(event, data);

        const promises: Promise<void>[] = [];

        // Call specific listeners
        this.listeners.get(event)?.forEach(listener => {
            try {
                const result = listener(data);
                if (result instanceof Promise) {
                    promises.push(result);
                }
            } catch (error) {
                console.error(`Error in listener for ${String(event)}:`, error);
            }
        });

        // Call wildcard listeners
        this.wildcardListeners.forEach(listener => {
            try {
                const result = listener(event, data);
                if (result instanceof Promise) {
                    promises.push(result);
                }
            } catch (error) {
                console.error(`Error in wildcard listener:`, error);
            }
        });

        await Promise.all(promises);
    }

    private addToHistory(event: EventNames, data: any): void {
        this.history.push({ event, data, timestamp: new Date() });
        if (this.history.length > this.maxHistorySize) {
            this.history.shift();
        }
    }

    // Get event history
    getHistory(): EventHistoryEntry[] {
        return [...this.history];
    }

    // Get history for specific event
    getHistoryForEvent<E extends EventNames>(event: E): Array<{ data: T[E]; timestamp: Date }> {
        return this.history
            .filter(h => h.event === event)
            .map(h => ({ data: h.data as T[E], timestamp: h.timestamp }));
    }

    // Clear all listeners
    clearListeners(): void {
        this.listeners.clear();
        this.wildcardListeners.clear();
    }

    // Get listener count for event
    listenerCount<E extends EventNames>(event: E): number {
        return this.listeners.get(event)?.size || 0;
    }
}

// Test the event system
console.log("=== TYPE-SAFE EVENT SYSTEM ===\n");

const emitter = new EventEmitter<EventMap>();

// Subscribe to specific events
emitter.on('user:created', (user) => {
    console.log(`  [Handler] User created: ${user.name} (${user.email})`);
});

emitter.on('user:updated', (data) => {
    console.log(`  [Handler] User ${data.id} updated with:`, data.changes);
});

emitter.on('system:error', (error) => {
    console.log(`  [Handler] Error ${error.code}: ${error.message}`);
});

// Subscribe with once
const onceUnsubscribe = emitter.once('product:created', (product) => {
    console.log(`  [Once] Product created: ${product.name} (will only fire once)`);
});

// Subscribe to all events
emitter.onAny((event, data) => {
    console.log(`  [Wildcard] Event '${event}' occurred:`, data);
});

// Emit events
console.log("Emitting events:\n");

emitter.emit('user:created', {
    id: 1,
    name: "Alice",
    email: "alice@email.com"
});

emitter.emit('user:updated', {
    id: 1,
    changes: { name: "Alice Smith" }
});

emitter.emit('product:created', {
    id: 101,
    name: "Laptop",
    price: 999.99
});

emitter.emit('product:created', {
    id: 102,
    name: "Mouse",
    price: 29.99
}); // This won't trigger the once listener

emitter.emit('system:error', {
    code: 500,
    message: "Internal server error",
    stack: new Error().stack
});

// Show history
console.log("\n=== EVENT HISTORY ===");
emitter.getHistory().forEach((entry, index) => {
    console.log(`  ${index + 1}. ${String(entry.event)} at ${entry.timestamp.toLocaleTimeString()}`);
});

// Show listener counts
console.log("\n=== LISTENER COUNTS ===");
console.log(`  user:created: ${emitter.listenerCount('user:created')}`);
console.log(`  user:updated: ${emitter.listenerCount('user:updated')}`);
console.log(`  product:created: ${emitter.listenerCount('product:created')}`);
```

## Solution 13: Type-safe API Client


```typescript

// 1. API Endpoint definitions
interface EndpointMap {
    '/users': {
        GET: { response: User[]; query?: { page?: number; limit?: number } };
        POST: { body: CreateUserRequest; response: User };
    };
    '/users/:id': {
        GET: { params: { id: string }; response: User };
        PUT: { params: { id: string }; body: UpdateUserRequest; response: User };
        DELETE: { params: { id: string }; response: { success: boolean } };
    };
    '/products': {
        GET: { response: Product[]; query?: { category?: string } };
        POST: { body: CreateProductRequest; response: Product };
    };
    '/products/:id': {
        GET: { params: { id: string }; response: Product };
        PUT: { params: { id: string }; body: UpdateProductRequest; response: Product };
        DELETE: { params: { id: string }; response: { success: boolean } };
    };
}

// Types
interface User {
    id: number;
    name: string;
    email: string;
    age?: number;
}

interface CreateUserRequest {
    name: string;
    email: string;
    age?: number;
}

interface UpdateUserRequest {
    name?: string;
    email?: string;
    age?: number;
}

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

interface CreateProductRequest {
    name: string;
    price: number;
    category: string;
}

interface UpdateProductRequest {
    name?: string;
    price?: number;
    category?: string;
}

// 2. Path parameter extraction type
type ExtractParams<T extends string> = 
    T extends `${infer Start}:${infer Param}/${infer Rest}`
        ? ExtractParams<Start> & Record<Param, string> & ExtractParams<Rest>
        : T extends `${infer Start}:${infer Param}`
            ? ExtractParams<Start> & Record<Param, string>
            : {};

// 3. API Client class
class ApiClient<T extends Record<string, any>> {
    private baseURL: string;
    private defaultHeaders: Record<string, string>;

    constructor(baseURL: string, defaultHeaders: Record<string, string> = {}) {
        this.baseURL = baseURL;
        this.defaultHeaders = {
            'Content-Type': 'application/json',
            ...defaultHeaders
        };
    }

    // GET request
    async get<
        Path extends keyof T & string,
        Config extends T[Path]['GET']
    >(
        path: Path,
        options?: {
            params?: Config extends { params: infer P } ? P : never;
            query?: Config extends { query: infer Q } ? Q : never;
            headers?: Record<string, string>;
        }
    ): Promise<Config extends { response: infer R } ? R : never> {
        const url = this.buildUrl(path, options?.params, options?.query);
        const response = await fetch(url, {
            method: 'GET',
            headers: { ...this.defaultHeaders, ...options?.headers }
        });
        return response.json();
    }

    // POST request
    async post<
        Path extends keyof T & string,
        Config extends T[Path]['POST']
    >(
        path: Path,
        options?: {
            params?: Config extends { params: infer P } ? P : never;
            body: Config extends { body: infer B } ? B : never;
            headers?: Record<string, string>;
        }
    ): Promise<Config extends { response: infer R } ? R : never> {
        const url = this.buildUrl(path, options?.params);
        const response = await fetch(url, {
            method: 'POST',
            headers: { ...this.defaultHeaders, ...options?.headers },
            body: JSON.stringify(options?.body)
        });
        return response.json();
    }

    // PUT request
    async put<
        Path extends keyof T & string,
        Config extends T[Path]['PUT']
    >(
        path: Path,
        options?: {
            params?: Config extends { params: infer P } ? P : never;
            body: Config extends { body: infer B } ? B : never;
            headers?: Record<string, string>;
        }
    ): Promise<Config extends { response: infer R } ? R : never> {
        const url = this.buildUrl(path, options?.params);
        const response = await fetch(url, {
            method: 'PUT',
            headers: { ...this.defaultHeaders, ...options?.headers },
            body: JSON.stringify(options?.body)
        });
        return response.json();
    }

    // DELETE request
    async delete<
        Path extends keyof T & string,
        Config extends T[Path]['DELETE']
    >(
        path: Path,
        options?: {
            params?: Config extends { params: infer P } ? P : never;
            headers?: Record<string, string>;
        }
    ): Promise<Config extends { response: infer R } ? R : never> {
        const url = this.buildUrl(path, options?.params);
        const response = await fetch(url, {
            method: 'DELETE',
            headers: { ...this.defaultHeaders, ...options?.headers }
        });
        return response.json();
    }

    private buildUrl(
        path: string,
        params?: Record<string, string>,
        query?: Record<string, any>
    ): string {
        let urlPath = path;
        
        // Replace path parameters
        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                urlPath = urlPath.replace(`:${key}`, value);
            });
        }

        const url = new URL(urlPath, this.baseURL);

        // Add query parameters
        if (query) {
            Object.entries(query).forEach(([key, value]) => {
                if (value !== undefined) {
                    url.searchParams.append(key, String(value));
                }
            });
        }

        return url.toString();
    }
}

// Test the API client
console.log("=== TYPE-SAFE API CLIENT ===\n");

const api = new ApiClient<EndpointMap>('https://api.example.com');

async function testApiClient() {
    // GET /users
    console.log("1. GET /users?page=1&limit=10");
    const users = await api.get('/users', {
        query: { page: 1, limit: 10 }
    });
    console.log(`  Response type: ${typeof users} (array)`);

    // GET /users/:id
    console.log("\n2. GET /users/123");
    const user = await api.get('/users/:id', {
        params: { id: "123" }
    });
    console.log(`  Response type: User`);

    // POST /users
    console.log("\n3. POST /users");
    const newUser = await api.post('/users', {
        body: {
            name: "Alice",
            email: "alice@email.com",
            age: 25
        }
    });
    console.log(`  Response type: User`);

    // PUT /users/:id
    console.log("\n4. PUT /users/123");
    const updatedUser = await api.put('/users/:id', {
        params: { id: "123" },
        body: {
            name: "Alice Smith",
            age: 26
        }
    });
    console.log(`  Response type: User`);

    // DELETE /users/:id
    console.log("\n5. DELETE /users/123");
    const result = await api.delete('/users/:id', {
        params: { id: "123" }
    });
    console.log(`  Response type: { success: boolean }`);

    // GET /products
    console.log("\n6. GET /products?category=electronics");
    const products = await api.get('/products', {
        query: { category: "electronics" }
    });
    console.log(`  Response type: Product[]`);
}

testApiClient().catch(console.error);
```


## Solution 14: Type-safe State Machine

```typescript

// 1. State Machine types
type StateMachineConfig<S extends string, C> = {
    initial: S;
    states: {
        [K in S]: {
            on?: {
                [E: string]: S;
            };
            effect?: (context: C) => void;
        };
    };
    context?: C;
};

type Transition<S extends string, E extends string> = {
    from: S;
    event: E;
    to: S;
};

// 2. State Machine class
class StateMachine<S extends string, E extends string, C = any> {
    private currentState: S;
    private context: C;
    private history: Array<{ from: S; to: S; event: E; timestamp: Date }> = [];
    private listeners: Map<S, Array<(context: C) => void>> = new Map();

    constructor(private config: StateMachineConfig<S, C>) {
        this.currentState = config.initial;
        this.context = config.context || {} as C;
        this.runEffect();
    }

    // Send event to state machine
    send(event: E, payload?: Partial<C>): boolean {
        const currentStateConfig = this.config.states[this.currentState];
        const nextState = currentStateConfig.on?.[event] as S | undefined;

        if (!nextState) {
            console.log(`  [StateMachine] Event '${event}' not allowed in state '${this.currentState}'`);
            return false;
        }

        // Update context if payload provided
        if (payload) {
            this.context = { ...this.context, ...payload };
        }

        // Record transition
        this.history.push({
            from: this.currentState,
            to: nextState,
            event,
            timestamp: new Date()
        });

        console.log(`  [StateMachine] ${this.currentState} --(${event})--> ${nextState}`);

        // Transition to next state
        this.currentState = nextState;
        this.runEffect();
        this.notifyListeners();

        return true;
    }

    // Get current state
    get state(): S {
        return this.currentState;
    }

    // Get context
    get ctx(): C {
        return this.context;
    }

    // Update context
    updateContext(updates: Partial<C>): void {
        this.context = { ...this.context, ...updates };
    }

    // Listen to state changes
    onState(state: S, listener: (context: C) => void): () => void {
        if (!this.listeners.has(state)) {
            this.listeners.set(state, []);
        }
        this.listeners.get(state)!.push(listener);

        return () => {
            const listeners = this.listeners.get(state);
            if (listeners) {
                const index = listeners.indexOf(listener);
                if (index > -1) listeners.splice(index, 1);
            }
        };
    }

    // Get transition history
    getHistory(): Array<{ from: S; to: S; event: E; timestamp: Date }> {
        return [...this.history];
    }

    // Can event be processed in current state?
    can(event: E): boolean {
        const currentStateConfig = this.config.states[this.currentState];
        return !!currentStateConfig.on?.[event];
    }

    private runEffect(): void {
        const currentStateConfig = this.config.states[this.currentState];
        if (currentStateConfig.effect) {
            currentStateConfig.effect(this.context);
        }
    }

    private notifyListeners(): void {
        const listeners = this.listeners.get(this.currentState);
        if (listeners) {
            listeners.forEach(listener => listener(this.context));
        }
    }
}

// 3. Type-safe state machine factory
function createMachine<S extends string, E extends string, C = any>(
    config: StateMachineConfig<S, C>
): StateMachine<S, E, C> {
    return new StateMachine(config);
}

// Test the state machine
console.log("=== TYPE-SAFE STATE MACHINE ===\n");

// Define states and events
type OrderState = 'idle' | 'loading' | 'success' | 'error';
type OrderEvent = 'FETCH' | 'SUCCESS' | 'ERROR' | 'RESET' | 'RETRY';

// Define context type
interface OrderContext {
    orderId?: string;
    data?: any;
    error?: string;
    retryCount?: number;
}

// Create state machine
const orderMachine = createMachine<OrderState, OrderEvent, OrderContext>({
    initial: 'idle',
    states: {
        idle: {
            on: {
                FETCH: 'loading'
            },
            effect: (ctx) => {
                console.log('  [Effect] Clearing previous data');
                delete ctx.data;
                delete ctx.error;
            }
        },
        loading: {
            on: {
                SUCCESS: 'success',
                ERROR: 'error'
            },
            effect: (ctx) => {
                console.log(`  [Effect] Fetching order ${ctx.orderId}...`);
            }
        },
        success: {
            on: {
                RESET: 'idle'
            },
            effect: (ctx) => {
                console.log(`  [Effect] Order data:`, ctx.data);
            }
        },
        error: {
            on: {
                RETRY: 'loading',
                RESET: 'idle'
            },
            effect: (ctx) => {
                console.log(`  [Effect] Error: ${ctx.error}`);
            }
        }
    },
    context: {
        retryCount: 0
    }
});

// Listen to state changes
orderMachine.onState('success', (ctx) => {
    console.log(`  [Listener] Order succeeded with data!`);
});

orderMachine.onState('error', (ctx) => {
    console.log(`  [Listener] Order failed: ${ctx.error}`);
});

// Test transitions
console.log("Current state:", orderMachine.state);

console.log("\n1. Can FETCH?", orderMachine.can('FETCH'));
orderMachine.send('FETCH', { orderId: '12345' });
console.log("State after FETCH:", orderMachine.state);

console.log("\n2. Simulate success");
orderMachine.send('SUCCESS', { data: { id: '12345', items: ['item1'] } });
console.log("State after SUCCESS:", orderMachine.state);

console.log("\n3. Reset");
orderMachine.send('RESET');
console.log("State after RESET:", orderMachine.state);

console.log("\n4. Simulate error");
orderMachine.send('FETCH', { orderId: '67890' });
orderMachine.send('ERROR', { error: 'Network timeout' });
console.log("State after ERROR:", orderMachine.state);

console.log("\n5. Retry");
orderMachine.send('RETRY');
console.log("State after RETRY:", orderMachine.state);

console.log("\n6. Success after retry");
orderMachine.send('SUCCESS', { data: { id: '67890', items: ['item2'] } });
console.log("Final state:", orderMachine.state);

console.log("\n=== TRANSITION HISTORY ===");
orderMachine.getHistory().forEach((entry, index) => {
    console.log(`  ${index + 1}. ${entry.from} --(${entry.event})--> ${entry.to} at ${entry.timestamp.toLocaleTimeString()}`);
});

// Invalid transition
console.log("\n=== INVALID TRANSITION ===");
orderMachine.send('FETCH'); // Can't FETCH from success state

```

## Solution 15: Complete Type-safe Library

```typescript

// ==============================================
// COMPLETE TYPE-SAFE LIBRARY
// ==============================================

// ==============================================
// 1. Result<T, E> type
// ==============================================

type Result<T, E = Error> = 
    | { ok: true; value: T }
    | { ok: false; error: E };

function success<T>(value: T): Result<T, never> {
    return { ok: true, value };
}

function failure<E = Error>(error: E): Result<never, E> {
    return { ok: false, error };
}

// ==============================================
// 2. Option<T> type
// ==============================================

type Option<T> = 
    | { some: true; value: T }
    | { some: false };

function some<T>(value: T): Option<T> {
    return { some: true, value };
}

const none: Option<never> = { some: false };

function isSome<T>(option: Option<T>): option is { some: true; value: T } {
    return option.some;
}

function isNone<T>(option: Option<T>): option is { some: false } {
    return !option.some;
}

// ==============================================
// 3. Either<L, R> type
// ==============================================

type Either<L, R> = 
    | { kind: 'left'; value: L }
    | { kind: 'right'; value: R };

function left<L, R = never>(value: L): Either<L, R> {
    return { kind: 'left', value };
}

function right<L = never, R = never>(value: R): Either<L, R> {
    return { kind: 'right', value };
}

function isLeft<L, R>(either: Either<L, R>): either is { kind: 'left'; value: L } {
    return either.kind === 'left';
}

function isRight<L, R>(either: Either<L, R>): either is { kind: 'right'; value: R } {
    return either.kind === 'right';
}

// ==============================================
// 4. Validation<T> type
// ==============================================

interface Validation<T> {
    isValid: boolean;
    value?: T;
    errors: string[];
}

function validate<T>(value: T, rules: Array<(value: T) => boolean | string>): Validation<T> {
    const errors: string[] = [];
    
    for (const rule of rules) {
        const result = rule(value);
        if (typeof result === 'string') {
            errors.push(result);
        } else if (!result) {
            errors.push('Validation failed');
        }
    }
    
    return {
        isValid: errors.length === 0,
        value: errors.length === 0 ? value : undefined,
        errors
    };
}

function combineValidations<T>(validations: Validation<T>[]): Validation<T[]> {
    const allErrors = validations.flatMap(v => v.errors);
    const allValues = validations.map(v => v.value).filter(v => v !== undefined) as T[];
    
    return {
        isValid: allErrors.length === 0,
        value: allErrors.length === 0 ? allValues : undefined,
        errors: allErrors
    };
}

// ==============================================
// 5. Async<T> type
// ==============================================

type Async<T> = Promise<Result<T>>;

async function asyncSuccess<T>(value: T): Async<T> {
    return success(value);
}

async function asyncFailure<E>(error: E): Async<never> {
    return failure(error);
}

async function asyncMap<T, U>(asyncValue: Async<T>, fn: (value: T) => U): Async<U> {
    const result = await asyncValue;
    if (result.ok) {
        return success(fn(result.value));
    }
    return result;
}

async function asyncFlatMap<T, U>(asyncValue: Async<T>, fn: (value: T) => Async<U>): Async<U> {
    const result = await asyncValue;
    if (result.ok) {
        return fn(result.value);
    }
    return result;
}

// ==============================================
// 6. StateMachine with generics
// ==============================================

interface StateMachineConfig<S extends string, C, E extends string> {
    initial: S;
    states: {
        [K in S]: {
            on?: {
                [K in E]?: S;
            };
            effect?: (context: C) => void;
        };
    };
    context: C;
}

class StateMachine2<S extends string, C, E extends string> {
    private currentState: S;
    private context: C;
    private history: Array<{ from: S; to: S; event: E; timestamp: Date }> = [];
    private listeners: Map<S, Array<(context: C) => void>> = new Map();

    constructor(private config: StateMachineConfig<S, C, E>) {
        this.currentState = config.initial;
        this.context = config.context;
        this.runEffect();
    }

    send(event: E, payload?: Partial<C>): Result<S, string> {
        const currentStateConfig = this.config.states[this.currentState];
        const nextState = currentStateConfig.on?.[event] as S | undefined;

        if (!nextState) {
            return failure(`Event '${event}' not allowed in state '${this.currentState}'`);
        }

        if (payload) {
            this.context = { ...this.context, ...payload };
        }

        this.history.push({
            from: this.currentState,
            to: nextState,
            event,
            timestamp: new Date()
        });

        this.currentState = nextState;
        this.runEffect();
        this.notifyListeners();

        return success(this.currentState);
    }

    get state(): S {
        return this.currentState;
    }

    get ctx(): C {
        return this.context;
    }

    can(event: E): boolean {
        return !!this.config.states[this.currentState].on?.[event];
    }

    onState(state: S, listener: (context: C) => void): () => void {
        if (!this.listeners.has(state)) {
            this.listeners.set(state, []);
        }
        this.listeners.get(state)!.push(listener);

        return () => {
            const listeners = this.listeners.get(state);
            if (listeners) {
                const index = listeners.indexOf(listener);
                if (index > -1) listeners.splice(index, 1);
            }
        };
    }

    private runEffect(): void {
        this.config.states[this.currentState].effect?.(this.context);
    }

    private notifyListeners(): void {
        this.listeners.get(this.currentState)?.forEach(l => l(this.context));
    }
}

// ==============================================
// TEST THE LIBRARY
// ==============================================

console.log("=== COMPLETE TYPE-SAFE LIBRARY ===\n");

// Test Result
console.log("1. Result<T, E>:");
const successResult = success(42);
const failureResult = failure("Something went wrong");

if (successResult.ok) {
    console.log(`  Success: ${successResult.value}`);
}
if (!failureResult.ok) {
    console.log(`  Failure: ${failureResult.error}`);
}

// Test Option
console.log("\n2. Option<T>:");
const someValue = some("hello");
const noneValue = none;

if (isSome(someValue)) {
    console.log(`  Some: ${someValue.value}`);
}
if (isNone(noneValue)) {
    console.log(`  None: no value`);
}

// Test Either
console.log("\n3. Either<L,R>:");
const rightValue = right<string, number>(42);
const leftValue = left<string, number>("error");

if (isRight(rightValue)) {
    console.log(`  Right: ${rightValue.value}`);
}
if (isLeft(leftValue)) {
    console.log(`  Left: ${leftValue.value}`);
}

// Test Validation
console.log("\n4. Validation<T>:");
const ageValidation = validate(25, [
    (n) => n >= 0 || "Must be non-negative",
    (n) => n <= 150 || "Must be ≤ 150",
    (n) => Number.isInteger(n) || "Must be integer"
]);

if (ageValidation.isValid) {
    console.log(`  Valid age: ${ageValidation.value}`);
} else {
    console.log(`  Invalid age: ${ageValidation.errors.join(", ")}`);
}

// Test Async
console.log("\n5. Async<T>:");
async function testAsync() {
    const asyncResult = await asyncSuccess(100);
    if (asyncResult.ok) {
        const doubled = await asyncMap(asyncSuccess(100), (n) => n * 2);
        if (doubled.ok) {
            console.log(`  Async result: ${doubled.value}`);
        }
    }
}
testAsync();

// Test StateMachine
console.log("\n6. StateMachine2:");
type State = 'idle' | 'loading' | 'complete';
type Event = 'START' | 'FINISH' | 'RESET';

const machine = new StateMachine2<State, { data?: string }, Event>({
    initial: 'idle',
    states: {
        idle: {
            on: { START: 'loading' },
            effect: (ctx) => { delete ctx.data; }
        },
        loading: {
            on: { FINISH: 'complete' },
            effect: (ctx) => { console.log('  Loading...'); }
        },
        complete: {
            on: { RESET: 'idle' },
            effect: (ctx) => { console.log(`  Complete: ${ctx.data}`); }
        }
    },
    context: {}
});

machine.onState('complete', (ctx) => {
    console.log(`  [Listener] State changed to complete with data: ${ctx.data}`);
});

console.log(`  Initial state: ${machine.state}`);
machine.send('START', { data: 'test' });
machine.send('FINISH');
machine.send('RESET');
```


