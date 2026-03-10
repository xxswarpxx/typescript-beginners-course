/**
 * Module 06: Decorators
 * Example 2: Method Decorators
 */

// ==============================================
// 1. BASIC METHOD DECORATOR
// ==============================================

console.log("=".repeat(60));
console.log("BASIC METHOD DECORATOR");
console.log("=".repeat(60));

// Simple method decorator - usamos _ para indicar que el parámetro es intencionalmente no usado
function log(_target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    console.log(`  [DECORATOR] Method ${propertyKey} is being decorated`);
    
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args: any[]) {
        console.log(`  [LOG] Calling ${propertyKey} with args:`, args);
        const result = originalMethod.apply(this, args);
        console.log(`  [LOG] ${propertyKey} returned:`, result);
        return result;
    };
    
    return descriptor;
}

class Calculator {
    @log
    add(a: number, b: number): number {
        return a + b;
    }
    
    @log
    multiply(a: number, b: number): number {
        return a * b;
    }
}

const calc = new Calculator();
console.log("\nTesting decorated methods:");
calc.add(5, 3);
calc.multiply(4, 7);

// ==============================================
// 2. METHOD DECORATOR FACTORY
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("METHOD DECORATOR FACTORY");
console.log("=".repeat(60));

// Decorator factory with parameters - usamos _ para parámetros no usados
function enumerable(value: boolean) {
    return function(_target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        console.log(`  [FACTORY] Setting enumerable = ${value} for ${propertyKey}`);
        descriptor.enumerable = value;
        return descriptor;
    };
}

class Person {
    constructor(public name: string, public age: number) {}
    
    @enumerable(true)
    greet() {
        return `Hello, I'm ${this.name}`;
    }
    
    @enumerable(false)
    secret() {
        return `I am ${this.age} years old`;
    }
}

const person = new Person("Alice", 25);
console.log("\nObject keys (enumerable methods only):");
console.log("  Keys:", Object.keys(person));
console.log("  Own property names:", Object.getOwnPropertyNames(person));

// ==============================================
// 3. PERFORMANCE MEASUREMENT DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PERFORMANCE MEASUREMENT DECORATOR");
console.log("=".repeat(60));

function measure(_target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args: any[]) {
        const start = performance.now();
        const result = originalMethod.apply(this, args);
        const end = performance.now();
        console.log(`  [MEASURE] ${propertyKey} took ${(end - start).toFixed(2)}ms`);
        return result;
    };
    
    return descriptor;
}

class HeavyComputation {
    @measure
    factorial(n: number): number {
        if (n <= 1) return 1;
        return n * this.factorial(n - 1);
    }
    
    @measure
    fibonacci(n: number): number {
        if (n <= 1) return n;
        return this.fibonacci(n - 1) + this.fibonacci(n - 2);
    }
}

const heavy = new HeavyComputation();
console.log("\nMeasuring performance:");
console.log(`  factorial(10) = ${heavy.factorial(10)}`);
console.log(`  fibonacci(30) = ${heavy.fibonacci(30)}`);

// ==============================================
// 4. CACHING/MEMOIZE DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CACHING DECORATOR");
console.log("=".repeat(60));

function memoize(_target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    const cache = new Map();
    
    descriptor.value = function(...args: any[]) {
        const key = JSON.stringify(args);
        
        if (cache.has(key)) {
            console.log(`  [CACHE] Returning cached result for ${propertyKey}(${args})`);
            return cache.get(key);
        }
        
        console.log(`  [CACHE] Computing ${propertyKey}(${args})...`);
        const result = originalMethod.apply(this, args);
        cache.set(key, result);
        return result;
    };
    
    return descriptor;
}

class Fibonacci {
    @memoize
    calculate(n: number): number {
        if (n <= 1) return n;
        return this.calculate(n - 1) + this.calculate(n - 2);
    }
}

const fib = new Fibonacci();
console.log("\nTesting memoized fibonacci:");
console.log(`  fib(40) = ${fib.calculate(40)}`);
console.log(`  fib(40) = ${fib.calculate(40)} (cached)`);
console.log(`  fib(41) = ${fib.calculate(41)}`);

// ==============================================
// 5. DEPRECATED METHOD DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("DEPRECATED METHOD DECORATOR");
console.log("=".repeat(60));

function deprecated(message?: string) {
    return function(_target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        
        descriptor.value = function(...args: any[]) {
            console.warn(`  ⚠️ [DEPRECATED] ${propertyKey} is deprecated. ${message || ''}`);
            return originalMethod.apply(this, args);
        };
        
        return descriptor;
    };
}

class LegacyAPI {
    @deprecated('Use newMethod() instead')
    oldMethod(): string {
        return 'Result from old method';
    }
    
    newMethod(): string {
        return 'Result from new method';
    }
}

const legacy = new LegacyAPI();
console.log("\nTesting deprecated method:");
console.log(`  ${legacy.oldMethod()}`);
console.log(`  ${legacy.newMethod()}`);

// ==============================================
// 6. RETRY DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("RETRY DECORATOR");
console.log("=".repeat(60));

function retry(maxAttempts: number = 3, delay: number = 1000) {
    return function(_target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        
        console.log(`  [RETRY] Setting up retry for ${propertyKey} (max ${maxAttempts} attempts, ${delay}ms delay)`);
        
        descriptor.value = async function(...args: any[]) {
            let lastError: Error;
            
            for (let attempt = 1; attempt <= maxAttempts; attempt++) {
                try {
                    console.log(`  [RETRY] ${propertyKey} - Attempt ${attempt}/${maxAttempts}`);
                    return await originalMethod.apply(this, args);
                } catch (error) {
                    lastError = error as Error;
                    if (attempt < maxAttempts) {
                        console.log(`  [RETRY] ${propertyKey} failed, retrying in ${delay}ms...`);
                        await new Promise(resolve => setTimeout(resolve, delay));
                    }
                }
            }
            
            throw lastError!;
        };
        
        return descriptor;
    };
}

class UnreliableService {
    private attempts = 0;
    
    @retry(3, 500)
    async fetchData(): Promise<string> {
        this.attempts++;
        if (this.attempts < 3) {
            throw new Error("Network error");
        }
        return "Data fetched successfully";
    }
}

const service = new UnreliableService();
console.log("\nTesting retry decorator:");
service.fetchData().then(result => console.log(`  ✅ ${result}`));

// ==============================================
// 7. THROTTLE DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("THROTTLE DECORATOR");
console.log("=".repeat(60));

function throttle(ms: number) {
    return function(_target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        let lastCall = 0;
        
        descriptor.value = function(...args: any[]) {
            const now = Date.now();
            if (now - lastCall >= ms) {
                lastCall = now;
                return originalMethod.apply(this, args);
            }
            console.log(`  [THROTTLE] Call to ${propertyKey} ignored (throttled)`);
        };
        
        return descriptor;
    };
}

class ScrollHandler {
    @throttle(1000)
    onScroll(position: number): void {
        console.log(`  [SCROLL] Position: ${position}`);
    }
}

const scroll = new ScrollHandler();
console.log("\nTesting throttle (should only log every 1000ms):");
scroll.onScroll(10);
scroll.onScroll(20);
scroll.onScroll(30);
setTimeout(() => scroll.onScroll(40), 1100);
setTimeout(() => scroll.onScroll(50), 1200);

// ==============================================
// 8. DEBOUNCE DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("DEBOUNCE DECORATOR");
console.log("=".repeat(60));

function debounce(ms: number) {
    return function(_target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        let timeout: any;
        
        console.log(`  [DEBOUNCE] Setting up debounce for ${propertyKey} with ${ms}ms delay`);
        
        descriptor.value = function(...args: any[]) {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                originalMethod.apply(this, args);
            }, ms);
        };
        
        return descriptor;
    };
}

class SearchService {
    @debounce(500)
    search(query: string): void {
        console.log(`  [SEARCH] Executing search for: "${query}"`);
    }
}

const search = new SearchService();
console.log("\nTesting debounce (only last call executes):");
search.search("h");
search.search("he");
search.search("hel");
search.search("hell");
search.search("hello"); // Only this will execute after 500ms

// ==============================================
// 9. VALIDATION DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("VALIDATION DECORATOR");
console.log("=".repeat(60));

function validate(validator: (args: any[]) => boolean, errorMessage: string) {
    return function(_target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        
        descriptor.value = function(...args: any[]) {
            if (!validator(args)) {
                throw new Error(`Validation failed for ${propertyKey}: ${errorMessage}`);
            }
            
            // Aquí usamos los parámetros en el log
            if (propertyKey === 'setAge') {
                console.log(`  [VALIDATE] Age ${args[0]} is valid (between 1 and 149)`);
            } else if (propertyKey === 'createUser') {
                console.log(`  [VALIDATE] Name "${args[0]}" is valid (length >= 3)`);
            }
            
            return originalMethod.apply(this, args);
        };
        
        return descriptor;
    };
}

class UserService {
    @validate(
        (args) => args.length === 2 && typeof args[0] === 'string' && args[0].length >= 3,
        "Name must be at least 3 characters"
    )
    createUser(name: string, age: number): string {
        // Usamos el parámetro age en el mensaje de retorno
        return `User ${name} created with age ${age}`;
    }
    
    @validate(
        (args) => args.length === 1 && args[0] > 0 && args[0] < 150,
        "Age must be between 1 and 149"
    )
    setAge(age: number): string {
        return `Age set to ${age}`;
    }
}

const userService = new UserService();
console.log("\nTesting validation:");
try {
    console.log(`  ${userService.createUser("Al", 25)}`);
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

try {
    console.log(`  ${userService.createUser("Alice", 25)}`);
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

try {
    console.log(`  ${userService.setAge(200)}`);
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

try {
    console.log(`  ${userService.setAge(30)}`);
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

// ==============================================
// 10. MULTIPLE METHOD DECORATORS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE METHOD DECORATORS");
console.log("=".repeat(60));

function logCall() {
    return function(_target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const original = descriptor.value;
        descriptor.value = function(...args: any[]) {
            console.log(`  [LOG] Calling ${propertyKey}`);
            return original.apply(this, args);
        };
    };
}

function checkAuth() {
    return function(this: any, _target: any, _propertyKey: string, descriptor: PropertyDescriptor) {
        const original = descriptor.value;
        
        descriptor.value = function(this: any, ...args: any[]) {
            console.log(`  [AUTH] Checking authorization`);
            // Simulate auth check - this ahora se refiere a la instancia de la clase
            if (!this.isAuthenticated) {
                throw new Error("Not authenticated");
            }
            return original.apply(this, args);
        };
        
        return descriptor;
    };
}

class SecureService {
    isAuthenticated: boolean = false;
    
    @logCall()
    @checkAuth()
    getSecretData(): string {
        return "Secret data";
    }
    
    login() {
        this.isAuthenticated = true;
    }
}

const secure = new SecureService();
console.log("\nTesting multiple decorators:");

try {
    secure.getSecretData();
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

secure.login();
console.log(`  ${secure.getSecretData()}`);

export {};