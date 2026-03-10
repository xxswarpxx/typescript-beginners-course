/**
 * Module 03: Functions
 * Example 2: Function Overloads
 */

// ==============================================
// 1. BASIC FUNCTION OVERLOADS
// ==============================================

console.log("=".repeat(60));
console.log("BASIC FUNCTION OVERLOADS");
console.log("=".repeat(60));

// Overload signatures
function process(value: number): string;
function process(value: string): string;
function process(value: boolean): string;
function process(value: Date): string;

// Implementation signature
function process(value: any): string {
    if (typeof value === "number") {
        return `Number: ${value} (squared: ${value * value})`;
    } else if (typeof value === "string") {
        return `String: "${value}" (length: ${value.length})`;
    } else if (typeof value === "boolean") {
        return `Boolean: ${value}`;
    } else if (value instanceof Date) {
        return `Date: ${value.toISOString().split('T')[0]}`;
    }
    return `Unknown: ${value}`;
}

console.log(process(42));
console.log(process("hello"));
console.log(process(true));
console.log(process(new Date()));

// ==============================================
// 2. FORMAT FUNCTION OVERLOADS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FORMAT FUNCTION OVERLOADS");
console.log("=".repeat(60));

// Overloads for format function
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
        return value.toISOString().split('T')[0];
    } else if (typeof value === "boolean") {
        return value ? "YES" : "NO";
    }
    return String(value);
}

console.log(`format(42.5): ${format(42.5)}`);
console.log(`format("hello"): ${format("hello")}`);
console.log(`format(new Date()): ${format(new Date())}`);
console.log(`format(true): ${format(true)}`);
console.log(`format(false): ${format(false)}`);

// ==============================================
// 3. CONVERT FUNCTION OVERLOADS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONVERT FUNCTION OVERLOADS");
console.log("=".repeat(60));

// Overloads for convert function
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

console.log(`convert(123): ${convert(123)} (${typeof convert(123)})`);
console.log(`convert("456"): ${convert("456")} (${typeof convert("456")})`);
console.log(`convert(true): ${convert(true)} (${typeof convert(true)})`);

try {
    convert("abc");
} catch (error) {
    console.log(`convert("abc"): Error: ${(error as Error).message}`);
}

// ==============================================
// 4. SEARCH FUNCTION OVERLOADS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("SEARCH FUNCTION OVERLOADS");
console.log("=".repeat(60));

interface User {
    id: number;
    name: string;
    email: string;
}

const users: User[] = [
    { id: 1, name: "Alice", email: "alice@email.com" },
    { id: 2, name: "Bob", email: "bob@email.com" },
    { id: 3, name: "Charlie", email: "charlie@email.com" },
    { id: 4, name: "Diana", email: "diana@email.com" }
];

// Overloads for findUser function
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

console.log("findUser(2):", findUser(2));
console.log("findUser('bob@email.com'):", findUser("bob@email.com"));
console.log("findUser('Charlie', true):", findUser("Charlie", true));
console.log("findUser('Diana', true):", findUser("Diana", true));

// ==============================================
// 5. CALCULATOR WITH OVERLOADS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CALCULATOR WITH OVERLOADS");
console.log("=".repeat(60));

// Overloads for calculate function
function calculate(operation: "add", a: number, b: number): number;
function calculate(operation: "subtract", a: number, b: number): number;
function calculate(operation: "multiply", a: number, b: number): number;
function calculate(operation: "divide", a: number, b: number): number;
function calculate(operation: "power", a: number, b: number): number;
function calculate(operation: string, a: number, b: number): number {
    switch (operation) {
        case "add": return a + b;
        case "subtract": return a - b;
        case "multiply": return a * b;
        case "divide":
            if (b === 0) throw new Error("Division by zero");
            return a / b;
        case "power": return Math.pow(a, b);
        default: throw new Error(`Unknown operation: ${operation}`);
    }
}

console.log(`calculate("add", 10, 5): ${calculate("add", 10, 5)}`);
console.log(`calculate("subtract", 10, 5): ${calculate("subtract", 10, 5)}`);
console.log(`calculate("multiply", 10, 5): ${calculate("multiply", 10, 5)}`);
console.log(`calculate("divide", 10, 5): ${calculate("divide", 10, 5)}`);
console.log(`calculate("power", 2, 3): ${calculate("power", 2, 3)}`);

// ==============================================
// 6. OVERLOADS WITH DIFFERENT PARAMETER COUNTS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OVERLOADS WITH DIFFERENT PARAMETER COUNTS");
console.log("=".repeat(60));

// Overloads for greet function
function greet(name: string): string;
function greet(firstName: string, lastName: string): string;
function greet(title: string, firstName: string, lastName: string): string;
function greet(...args: string[]): string {
    if (args.length === 1) {
        return `Hello, ${args[0]}!`;
    } else if (args.length === 2) {
        return `Hello, ${args[0]} ${args[1]}!`;
    } else if (args.length === 3) {
        return `Hello, ${args[0]} ${args[1]} ${args[2]}!`;
    }
    return "Hello!";
}

console.log(`greet("Alice"): ${greet("Alice")}`);
console.log(`greet("Alice", "Smith"): ${greet("Alice", "Smith")}`);
console.log(`greet("Ms.", "Alice", "Smith"): ${greet("Ms.", "Alice", "Smith")}`);

// ==============================================
// 7. OVERLOADS WITH DIFFERENT RETURN TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OVERLOADS WITH DIFFERENT RETURN TYPES");
console.log("=".repeat(60));

// Overloads for getValue function
function getValue(value: number): number;
function getValue(value: string): string;
function getValue(value: boolean): boolean;
function getValue(value: number[]): number[];
function getValue(value: any): any {
    if (typeof value === "number") {
        return value * 2;
    } else if (typeof value === "string") {
        return value.toUpperCase();
    } else if (typeof value === "boolean") {
        return !value;
    } else if (Array.isArray(value)) {
        return value.map(x => x * 2);
    }
    return value;
}

console.log(`getValue(21): ${getValue(21)} (${typeof getValue(21)})`);
console.log(`getValue("hello"): ${getValue("hello")} (${typeof getValue("hello")})`);
console.log(`getValue(true): ${getValue(true)} (${typeof getValue(true)})`);
console.log(`getValue([1,2,3]): [${getValue([1, 2, 3])}]`);

// ==============================================
// 8. PRACTICAL: API CLIENT WITH OVERLOADS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL: API CLIENT WITH OVERLOADS");
console.log("=".repeat(60));

// Usamos ApiResponse para tipar las respuestas
interface ApiResponse {
    success: boolean;
    data?: any;
    error?: string;
}

class ApiClient {
    // Overloads for request method
    request(endpoint: "/users"): Promise<User[]>;
    request(endpoint: "/users", id: number): Promise<User>;
    request(endpoint: "/products"): Promise<string[]>;
    request(endpoint: string, id?: number): Promise<any> {
        // Simulate API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Creamos respuestas tipadas con ApiResponse
                if (endpoint === "/users") {
                    if (id) {
                        const user = users.find(u => u.id === id);
                        if (user) {
                            // Usamos la variable response para logging
                            const response: ApiResponse = { success: true, data: user };
                            console.log("    API Response (internal):", response);
                            resolve(user);
                        } else {
                            const response: ApiResponse = { 
                                success: false, 
                                error: "User not found" 
                            };
                            console.log("    API Response (internal):", response);
                            reject(new Error(response.error));
                        }
                    } else {
                        const response: ApiResponse = { success: true, data: users };
                        console.log("    API Response (internal):", response);
                        resolve(users);
                    }
                } else if (endpoint === "/products") {
                    const products = ["Laptop", "Mouse", "Keyboard"];
                    const response: ApiResponse = { success: true, data: products };
                    console.log("    API Response (internal):", response);
                    resolve(products);
                } else {
                    const response: ApiResponse = { 
                        success: false, 
                        error: `Unknown endpoint: ${endpoint}` 
                    };
                    console.log("    API Response (internal):", response);
                    reject(new Error(response.error));
                }
            }, 100);
        });
    }

    // Método que demuestra el uso de ApiResponse como tipo de retorno
    async requestWithResponse(endpoint: "/users"): Promise<ApiResponse>;
    async requestWithResponse(endpoint: "/users", id: number): Promise<ApiResponse>;
    async requestWithResponse(endpoint: "/products"): Promise<ApiResponse>;
    async requestWithResponse(endpoint: string, id?: number): Promise<ApiResponse> {
        try {
            const data = await this.request(endpoint as any, id as any);
            return { success: true, data };
        } catch (error) {
            return { 
                success: false, 
                error: error instanceof Error ? error.message : "Unknown error" 
            };
        }
    }
}

const api = new ApiClient();

async function testApi() {
    try {
        console.log("  Making API requests with internal response logging:");
        const allUsers = await api.request("/users");
        console.log("  /users result:", allUsers);
        
        const user2 = await api.request("/users", 2);
        console.log("  /users/2 result:", user2);
        
        const products = await api.request("/products");
        console.log("  /products result:", products);
        
        // Demostramos el método con ApiResponse
        console.log("\n  Using requestWithResponse:");
        const response1 = await api.requestWithResponse("/users");
        console.log("    /users:", response1);
        
        const response2 = await api.requestWithResponse("/users", 2);
        console.log("    /users/2:", response2);
        
        const response3 = await api.requestWithResponse("/products");
        console.log("    /products:", response3);
        
        const response4 = await api.requestWithResponse("/invalid" as any);
        console.log("    /invalid:", response4);
    } catch (error) {
        console.log("  Error:", (error as Error).message);
    }
}

testApi();

export {};