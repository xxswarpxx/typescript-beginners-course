/**
 * Module 02: Interfaces and Types
 * Example 3: Union and Intersection Types
 */

// ==============================================
// 1. BASIC UNION TYPES
// ==============================================

type StringOrNumber = string | number;
type StringOrBoolean = string | boolean;
type NumberOrBoolean = number | boolean;

console.log("=".repeat(60));
console.log("BASIC UNION TYPES");
console.log("=".repeat(60));

let value1: StringOrNumber;
value1 = 42;
console.log(`value1 as number: ${value1} (${typeof value1})`);
value1 = "hello";
console.log(`value1 as string: ${value1} (${typeof value1})`);

let value2: StringOrBoolean;
value2 = "world";
console.log(`value2 as string: ${value2}`);
value2 = true;
console.log(`value2 as boolean: ${value2}`);

// Usamos NumberOrBoolean para demostrar su uso
let value3: NumberOrBoolean;
value3 = 100;
console.log(`value3 as number: ${value3} (${typeof value3})`);
value3 = false;
console.log(`value3 as boolean: ${value3} (${typeof value3})`);

// ==============================================
// 2. UNION OF LITERAL TYPES
// ==============================================

type Direction = "up" | "down" | "left" | "right";
type Status = "success" | "error" | "loading" | "idle";
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

console.log("\n" + "=".repeat(60));
console.log("LITERAL UNION TYPES");
console.log("=".repeat(60));

let direction: Direction = "up";
console.log(`Direction: ${direction}`);
direction = "down";
console.log(`Direction changed: ${direction}`);

let httpMethod: HttpMethod = "GET";
console.log(`HTTP Method: ${httpMethod}`);

function handleStatus(status: Status): string {
    switch (status) {
        case "success": return "✅ Operation completed successfully";
        case "error": return "❌ An error occurred";
        case "loading": return "⏳ Loading...";
        case "idle": return "💤 Waiting for action";
    }
}

console.log("\nStatus messages:");
console.log(`  success: ${handleStatus("success")}`);
console.log(`  loading: ${handleStatus("loading")}`);

// ==============================================
// 3. UNION OF OBJECT TYPES
// ==============================================

type Circle = {
    kind: "circle";
    radius: number;
};

type Rectangle = {
    kind: "rectangle";
    width: number;
    height: number;
};

type Triangle = {
    kind: "triangle";
    base: number;
    height: number;
};

type Shape = Circle | Rectangle | Triangle;

console.log("\n" + "=".repeat(60));
console.log("UNION OF OBJECT TYPES");
console.log("=".repeat(60));

const shapes: Shape[] = [
    { kind: "circle", radius: 5 },
    { kind: "rectangle", width: 4, height: 6 },
    { kind: "triangle", base: 3, height: 4 }
];

// Type guard using 'kind' property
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

shapes.forEach(shape => {
    console.log(`${shape.kind}: area = ${getArea(shape).toFixed(2)}`);
});

// ==============================================
// 4. BASIC INTERSECTION TYPES
// ==============================================

type HasName = {
    name: string;
};

type HasAge = {
    age: number;
};

type HasEmail = {
    email: string;
};

type Person2 = HasName & HasAge & HasEmail;

console.log("\n" + "=".repeat(60));
console.log("BASIC INTERSECTION TYPES");
console.log("=".repeat(60));

const person: Person2 = {
    name: "Alice",
    age: 25,
    email: "alice@email.com"
};

console.log("Person (intersection):", person);

// ==============================================
// 5. INTERSECTION WITH ADDITIONAL PROPERTIES
// ==============================================

type Identifiable = {
    id: number;
    createdAt: Date;
};

type Updatable = {
    updatedAt?: Date;
    version: number;
};

type SoftDeletable = {
    deletedAt?: Date;
    isDeleted: boolean;
};

type BaseEntity = Identifiable & Updatable & SoftDeletable;

console.log("\n" + "=".repeat(60));
console.log("COMPLEX INTERSECTION");
console.log("=".repeat(60));

const entity: BaseEntity = {
    id: 1,
    createdAt: new Date(),
    version: 1,
    isDeleted: false
};

console.log("Base entity:", entity);

// ==============================================
// 6. UNION AND INTERSECTION COMBINED
// ==============================================

type Admin = {
    role: "admin";
    permissions: string[];
};

type User = {
    role: "user";
    department: string;
};

type Guest = {
    role: "guest";
    expiresAt: Date;
};

type Person3 = {
    name: string;
    age: number;
};

type SystemUser = Person3 & (Admin | User | Guest);

console.log("\n" + "=".repeat(60));
console.log("UNION + INTERSECTION COMBINED");
console.log("=".repeat(60));

const admin: SystemUser = {
    name: "Alice",
    age: 30,
    role: "admin",
    permissions: ["read", "write", "delete"]
};

const user: SystemUser = {
    name: "Bob",
    age: 25,
    role: "user",
    department: "Engineering"
};

const guest: SystemUser = {
    name: "Charlie",
    age: 22,
    role: "guest",
    expiresAt: new Date(Date.now() + 86400000)
};

console.log("Admin:", admin);
console.log("User:", user);
console.log("Guest:", guest);

// ==============================================
// 7. TYPE GUARDS WITH UNIONS
// ==============================================

function isAdmin(user: SystemUser): user is Person3 & Admin {
    return user.role === "admin";
}

function isUser(user: SystemUser): user is Person3 & User {
    return user.role === "user";
}

function processUser(user: SystemUser): string {
    if (isAdmin(user)) {
        return `Admin ${user.name} has permissions: ${user.permissions.join(", ")}`;
    } else if (isUser(user)) {
        return `User ${user.name} works in ${user.department}`;
    } else {
        return `Guest ${user.name} expires on ${user.expiresAt.toLocaleDateString()}`;
    }
}

console.log("\nProcessed users:");
console.log("  " + processUser(admin));
console.log("  " + processUser(user));
console.log("  " + processUser(guest));

// ==============================================
// 8. FUNCTION OVERLOADS WITH UNIONS
// ==============================================

function format(input: string): string;
function format(input: number): string;
function format(input: boolean): string;
function format(input: Date): string;
function format(input: any): string {
    if (typeof input === "string") return `String: ${input}`;
    if (typeof input === "number") return `Number: ${input}`;
    if (typeof input === "boolean") return `Boolean: ${input}`;
    if (input instanceof Date) return `Date: ${input.toISOString()}`;
    return `Unknown: ${input}`;
}

console.log("\n" + "=".repeat(60));
console.log("FUNCTION OVERLOADS WITH UNIONS");
console.log("=".repeat(60));

console.log(format("hello"));
console.log(format(42));
console.log(format(true));
console.log(format(new Date()));

// ==============================================
// 9. PRACTICAL: API RESPONSE HANDLING
// ==============================================

type ApiSuccess<T> = {
    status: "success";
    data: T;
    timestamp: Date;
};

type ApiError = {
    status: "error";
    error: {
        code: number;
        message: string;
    };
    timestamp: Date;
};

type ApiLoading = {
    status: "loading";
    timestamp: Date;
};

type ApiResponse2<T> = ApiSuccess<T> | ApiError | ApiLoading;

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL: API RESPONSE HANDLING");
console.log("=".repeat(60));

function handleApiResponse<T>(response: ApiResponse2<T>): string {
    switch (response.status) {
        case "success":
            return `✅ Data received: ${JSON.stringify(response.data)}`;
        case "error":
            return `❌ Error ${response.error.code}: ${response.error.message}`;
        case "loading":
            return `⏳ Loading... (${response.timestamp.toLocaleTimeString()})`;
    }
}

const successResponse: ApiResponse2<string[]> = {
    status: "success",
    data: ["item1", "item2"],
    timestamp: new Date()
};

const errorResponse: ApiResponse2<null> = {
    status: "error",
    error: {
        code: 404,
        message: "Not found"
    },
    timestamp: new Date()
};

const loadingResponse: ApiResponse2<null> = {
    status: "loading",
    timestamp: new Date()
};

console.log(handleApiResponse(successResponse));
console.log(handleApiResponse(errorResponse));
console.log(handleApiResponse(loadingResponse));

// ==============================================
// 10. EXHAUSTIVE CHECKING
// ==============================================

type Color = "red" | "green" | "blue" | "yellow";

function getColorHex(color: Color): string {
    switch (color) {
        case "red": return "#FF0000";
        case "green": return "#00FF00";
        case "blue": return "#0000FF";
        case "yellow": return "#FFFF00";
        default:
            // This ensures we handle all cases
            const _exhaustiveCheck: never = color;
            return _exhaustiveCheck;
    }
}

console.log("\n" + "=".repeat(60));
console.log("EXHAUSTIVE CHECKING");
console.log("=".repeat(60));

console.log(`red → ${getColorHex("red")}`);
console.log(`blue → ${getColorHex("blue")}`);

export {};