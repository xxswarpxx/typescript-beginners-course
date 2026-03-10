/**
 * Module 03: Functions
 * Example 3: Optional Parameters
 */

// ==============================================
// 1. OPTIONAL PARAMETERS (using ?)
// ==============================================

console.log("=".repeat(60));
console.log("OPTIONAL PARAMETERS");
console.log("=".repeat(60));

function greet(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello, ${name}!`;
}

console.log(`greet("Alice"): ${greet("Alice")}`);
console.log(`greet("Bob", "Hi"): ${greet("Bob", "Hi")}`);
console.log(`greet("Charlie", "Good morning"): ${greet("Charlie", "Good morning")}`);

// ==============================================
// 2. MULTIPLE OPTIONAL PARAMETERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE OPTIONAL PARAMETERS");
console.log("=".repeat(60));

function createUser(
    name: string,
    age?: number,
    email?: string,
    phone?: string
): object {
    const user: any = { name };
    
    if (age !== undefined) {
        user.age = age;
    }
    
    if (email !== undefined) {
        user.email = email;
    }
    
    if (phone !== undefined) {
        user.phone = phone;
    }
    
    return user;
}

console.log("createUser('Alice'):", createUser("Alice"));
console.log("createUser('Bob', 25):", createUser("Bob", 25));
console.log("createUser('Charlie', 30, 'charlie@email.com'):", 
    createUser("Charlie", 30, "charlie@email.com"));
console.log("createUser('Diana', 28, 'diana@email.com', '555-1234'):", 
    createUser("Diana", 28, "diana@email.com", "555-1234"));

// ==============================================
// 3. OPTIONAL PARAMETERS MUST BE LAST
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OPTIONAL PARAMETERS MUST BE LAST");
console.log("=".repeat(60));

// Correct: optional parameters at the end
function correctOrder(required: string, optional?: number): string {
    return `required: ${required}, optional: ${optional ?? "not provided"}`;
}

// This would cause an error:
// function wrongOrder(optional?: string, required: number) {} // Error

console.log(correctOrder("test"));
console.log(correctOrder("test", 42));

// ==============================================
// 4. DEFAULT PARAMETERS (vs optional)
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("DEFAULT PARAMETERS");
console.log("=".repeat(60));

function configure(
    host: string,
    port: number = 3000,
    ssl: boolean = false
): object {
    return { host, port, ssl };
}

console.log(`configure("localhost"):`, configure("localhost"));
console.log(`configure("localhost", 8080):`, configure("localhost", 8080));
console.log(`configure("localhost", 443, true):`, configure("localhost", 443, true));

// ==============================================
// 5. OPTIONAL VS DEFAULT COMPARISON
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OPTIONAL VS DEFAULT COMPARISON");
console.log("=".repeat(60));

// Optional parameter
function withOptional(name: string, age?: number): string {
    return `Name: ${name}, Age: ${age ?? "unknown"}`;
}

// Default parameter
function withDefault(name: string, age: number = 18): string {
    return `Name: ${name}, Age: ${age}`;
}

console.log("withOptional('Alice'):", withOptional("Alice"));
console.log("withDefault('Alice'):", withDefault("Alice"));
console.log("withOptional('Bob', 25):", withOptional("Bob", 25));
console.log("withDefault('Bob', 25):", withDefault("Bob", 25));

// withDefault(undefined, 25); // Would cause error
// withOptional(undefined, 25); // Would also cause error

// ==============================================
// 6. OPTIONAL PARAMETERS WITH REST
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OPTIONAL PARAMETERS WITH REST");
console.log("=".repeat(60));

function logMessages(level: string = "INFO", ...messages: string[]): void {
    messages.forEach(msg => {
        console.log(`[${level}] ${msg}`);
    });
}

logMessages(undefined, "Message 1", "Message 2");
logMessages("ERROR", "Error 1", "Error 2", "Error 3");

// ==============================================
// 7. OPTIONAL CALLBACK PARAMETERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OPTIONAL CALLBACK PARAMETERS");
console.log("=".repeat(60));

function fetchData(
    url: string,
    onSuccess?: (data: any) => void,
    onError?: (error: Error) => void
): void {
    console.log(`Fetching from ${url}...`);
    
    // Simulate async operation
    setTimeout(() => {
        const success = Math.random() > 0.3;
        
        if (success) {
            const data = { id: 1, name: "Test Data" };
            if (onSuccess) {
                onSuccess(data);
            } else {
                console.log("  Data received (no callback)");
            }
        } else {
            const error = new Error("Network error");
            if (onError) {
                onError(error);
            } else {
                console.log("  Error occurred (no callback)");
            }
        }
    }, 100);
}

// With callbacks
fetchData(
    "/api/data",
    (data) => console.log("  Success:", data),
    (error) => console.log("  Error:", error.message)
);

// Without callbacks
fetchData("/api/data");

// ==============================================
// 8. OPTIONAL PARAMETERS IN OBJECT DESTRUCTURING
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OPTIONAL PARAMETERS IN OBJECT DESTRUCTURING");
console.log("=".repeat(60));

interface UserOptions {
    name: string;
    age?: number;
    email?: string;
    isActive?: boolean;
}

function createUserFromOptions({ name, age, email, isActive = true }: UserOptions): object {
    return {
        name,
        age: age ?? "not provided",
        email: email ?? "no email",
        isActive
    };
}

console.log(createUserFromOptions({ name: "Alice", age: 25, email: "alice@email.com" }));
console.log(createUserFromOptions({ name: "Bob", isActive: false }));

// ==============================================
// 9. OPTIONAL PARAMETERS WITH TYPE GUARDS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OPTIONAL PARAMETERS WITH TYPE GUARDS");
console.log("=".repeat(60));

function processInput(value: string, options?: { uppercase?: boolean; trim?: boolean }): string {
    let result = value;
    
    if (options?.trim) {
        result = result.trim();
    }
    
    if (options?.uppercase) {
        result = result.toUpperCase();
    }
    
    return result;
}

console.log(`processInput("  hello  "): "${processInput("  hello  ")}"`);
console.log(`processInput("  hello  ", { trim: true }): "${processInput("  hello  ", { trim: true })}"`);
console.log(`processInput("  hello  ", { uppercase: true, trim: true }): "${processInput("  hello  ", { uppercase: true, trim: true })}"`);

// ==============================================
// 10. OPTIONAL PARAMETERS IN CLASS METHODS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OPTIONAL PARAMETERS IN CLASS METHODS");
console.log("=".repeat(60));

class Logger {
    log(message: string, level?: string): void {
        const timestamp = new Date().toISOString();
        const logLevel = level ?? "INFO";
        console.log(`[${timestamp}] ${logLevel}: ${message}`);
    }
    
    error(message: string, error?: Error): void {
        if (error) {
            console.error(`ERROR: ${message}`, error);
        } else {
            console.error(`ERROR: ${message}`);
        }
    }
}

const logger = new Logger();
logger.log("Application started");
logger.log("User logged in", "DEBUG");
logger.error("Database connection failed");
logger.error("Network error", new Error("Connection timeout"));

// ==============================================
// 11. OPTIONAL PARAMETERS WITH NULL COALESCING
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("OPTIONAL PARAMETERS WITH NULL COALESCING");
console.log("=".repeat(60));

function calculatePrice(
    basePrice: number,
    tax?: number | null,
    discount?: number | null
): number {
    const taxRate = tax ?? 0.08; // Default 8% if tax is null or undefined
    const discountAmount = discount ?? 0;
    
    const priceWithTax = basePrice * (1 + taxRate);
    return priceWithTax - discountAmount;
}

console.log(`calculatePrice(100): $${calculatePrice(100).toFixed(2)}`);
console.log(`calculatePrice(100, 0.1): $${calculatePrice(100, 0.1).toFixed(2)}`);
console.log(`calculatePrice(100, 0.1, 20): $${calculatePrice(100, 0.1, 20).toFixed(2)}`);
console.log(`calculatePrice(100, null, 10): $${calculatePrice(100, null, 10).toFixed(2)}`);

// ==============================================
// 12. PRACTICAL: API REQUEST BUILDER
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL: API REQUEST BUILDER");
console.log("=".repeat(60));

interface RequestOptions {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    headers?: Record<string, string>;
    body?: any;
    timeout?: number;
}

function apiRequest(
    url: string,
    options?: RequestOptions
): Promise<any> {
    const method = options?.method ?? "GET";
    const headers = options?.headers ?? {};
    const timeout = options?.timeout ?? 5000;
    
    console.log(`Making ${method} request to ${url}`);
    console.log(`  Headers:`, headers);
    console.log(`  Timeout: ${timeout}ms`);
    
    if (options?.body) {
        console.log(`  Body:`, options.body);
    }
    
    // Simulate API call
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true, data: { message: "Response from " + url } });
        }, 100);
    });
}

apiRequest("/api/users");
apiRequest("/api/users", { method: "POST", body: { name: "Alice" }, timeout: 10000 });

export {};