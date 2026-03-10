/**
 * Module 07: Advanced Types
 * Example 4: Built-in Utility Types
 */

// ==============================================
// 1. PARTIAL<T>, REQUIRED<T>, READONLY<T>
// ==============================================

console.log("=".repeat(60));
console.log("PARTIAL, REQUIRED, READONLY");
console.log("=".repeat(60));

interface User {
    id: number;
    name: string;
    email: string;
    age?: number;
    readonly createdAt: Date;
}

// Partial - makes all properties optional
type PartialUser = Partial<User>;

// Required - makes all properties required
type RequiredUser = Required<User>;

// Readonly - makes all properties readonly
type ReadonlyUser = Readonly<User>;

console.log("Partial<User> - all properties optional");
console.log("Required<User> - all properties required");
console.log("Readonly<User> - all properties readonly");

function updateUser(id: number, updates: Partial<User>) {
    console.log(`Updating user ${id} with:`, updates);
}

updateUser(1, { name: "Alice" });
updateUser(1, { age: 26, email: "alice@email.com" });

// ==============================================
// 2. PICK<T, K> AND OMIT<T, K>
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PICK AND OMIT");
console.log("=".repeat(60));

// Pick - selects specific properties
type UserPreview = Pick<User, "id" | "name" | "email">;

// Omit - excludes specific properties
type UserWithoutSensitive = Omit<User, "id" | "email" | "createdAt">;

const preview: UserPreview = {
    id: 1,
    name: "Alice",
    email: "alice@email.com"
};

const publicUser: UserWithoutSensitive = {
    name: "Alice",
    age: 25
};

console.log("Pick<User, 'id'|'name'|'email'> = only those properties");
console.log("Omit<User, 'id'|'email'|'createdAt'> = all except those");

// ==============================================
// 3. RECORD<K, T>
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("RECORD");
console.log("=".repeat(60));

// Record - creates a type with specified keys and value type
type UserRoles = Record<string, string[]>;

const roles: UserRoles = {
    admin: ["create", "read", "update", "delete"],
    user: ["read"],
    guest: []
};

console.log("Record<string, string[]> = dictionary type");

type PageInfo = Record<"home" | "about" | "contact", { title: string; url: string }>;

const pages: PageInfo = {
    home: { title: "Home Page", url: "/" },
    about: { title: "About Us", url: "/about" },
    contact: { title: "Contact", url: "/contact" }
};

console.log("Record with union keys creates object with those keys");

// ==============================================
// 4. EXCLUDE<T, U> AND EXTRACT<T, U>
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("EXCLUDE AND EXTRACT");
console.log("=".repeat(60));

type Status = "success" | "error" | "loading" | "idle";

// Exclude - removes types from union
type NonErrorStatus = Exclude<Status, "error">; // "success" | "loading" | "idle"

// Extract - extracts types from union
type ActiveStatus = Extract<Status, "success" | "loading">; // "success" | "loading"

console.log("Exclude<Status, 'error'> = success | loading | idle");
console.log("Extract<Status, 'success' | 'loading'> = success | loading");

// ==============================================
// 5. NONNULLABLE<T>
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("NONNULLABLE");
console.log("=".repeat(60));

type NullableString = string | null | undefined;
type NonNullString = NonNullable<NullableString>; // string

type NullableNumber = number | null | undefined;
type NonNullNumber = NonNullable<NullableNumber>; // number

console.log("NonNullable<string | null | undefined> = string");
console.log("NonNullable<number | null | undefined> = number");

// ==============================================
// 6. PARAMETERS<T> AND RETURN TYPE<T>
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PARAMETERS AND RETURNTYPE");
console.log("=".repeat(60));

function greet(name: string, age?: number): string {
    return `Hello, ${name}!`;
}

function add(a: number, b: number): number {
    return a + b;
}

type GreetParams = Parameters<typeof greet>; // [string, (number | undefined)?]
type AddParams = Parameters<typeof add>; // [number, number]

type GreetReturn = ReturnType<typeof greet>; // string
type AddReturn = ReturnType<typeof add>; // number

console.log("Parameters<typeof greet> = [string, (number | undefined)?]");
console.log("ReturnType<typeof add> = number");

// ==============================================
// 7. CONSTRUCTOR PARAMETERS<T> AND INSTANCE TYPE<T>
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONSTRUCTORPARAMETERS AND INSTANCETYPE");
console.log("=".repeat(60));

class Person {
    constructor(public name: string, public age: number) {}
}

class Product {
    constructor(public id: number, public name: string, public price: number) {}
}

type PersonParams = ConstructorParameters<typeof Person>; // [string, number]
type ProductParams = ConstructorParameters<typeof Product>; // [number, string, number]

type PersonInstance = InstanceType<typeof Person>; // Person
type ProductInstance = InstanceType<typeof Product>; // Product

console.log("ConstructorParameters<typeof Person> = [string, number]");
console.log("InstanceType<typeof Person> = Person");

// ==============================================
// 8. THIS PARAMETER TYPE<T> AND OMIT THIS PARAMETER<T>
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("THIS PARAMETERTYPE AND OMIT THIS PARAMETER");
console.log("=".repeat(60));

function toHex(this: number) {
    return this.toString(16);
}

type HexFunction = typeof toHex;
type ThisType = ThisParameterType<HexFunction>; // number
type WithoutThis = OmitThisParameter<HexFunction>; // () => string

console.log("ThisParameterType<typeof toHex> = number");
console.log("OmitThisParameter<typeof toHex> = () => string");

// ==============================================
// 9. UPPERCASE<T>, LOWERCASE<T>, CAPITALIZE<T>, UNCAPITALIZE<T>
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("STRING MANIPULATION UTILITIES");
console.log("=".repeat(60));

type Greeting = "Hello, World!";
type Shouty = Uppercase<Greeting>; // "HELLO, WORLD!"
type Whisper = Lowercase<Greeting>; // "hello, world!"
type Capitalized = Capitalize<Greeting>; // "Hello, World!"
type Uncapitalized = Uncapitalize<Greeting>; // "hello, World!"

console.log("Uppercase<'Hello, World!'> = HELLO, WORLD!");
console.log("Capitalize<'Hello, World!'> = Hello, World!");

// ==============================================
// 10. AWAITED<T>
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("AWAITED");
console.log("=".repeat(60));

type PromiseResult = Awaited<Promise<string>>; // string
type NestedPromise = Awaited<Promise<Promise<number>>>; // number
type PromiseArray = Awaited<Promise<string[]>>; // string[]

console.log("Awaited<Promise<string>> = string");
console.log("Awaited<Promise<Promise<number>>> = number");
console.log("Awaited<Promise<string[]>> = string[]");

// ==============================================
// 11. PRACTICAL EXAMPLES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL EXAMPLES");
console.log("=".repeat(60));

// API Response wrapper
type ApiResponse<T> = {
    data: T;
    status: number;
    message: string;
};

type ApiResponses<T> = {
    [P in keyof T]: ApiResponse<T[P]>;
};

interface Data {
    users: { id: number; name: string }[];
    products: { id: number; price: number }[];
}

type DataResponses = ApiResponses<Data>;

console.log("ApiResponses wraps each property with ApiResponse");

// Form state
interface FormField<T> {
    value: T;
    error?: string;
    touched: boolean;
    dirty: boolean;
}

type FormState<T> = {
    [P in keyof T]: FormField<T[P]>;
};

interface Login {
    username: string;
    password: string;
    remember: boolean;
}

type LoginForm = FormState<Login>;

console.log("FormState creates form field state for each property");

// Function with partial options
interface Options {
    host: string;
    port: number;
    timeout: number;
    retries: number;
    debug: boolean;
}

function createConnection(options: Partial<Options>) {
    const defaults: Options = {
        host: "localhost",
        port: 3000,
        timeout: 5000,
        retries: 3,
        debug: false
    };
    return { ...defaults, ...options };
}

const conn = createConnection({ port: 8080, debug: true });
console.log("Partial allows creating connections with only some options");

// Event system
type EventMap = {
    click: { x: number; y: number };
    keydown: { key: string; ctrlKey: boolean };
    submit: { formData: FormData };
};

type EventPayloads = {
    [K in keyof EventMap]: EventMap[K];
};

console.log("EventPayloads preserves event types");

// Redux-like action types
interface Action<T extends string> {
    type: T;
}

interface PayloadAction<T extends string, P> extends Action<T> {
    payload: P;
}

type UserActions = 
    | PayloadAction<"SET_USER", { id: number; name: string }>
    | PayloadAction<"UPDATE_USER", Partial<{ name: string; email: string }>>
    | Action<"CLEAR_USER">;

console.log("Action types using utility types");

export {};