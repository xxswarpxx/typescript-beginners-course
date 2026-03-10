/**
 * Module 02: Interfaces and Types
 * Example 2: Type Aliases
 */

// ==============================================
// 1. BASIC TYPE ALIASES
// ==============================================

type Age = number;
type Name = string;
type IsActive = boolean;

console.log("=".repeat(60));
console.log("BASIC TYPE ALIASES");
console.log("=".repeat(60));

let userAge: Age = 25;
let userName: Name = "Alice";
let userActive: IsActive = true;

console.log(`userAge (Age): ${userAge} (${typeof userAge})`);
console.log(`userName (Name): ${userName} (${typeof userName})`);
console.log(`userActive (IsActive): ${userActive} (${typeof userActive})`);

// ==============================================
// 2. OBJECT TYPE ALIASES
// ==============================================

type Person = {
    name: string;
    age: number;
    email?: string;
    readonly id: number;
};

console.log("\n" + "=".repeat(60));
console.log("OBJECT TYPE ALIASES");
console.log("=".repeat(60));

const person1: Person = {
    name: "Alice",
    age: 25,
    email: "alice@email.com",
    id: 1
};

const person2: Person = {
    name: "Bob",
    age: 30,
    id: 2
    // email is optional
};

console.log("Person 1:", person1);
console.log("Person 2:", person2);

// person1.id = 100; // Error: Cannot assign to 'id' because it is a read-only property

// ==============================================
// 3. UNION TYPES
// ==============================================

type ID = number | string;
type Status = "active" | "inactive" | "pending";
type OperationResult = "success" | "error" | "warning";

console.log("\n" + "=".repeat(60));
console.log("UNION TYPES");
console.log("=".repeat(60));

let userId: ID;
userId = 123;
console.log(`userId as number: ${userId}`);
userId = "abc123";
console.log(`userId as string: ${userId}`);

let userStatus: Status = "active";
console.log(`userStatus: ${userStatus}`);
userStatus = "pending";
console.log(`userStatus changed: ${userStatus}`);

// Usamos OperationResult en una función
function getOperationMessage(result: OperationResult): string {
    switch (result) {
        case "success": return "Operation completed successfully";
        case "error": return "Operation failed";
        case "warning": return "Operation completed with warnings";
        default: return "Unknown result";
    }
}

console.log("\nOperation results:");
console.log(`  success: ${getOperationMessage("success")}`);
console.log(`  error: ${getOperationMessage("error")}`);
console.log(`  warning: ${getOperationMessage("warning")}`);

// Function with union types
function getStatusMessage(status: Status): string {
    switch (status) {
        case "active": return "User is active";
        case "inactive": return "User is inactive";
        case "pending": return "User is pending approval";
        default: return "Unknown status";
    }
}

console.log("\nStatus messages:");
console.log(`  active: ${getStatusMessage("active")}`);
console.log(`  pending: ${getStatusMessage("pending")}`);

// ==============================================
// 4. INTERSECTION TYPES
// ==============================================

type Address = {
    street: string;
    city: string;
    zipCode: string;
};

type Contact = {
    email: string;
    phone: string;
};

type Customer = Person & Address & Contact;

console.log("\n" + "=".repeat(60));
console.log("INTERSECTION TYPES");
console.log("=".repeat(60));

const customer: Customer = {
    // From Person
    name: "Alice Johnson",
    age: 28,
    id: 1001,
    // From Address
    street: "123 Main St",
    city: "New York",
    zipCode: "10001",
    // From Contact
    email: "alice@email.com",
    phone: "555-1234"
};

console.log("Customer:", customer);
console.log(`  Name: ${customer.name}`);
console.log(`  Address: ${customer.street}, ${customer.city}`);
console.log(`  Contact: ${customer.email}, ${customer.phone}`);

// ==============================================
// 5. TUPLE TYPES
// ==============================================

type Point = [number, number];
type RGB = [number, number, number];
type PersonTuple = [string, number, boolean];

console.log("\n" + "=".repeat(60));
console.log("TUPLE TYPES");
console.log("=".repeat(60));

const point2d: Point = [10, 20];
const color: RGB = [255, 128, 0];
const personTuple: PersonTuple = ["Alice", 25, true];

console.log("Point 2D:", point2d);
console.log("RGB Color:", color);
console.log("Person Tuple:", personTuple);

// Accessing tuple elements
console.log(`  X coordinate: ${point2d[0]}`);
console.log(`  Y coordinate: ${point2d[1]}`);
console.log(`  Person name: ${personTuple[0]}`);
console.log(`  Person age: ${personTuple[1]}`);

// ==============================================
// 6. FUNCTION TYPE ALIASES
// ==============================================

type BinaryOperation = (a: number, b: number) => number;
type UnaryOperation = (a: number) => number;
type StringOperation = (s: string) => string;

console.log("\n" + "=".repeat(60));
console.log("FUNCTION TYPE ALIASES");
console.log("=".repeat(60));

const add2: BinaryOperation = (x, y) => x + y;
const multiply2: BinaryOperation = (x, y) => x * y;
const square: UnaryOperation = (x) => x * x;
const toUpperCase2: StringOperation = (s) => s.toUpperCase();

console.log(`add(5,3): ${add2(5, 3)}`);
console.log(`multiply(5,3): ${multiply2(5, 3)}`);
console.log(`square(5): ${square(5)}`);
console.log(`toUpperCase("hello"): ${toUpperCase2("hello")}`);

// ==============================================
// 7. GENERIC TYPE ALIASES
// ==============================================

type Box<T> = {
    value: T;
    getValue(): T;
    setValue(value: T): void;
};

type Pair<T, U> = {
    first: T;
    second: U;
    swap(): Pair<U, T>;
};

type ApiResult<T> = {
    success: boolean;
    data?: T;
    error?: string;
};

console.log("\n" + "=".repeat(60));
console.log("GENERIC TYPE ALIASES");
console.log("=".repeat(60));

const numberBox: Box<number> = {
    value: 42,
    getValue() { return this.value; },
    setValue(v) { this.value = v; }
};

const stringBox: Box<string> = {
    value: "hello",
    getValue() { return this.value; },
    setValue(v) { this.value = v; }
};

console.log("Number box:", numberBox.getValue());
console.log("String box:", stringBox.getValue());

const pair: Pair<number, string> = {
    first: 1,
    second: "one",
    swap() {
        // Create a new Pair with swapped types
        return {
            first: this.second,
            second: this.first,
            swap: () => ({ first: this.first, second: this.second, swap: this.swap })
        };
    }
};

console.log("\nPair:", pair);
const swappedPair = pair.swap();
console.log("Swapped pair:", swappedPair);

const success: ApiResult<number> = { success: true, data: 42 };
const failure: ApiResult<number> = { success: false, error: "Not found" };

console.log("\nSuccess result:", success);
console.log("Failure result:", failure);

// ==============================================
// 8. MAPPED TYPES
// ==============================================

type Readonly2<T> = {
    readonly [P in keyof T]: T[P];
};

type Optional2<T> = {
    [P in keyof T]?: T[P];
};

type Nullable2<T> = {
    [P in keyof T]: T[P] | null;
};

console.log("\n" + "=".repeat(60));
console.log("MAPPED TYPES");
console.log("=".repeat(60));

interface Todo {
    title: string;
    description: string;
    completed: boolean;
}

type ReadonlyTodo = Readonly2<Todo>;
type OptionalTodo = Optional2<Todo>;
type NullableTodo = Nullable2<Todo>;

const todo: Todo = {
    title: "Learn TypeScript",
    description: "Study interfaces and types",
    completed: false
};

const readonlyTodo: ReadonlyTodo = todo;
// readonlyTodo.title = "New title"; // Error: Cannot assign to 'title' because it is a read-only property

const optionalTodo: OptionalTodo = {
    title: "Optional todo"
    // description and completed are optional
};

const nullableTodo: NullableTodo = {
    title: null,  // title can be null
    description: "Description can be null too",
    completed: null  // completed can be null
};

console.log("Original todo:", todo);
console.log("Readonly todo (same reference):", readonlyTodo);
console.log("Optional todo:", optionalTodo);
console.log("Nullable todo:", nullableTodo);

// ==============================================
// 9. CONDITIONAL TYPES
// ==============================================

type IsString<T> = T extends string ? true : false;
type IsNumber<T> = T extends number ? true : false;
type ElementType<T> = T extends (infer U)[] ? U : T;

console.log("\n" + "=".repeat(60));
console.log("CONDITIONAL TYPES");
console.log("=".repeat(60));

// Función que demuestra los tipos condicionales usando valores reales
function demonstrateConditionalTypes(): void {
    // Demostramos IsString e IsNumber con valores reales
    type Check1 = IsString<string>;
    type Check2 = IsString<number>;
    type Check3 = IsNumber<number>;
    
    // Creamos variables que usan estos tipos
    const check1: Check1 = true;
    const check2: Check2 = false;
    const check3: Check3 = true;
    
    console.log("IsString<string> →", check1);
    console.log("IsString<number> →", check2);
    console.log("IsNumber<number> →", check3);
    
    // Demostramos ElementType
    type Element1 = ElementType<string[]>;
    type Element2 = ElementType<number[]>;
    type Element3 = ElementType<boolean>;
    
    // Creamos variables que usan estos tipos
    const element1: Element1 = "hello";
    const element2: Element2 = 42;
    const element3: Element3 = true;
    
    console.log("ElementType<string[]> →", element1);
    console.log("ElementType<number[]> →", element2);
    console.log("ElementType<boolean> →", element3);
}

demonstrateConditionalTypes();

// ==============================================
// 10. PRACTICAL EXAMPLE: CONFIGURATION
// ==============================================

type Environment = "development" | "staging" | "production";

type DatabaseConfig = {
    host: string;
    port: number;
    username: string;
    password: string;
    database: string;
};

type ServerConfig = {
    port: number;
    ssl: boolean;
    staticPath: string;
};

type LoggingConfig = {
    level: "debug" | "info" | "warn" | "error";
    format: "json" | "text";
};

type AppConfig = {
    env: Environment;
    version: string;
    database: DatabaseConfig;
    server: ServerConfig;
    logging: LoggingConfig;
    features: Record<string, boolean>;
};

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL: CONFIGURATION");
console.log("=".repeat(60));

const config: AppConfig = {
    env: "development",
    version: "1.0.0",
    database: {
        host: "localhost",
        port: 5432,
        username: "dev_user",
        password: "dev_pass",
        database: "myapp_dev"
    },
    server: {
        port: 3000,
        ssl: false,
        staticPath: "./public"
    },
    logging: {
        level: "debug",
        format: "json"
    },
    features: {
        authentication: true,
        caching: false,
        analytics: true
    }
};

console.log("App Configuration:");
console.log(`  Environment: ${config.env}`);
console.log(`  Database: ${config.database.host}:${config.database.port}`);
console.log(`  Server port: ${config.server.port}`);
console.log(`  Log level: ${config.logging.level}`);
console.log(`  Features:`, config.features);

export {};