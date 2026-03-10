# Module 06: Decorators - Solutions

## Solution 1: Basic Class Decorator

```typescript
// Simple class decorator
function logClass(constructor: Function) {
    console.log(`Class ${constructor.name} created`);
}

// Apply decorator
@logClass
class Person {
    constructor(public name: string, public age: number) {}
}

@logClass
class Car {
    constructor(public brand: string, public model: string) {}
}

// Test
console.log("=== BASIC CLASS DECORATOR ===\n");

console.log("Creating instance of Person...");
const person = new Person("Alice", 25);
console.log(person);

console.log("\nCreating instance of Car...");
const car = new Car("Toyota", "Corolla");
console.log(car);

// Decorator with instance tracking
function trackInstances<T extends { new (...args: any[]): {} }>(constructor: T) {
    return class extends constructor {
        static instanceCount = 0;
        
        constructor(...args: any[]) {
            super(...args);
            const ctor = this.constructor as typeof trackedClass;
            ctor.instanceCount++;
            console.log(`Instance #${ctor.instanceCount} of ${constructor.name} created`);
        }
    };
}

@trackInstances
class TrackedPerson {
    constructor(public name: string) {}
}

console.log("\n=== TRACKED INSTANCES ===");
new TrackedPerson("Alice");
new TrackedPerson("Bob");
new TrackedPerson("Charlie");
```

## Solution 2: Class Decorator with Factory

```typescript
// Decorator factory that adds timestamp
function timestamp() {
    return function<T extends { new (...args: any[]): {} }>(constructor: T) {
        return class extends constructor {
            createdAt = new Date();
            
            getAge(): number {
                return (Date.now() - this.createdAt.getTime()) / 1000;
            }
        };
    };
}

// Apply decorator
@timestamp()
class User {
    constructor(public name: string) {}
}

@timestamp()
class Product {
    constructor(public name: string, public price: number) {}
}

// Test
console.log("=== TIMESTAMP DECORATOR ===\n");

const user = new User("Alice");
console.log(`User created at: ${user.createdAt.toLocaleTimeString()}`);
console.log(`Age: ${user.getAge().toFixed(2)} seconds`);

// Wait a bit
setTimeout(() => {
    console.log(`\nAfter 2 seconds, age: ${user.getAge().toFixed(2)} seconds`);
}, 2000);

const product = new Product("Laptop", 999.99);
console.log(`\nProduct created at: ${product.createdAt.toLocaleTimeString()}`);

// Decorator with configuration
function timestampWithFormat(format: 'short' | 'long' = 'short') {
    return function<T extends { new (...args: any[]): {} }>(constructor: T) {
        return class extends constructor {
            createdAt = new Date();
            
            getCreatedAt(): string {
                if (format === 'short') {
                    return this.createdAt.toLocaleDateString();
                }
                return this.createdAt.toLocaleString();
            }
            
            getAge(): string {
                const seconds = (Date.now() - this.createdAt.getTime()) / 1000;
                if (seconds < 60) return `${seconds.toFixed(1)} seconds`;
                if (seconds < 3600) return `${(seconds / 60).toFixed(1)} minutes`;
                return `${(seconds / 3600).toFixed(1)} hours`;
            }
        };
    };
}

@timestampWithFormat('long')
class Document {
    constructor(public title: string) {}
}

console.log("\n=== TIMESTAMP WITH FORMAT ===");
const doc = new Document("Report");
console.log(`Document created: ${doc.getCreatedAt()}`);
console.log(`Age: ${doc.getAge()}`);
```

## Solution 3: Method Logger Decorator

```typescript
// Method logger decorator
function logMethod(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const originalMethod = descriptor.value;

    descriptor.value = function(...args: any[]) {
        const start = performance.now();
        
        console.log(`\n[LOG] Calling ${propertyKey} with args:`, args);
        
        const result = originalMethod.apply(this, args);
        
        const duration = performance.now() - start;
        
        if (result instanceof Promise) {
            console.log(`[LOG] ${propertyKey} returned Promise (async)`);
            return result.then(resolvedValue => {
                console.log(`[LOG] ${propertyKey} resolved:`, resolvedValue);
                console.log(`[LOG] ${propertyKey} took ${duration.toFixed(2)}ms`);
                return resolvedValue;
            });
        } else {
            console.log(`[LOG] ${propertyKey} returned:`, result);
            console.log(`[LOG] ${propertyKey} took ${duration.toFixed(2)}ms`);
            return result;
        }
    };

    return descriptor;
}

// Test class
class Calculator {
    @logMethod
    add(a: number, b: number): number {
        return a + b;
    }

    @logMethod
    multiply(a: number, b: number): number {
        return a * b;
    }

    @logMethod
    async fetchData(url: string): Promise<any> {
        // Simulate async operation
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({ data: `Data from ${url}` });
            }, 1000);
        });
    }
}

// Test
console.log("=== METHOD LOGGER DECORATOR ===\n");

const calc = new Calculator();
calc.add(5, 3);
calc.multiply(4, 7);

calc.fetchData("users").then(result => {
    console.log("\nAsync result received:", result);
});

// Enhanced logger with call count
function logMethodWithStats() {
    return function(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        const stats = { calls: 0, totalTime: 0 };

        descriptor.value = function(...args: any[]) {
            stats.calls++;
            const start = performance.now();
            
            const result = originalMethod.apply(this, args);
            
            const duration = performance.now() - start;
            stats.totalTime += duration;
            
            console.log(`\n[STATS] ${propertyKey} - Call #${stats.calls}`);
            console.log(`[STATS] This call: ${duration.toFixed(2)}ms`);
            console.log(`[STATS] Average: ${(stats.totalTime / stats.calls).toFixed(2)}ms`);
            
            return result;
        };

        return descriptor;
    };
}

class StatsCalculator {
    @logMethodWithStats()
    heavyComputation(n: number): number {
        let result = 0;
        for (let i = 0; i < n * 1000000; i++) {
            result += i;
        }
        return result;
    }
}

console.log("\n=== LOGGER WITH STATS ===");
const statsCalc = new StatsCalculator();
statsCalc.heavyComputation(5);
statsCalc.heavyComputation(10);
statsCalc.heavyComputation(7);
```

## Solution 4: Performance Measurement

```typescript
// Performance measurement decorator
function measure(threshold: number = 0) {
    return function(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        const stats = { calls: 0, totalTime: 0, maxTime: 0, minTime: Infinity };

        descriptor.value = function(...args: any[]) {
            const start = performance.now();
            
            const result = originalMethod.apply(this, args);
            
            const duration = performance.now() - start;
            
            stats.calls++;
            stats.totalTime += duration;
            stats.maxTime = Math.max(stats.maxTime, duration);
            stats.minTime = Math.min(stats.minTime, duration);
            
            if (duration > threshold) {
                console.log(`\n[MEASURE] ${propertyKey} took ${duration.toFixed(2)}ms (exceeds threshold ${threshold}ms)`);
            }
            
            // Handle async
            if (result instanceof Promise) {
                return result.then(resolvedValue => {
                    const asyncDuration = performance.now() - start;
                    if (asyncDuration > threshold) {
                        console.log(`[MEASURE] ${propertyKey} (async) took ${asyncDuration.toFixed(2)}ms`);
                    }
                    return resolvedValue;
                });
            }
            
            return result;
        };

        // Add method to get stats
        target[`${propertyKey}Stats`] = () => ({
            calls: stats.calls,
            average: stats.calls > 0 ? stats.totalTime / stats.calls : 0,
            max: stats.maxTime,
            min: stats.minTime === Infinity ? 0 : stats.minTime,
            total: stats.totalTime
        });

        return descriptor;
    };
}

// Test class
class PerformanceTest {
    @measure(10)
    factorial(n: number): number {
        if (n <= 1) return 1;
        return n * this.factorial(n - 1);
    }

    @measure(100)
    async slowOperation(ms: number): Promise<string> {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(`Completed after ${ms}ms`);
            }, ms);
        });
    }

    @measure()
    quickAdd(a: number, b: number): number {
        return a + b;
    }
}

// Test
console.log("=== PERFORMANCE MEASUREMENT ===\n");

const perfTest = new PerformanceTest();

// Test sync methods
perfTest.factorial(10);
perfTest.factorial(15);
perfTest.factorial(20);
perfTest.quickAdd(5, 3);

// Get stats
console.log("\n=== STATISTICS ===");
console.log("factorial stats:", (perfTest as any).factorialStats());
console.log("quickAdd stats:", (perfTest as any).quickAddStats());

// Test async
perfTest.slowOperation(50);
perfTest.slowOperation(150);
perfTest.slowOperation(200).then(() => {
    console.log("\nslowOperation stats:", (perfTest as any).slowOperationStats());
});
```

## Solution 5: Caching/Memoize Decorator

```typescript
// Cache entry interface
interface CacheEntry<T> {
    value: T;
    timestamp: number;
    hits: number;
}

// Memoize decorator
function memoize(options: {
    maxSize?: number;
    ttl?: number;
} = {}) {
    return function(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        const cache = new Map<string, CacheEntry<any>>();
        const stats = { hits: 0, misses: 0, evictions: 0 };

        descriptor.value = function(...args: any[]) {
            const cacheKey = JSON.stringify(args);
            const now = Date.now();

            // Check cache
            if (cache.has(cacheKey)) {
                const entry = cache.get(cacheKey)!;
                
                // Check TTL
                if (!options.ttl || now - entry.timestamp < options.ttl) {
                    stats.hits++;
                    entry.hits++;
                    console.log(`[CACHE HIT] ${propertyKey}${cacheKey} (hits: ${entry.hits})`);
                    return entry.value;
                } else {
                    // TTL expired
                    cache.delete(cacheKey);
                    stats.evictions++;
                    console.log(`[CACHE EXPIRED] ${propertyKey}${cacheKey}`);
                }
            }

            // Cache miss
            stats.misses++;
            console.log(`[CACHE MISS] ${propertyKey}${cacheKey}`);

            const result = originalMethod.apply(this, args);

            // Handle async
            if (result instanceof Promise) {
                return result.then(resolvedValue => {
                    // Store in cache
                    cache.set(cacheKey, {
                        value: resolvedValue,
                        timestamp: Date.now(),
                        hits: 0
                    });

                    // Enforce max size
                    if (options.maxSize && cache.size > options.maxSize) {
                        // Remove least used
                        let leastUsedKey: string | null = null;
                        let leastHits = Infinity;

                        for (const [key, entry] of cache.entries()) {
                            if (entry.hits < leastHits) {
                                leastHits = entry.hits;
                                leastUsedKey = key;
                            }
                        }

                        if (leastUsedKey) {
                            cache.delete(leastUsedKey);
                            stats.evictions++;
                            console.log(`[CACHE EVICT] ${leastUsedKey} (hits: ${leastHits})`);
                        }
                    }

                    return resolvedValue;
                });
            }

            // Sync result
            cache.set(cacheKey, {
                value: result,
                timestamp: Date.now(),
                hits: 0
            });

            return result;
        };

        // Add stats method
        target[`${propertyKey}CacheStats`] = () => ({
            ...stats,
            size: cache.size,
            hitRate: stats.hits / (stats.hits + stats.misses) || 0
        });

        // Add clear cache method
        target[`clear${propertyKey}Cache`] = () => {
            cache.clear();
            console.log(`[CACHE CLEAR] ${propertyKey} cache cleared`);
        };

        return descriptor;
    };
}

// Test class
class Fibonacci {
    @memoize({ maxSize: 10, ttl: 5000 })
    calculate(n: number): number {
        console.log(`  Computing fibonacci(${n})...`);
        if (n <= 1) return n;
        return this.calculate(n - 1) + this.calculate(n - 2);
    }
}

class DataFetcher {
    @memoize({ ttl: 2000 })
    async fetchData(id: number): Promise<any> {
        console.log(`  Fetching data for id ${id}...`);
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({ id, data: `Data for ${id}` });
            }, 1000);
        });
    }
}

// Test
console.log("=== MEMOIZE DECORATOR ===\n");

const fib = new Fibonacci();
console.log("First call:");
console.log(`fib(10) = ${fib.calculate(10)}`);

console.log("\nSecond call (should be cached):");
console.log(`fib(10) = ${fib.calculate(10)}`);

console.log("\nCache stats:", (fib as any).calculateCacheStats());

console.log("\nTesting TTL...");
console.log("Waiting 6 seconds...");
setTimeout(() => {
    console.log("\nAfter TTL expired:");
    console.log(`fib(10) = ${fib.calculate(10)}`);
    console.log("New stats:", (fib as any).calculateCacheStats());
}, 6000);

// Test async
const fetcher = new DataFetcher();
fetcher.fetchData(1).then(() => {
    console.log("\nSecond fetch (cached):");
    return fetcher.fetchData(1);
}).then(() => {
    console.log("Cache stats:", (fetcher as any).fetchDataCacheStats());
});
```

## Solution 6: Property Validation

```typescript
// Validation error class
class ValidationError extends Error {
    constructor(public property: string, public message: string) {
        super(`${property}: ${message}`);
        this.name = 'ValidationError';
    }
}

// Validation decorator factory
function createValidator(validator: (value: any) => boolean, message: string) {
    return function(target: any, propertyKey: string) {
        let value: any;

        const getter = function() {
            return value;
        };

        const setter = function(newVal: any) {
            if (!validator(newVal)) {
                throw new ValidationError(propertyKey, message);
            }
            value = newVal;
        };

        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}

// Specific validators
export const minLength = (length: number) => 
    createValidator(
        (v: string) => v && v.length >= length,
        `Must be at least ${length} characters`
    );

export const maxLength = (length: number) => 
    createValidator(
        (v: string) => !v || v.length <= length,
        `Must be at most ${length} characters`
    );

export const range = (min: number, max: number) => 
    createValidator(
        (v: number) => v >= min && v <= max,
        `Must be between ${min} and ${max}`
    );

export const email = createValidator(
    (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    'Invalid email format'
);

export const required = createValidator(
    (v: any) => v !== null && v !== undefined && v !== '',
    'Field is required'
);

export const pattern = (regex: RegExp, message: string) => 
    createValidator((v: string) => regex.test(v), message);

// Test class
class User {
    @required
    @minLength(3)
    @maxLength(50)
    name: string;

    @range(0, 150)
    age: number;

    @email
    email: string;

    @pattern(/^[A-Z][a-z]+$/, 'Must start with capital letter')
    city: string;

    constructor(name: string, age: number, email: string, city: string) {
        this.name = name;
        this.age = age;
        this.email = email;
        this.city = city;
    }
}

// Test validation
console.log("=== PROPERTY VALIDATION ===\n");

function testUser(name: string, age: number, email: string, city: string) {
    try {
        const user = new User(name, age, email, city);
        console.log("✅ Valid user:", { name: user.name, age: user.age, email: user.email, city: user.city });
    } catch (error) {
        if (error instanceof ValidationError) {
            console.log(`❌ Validation error: ${error.message}`);
        } else {
            console.log(`❌ Error:`, error);
        }
    }
}

console.log("Testing valid user:");
testUser("Alice", 25, "alice@email.com", "London");

console.log("\nTesting invalid name (too short):");
testUser("Al", 25, "alice@email.com", "London");

console.log("\nTesting invalid age:");
testUser("Alice", 200, "alice@email.com", "London");

console.log("\nTesting invalid email:");
testUser("Alice", 25, "invalid-email", "London");

console.log("\nTesting invalid city:");
testUser("Alice", 25, "alice@email.com", "london");
```

## Solution 7: Authorization Decorator


```typescript

// Authorization decorator
type UserRole = 'admin' | 'moderator' | 'user' | 'guest';

interface User {
    role: UserRole;
    username: string;
}

// Authorization error
class AuthorizationError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'AuthorizationError';
    }
}

// Authorization decorator factory
function authorize(roles: UserRole | UserRole[]) {
    const allowedRoles = Array.isArray(roles) ? roles : [roles];
    
    return function(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        const auditLog: Array<{ timestamp: Date; user: string; success: boolean }> = [];

        descriptor.value = function(...args: any[]) {
            const user = this.currentUser as User;
            
            if (!user) {
                auditLog.push({
                    timestamp: new Date(),
                    user: 'unknown',
                    success: false
                });
                throw new AuthorizationError('No user authenticated');
            }

            const hasAccess = allowedRoles.includes(user.role);
            
            auditLog.push({
                timestamp: new Date(),
                user: user.username,
                success: hasAccess
            });

            if (!hasAccess) {
                console.log(`[AUDIT] User ${user.username} (${user.role}) attempted to access ${propertyKey}`);
                throw new AuthorizationError(
                    `User role '${user.role}' not authorized. Required: ${allowedRoles.join(' or ')}`
                );
            }

            console.log(`[AUTHORIZE] User ${user.username} (${user.role}) accessing ${propertyKey}`);
            return originalMethod.apply(this, args);
        };

        // Add method to get audit log
        target[`${propertyKey}AuditLog`] = () => [...auditLog];

        return descriptor;
    };
}

// Test class
class AdminPanel {
    currentUser: User;

    constructor(user: User) {
        this.currentUser = user;
    }

    @authorize('admin')
    deleteUser(userId: string): string {
        return `User ${userId} deleted successfully`;
    }

    @authorize(['admin', 'moderator'])
    editPost(postId: string): string {
        return `Post ${postId} edited successfully`;
    }

    @authorize(['admin', 'moderator', 'user'])
    viewContent(contentId: string): string {
        return `Viewing content ${contentId}`;
    }
}

// Test
console.log("=== AUTHORIZATION DECORATOR ===\n");

// Test with different users
const adminUser: User = { username: 'admin1', role: 'admin' };
const moderatorUser: User = { username: 'mod1', role: 'moderator' };
const regularUser: User = { username: 'user1', role: 'user' };
const guestUser: User = { username: 'guest1', role: 'guest' };

function testAccess(panel: AdminPanel, operation: string, ...args: any[]) {
    try {
        console.log(`\n${panel.currentUser.role.toUpperCase()} trying to ${operation}:`);
        let result: any;
        
        switch (operation) {
            case 'deleteUser':
                result = panel.deleteUser(args[0]);
                break;
            case 'editPost':
                result = panel.editPost(args[0]);
                break;
            case 'viewContent':
                result = panel.viewContent(args[0]);
                break;
        }
        
        console.log(`  ✅ Success: ${result}`);
    } catch (error) {
        if (error instanceof AuthorizationError) {
            console.log(`  ❌ Failed: ${error.message}`);
        }
    }
}

// Test admin
const adminPanel = new AdminPanel(adminUser);
testAccess(adminPanel, 'deleteUser', '123');
testAccess(adminPanel, 'editPost', '456');
testAccess(adminPanel, 'viewContent', '789');

// Test moderator
const modPanel = new AdminPanel(moderatorUser);
testAccess(modPanel, 'deleteUser', '123');
testAccess(modPanel, 'editPost', '456');
testAccess(modPanel, 'viewContent', '789');

// Test regular user
const userPanel = new AdminPanel(regularUser);
testAccess(userPanel, 'deleteUser', '123');
testAccess(userPanel, 'editPost', '456');
testAccess(userPanel, 'viewContent', '789');

// Test guest
const guestPanel = new AdminPanel(guestUser);
testAccess(guestPanel, 'deleteUser', '123');
testAccess(guestPanel, 'editPost', '456');
testAccess(guestPanel, 'viewContent', '789');

// View audit logs
console.log("\n=== AUDIT LOGS ===");
console.log("Delete user attempts:", (adminPanel as any).deleteUserAuditLog());
```


## Solution 8: Retry Decorator

```typescript

// Retry decorator options
interface RetryOptions {
    maxAttempts: number;
    delay: number;
    backoff?: 'linear' | 'exponential';
    retryIf?: (error: any) => boolean;
    onRetry?: (attempt: number, error: any, delay: number) => void;
}

// Retry decorator
function retry(options: RetryOptions) {
    return function(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;

        descriptor.value = async function(...args: any[]) {
            let lastError: Error;
            let attempt = 1;

            while (attempt <= options.maxAttempts) {
                try {
                    console.log(`\n[RETRY] Attempt ${attempt}/${options.maxAttempts}`);
                    const result = await originalMethod.apply(this, args);
                    console.log(`[RETRY] Success on attempt ${attempt}`);
                    return result;
                } catch (error) {
                    lastError = error as Error;
                    
                    // Check if we should retry this error
                    if (options.retryIf && !options.retryIf(error)) {
                        console.log(`[RETRY] Non-retryable error: ${error}`);
                        throw error;
                    }

                    if (attempt < options.maxAttempts) {
                        // Calculate delay
                        let delay = options.delay;
                        if (options.backoff === 'exponential') {
                            delay = options.delay * Math.pow(2, attempt - 1);
                        }

                        if (options.onRetry) {
                            options.onRetry(attempt, error, delay);
                        } else {
                            console.log(`[RETRY] Attempt ${attempt} failed: ${error.message}`);
                            console.log(`[RETRY] Retrying in ${delay}ms...`);
                        }

                        await new Promise(resolve => setTimeout(resolve, delay));
                    }
                    attempt++;
                }
            }

            throw lastError!;
        };

        return descriptor;
    };
}

// Test class
class UnreliableService {
    private failureCount: number = 0;

    @retry({
        maxAttempts: 3,
        delay: 1000,
        backoff: 'exponential',
        retryIf: (error) => error.message.includes('timeout') || error.message.includes('network')
    })
    async fetchData(url: string): Promise<any> {
        this.failureCount++;
        
        // Simulate failures
        if (this.failureCount <= 2) {
            throw new Error('network timeout');
        }
        
        return { data: `Success from ${url}` };
    }

    @retry({
        maxAttempts: 5,
        delay: 500,
        onRetry: (attempt, error, delay) => {
            console.log(`  ⚠️ Custom retry handler: Attempt ${attempt} failed, waiting ${delay}ms`);
        }
    })
    async processPayment(amount: number): Promise<string> {
        if (Math.random() < 0.7) { // 70% failure rate
            throw new Error('Payment processing failed');
        }
        return `Payment of $${amount} processed`;
    }
}

// Test
console.log("=== RETRY DECORATOR ===\n");

const service = new UnreliableService();

// Test with automatic retry
console.log("Testing fetchData (should succeed after retries):");
service.fetchData("api/users")
    .then(result => console.log("✅ Final result:", result))
    .catch(error => console.log("❌ Final error:", error.message));

// Test with custom retry handler
console.log("\nTesting processPayment (with custom handler):");
setTimeout(() => {
    service.processPayment(100)
        .then(result => console.log("✅ Payment result:", result))
        .catch(error => console.log("❌ Payment error:", error.message));
}, 3000);
```


## Solution 9: Deprecated Decorator

```typescript

// Deprecated decorator options
interface DeprecatedOptions {
    message?: string;
    alternative?: string;
    throwAfter?: number;
    logToConsole?: boolean;
}

// Deprecated decorator
function deprecated(options: DeprecatedOptions = {}) {
    return function(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        const warningCount = new Map<string, number>();

        descriptor.value = function(...args: any[]) {
            const key = `${this.constructor.name}.${propertyKey}`;
            const count = (warningCount.get(key) || 0) + 1;
            warningCount.set(key, count);

            // Check if should throw
            if (options.throwAfter && count >= options.throwAfter) {
                throw new Error(
                    `Deprecated method ${propertyKey} called ${count} times (limit: ${options.throwAfter})`
                );
            }

            // Build warning message
            let message = `[DEPRECATED] ${propertyKey} is deprecated`;
            if (options.message) {
                message += `: ${options.message}`;
            }
            if (options.alternative) {
                message += ` Use ${options.alternative} instead.`;
            }
            message += ` (called ${count} time${count === 1 ? '' : 's'})`;

            // Log warning
            if (options.logToConsole !== false) {
                console.warn(`⚠️  ${message}`);
            }

            return originalMethod.apply(this, args);
        };

        return descriptor;
    };
}

// Test class
class LegacyAPI {
    @deprecated({ message: 'This method is outdated', alternative: 'newMethod()' })
    oldMethod(name: string): string {
        return `Hello ${name} from old method`;
    }

    newMethod(name: string): string {
        return `Hello ${name} from new method`;
    }

    @deprecated({ 
        throwAfter: 3,
        message: 'This will be removed soon',
        alternative: 'modernAPI()'
    })
    legacyAPI(): string {
        return 'Legacy API result';
    }

    @deprecated({ logToConsole: false })
    silentDeprecated(): string {
        return 'This warning is silent';
    }
}

// Test
console.log("=== DEPRECATED DECORATOR ===\n");

const api = new LegacyAPI();

console.log("Calling deprecated methods:");
api.oldMethod("Alice");
api.oldMethod("Bob");

console.log("\nCalling with alternative:");
console.log("Result:", api.oldMethod("Charlie"));

console.log("\nTesting throwAfter:");
try {
    api.legacyAPI();
    api.legacyAPI();
    api.legacyAPI();
    api.legacyAPI(); // Should throw
} catch (error) {
    console.log("❌ Error caught:", (error as Error).message);
}

console.log("\nSilent deprecated (no warning):");
console.log(api.silentDeprecated());

// Track usage statistics
const usageStats = new Map<string, number>();

// Enhanced version with tracking
function deprecatedWithTracking(options: DeprecatedOptions = {}) {
    return function(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            const key = `${this.constructor.name}.${propertyKey}`;
            usageStats.set(key, (usageStats.get(key) || 0) + 1);

            // Original warning logic here...
            
            return originalMethod.apply(this, args);
        };

        return descriptor;
    };
}

console.log("\n=== USAGE STATISTICS ===");
console.log("Deprecated methods usage:", Object.fromEntries(usageStats));
```

## Solution 10: Throttle/Debounce Decorator


```typescript

// Throttle decorator
function throttle(ms: number) {
    return function(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        let lastCall = 0;
        let timeout: any;

        descriptor.value = function(...args: any[]) {
            const now = Date.now();
            const remaining = ms - (now - lastCall);

            if (remaining <= 0) {
                // Can call now
                if (timeout) {
                    clearTimeout(timeout);
                    timeout = null;
                }
                lastCall = now;
                return originalMethod.apply(this, args);
            } else {
                // Schedule for later
                if (!timeout) {
                    timeout = setTimeout(() => {
                        lastCall = Date.now();
                        timeout = null;
                        originalMethod.apply(this, args);
                    }, remaining);
                }
            }
        };

        return descriptor;
    };
}

// Debounce decorator
function debounce(ms: number) {
    return function(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        let timeout: any;

        descriptor.value = function(...args: any[]) {
            clearTimeout(timeout);
            
            return new Promise((resolve) => {
                timeout = setTimeout(() => {
                    const result = originalMethod.apply(this, args);
                    resolve(result);
                }, ms);
            });
        };

        return descriptor;
    };
}

// Test class
class SearchService {
    private callCount = 0;

    @debounce(300)
    async search(query: string): Promise<string[]> {
        this.callCount++;
        console.log(`  🔍 Executing search for "${query}" (call #${this.callCount})`);
        
        // Simulate API call
        return new Promise(resolve => {
            setTimeout(() => {
                resolve([`Result 1 for ${query}`, `Result 2 for ${query}`]);
            }, 500);
        });
    }

    @throttle(1000)
    onScroll(position: number): void {
        console.log(`  📜 Scroll at position ${position}`);
    }
}

// Test debounce
console.log("=== DEBOUNCE DECORATOR ===\n");

const search = new SearchService();

console.log("Typing 'hello' rapidly:");
search.search("h");
search.search("he");
search.search("hel");
search.search("hell");
search.search("hello").then(results => {
    console.log("  ✅ Final results:", results);
    console.log(`  Total API calls: ${(search as any).callCount}`); // Should be 1
});

// Test throttle
console.log("\n=== THROTTLE DECORATOR ===\n");

const scroll = new SearchService();

console.log("Simulating rapid scroll events:");
let scrollCount = 0;
const interval = setInterval(() => {
    scrollCount++;
    scroll.onScroll(scrollCount * 10);
    
    if (scrollCount >= 10) {
        clearInterval(interval);
    }
}, 200); // 5 events per second, throttled to 1 per second

// Advanced: Leading/trailing options
function throttleAdvanced(ms: number, options: { leading?: boolean; trailing?: boolean } = {}) {
    const { leading = true, trailing = true } = options;
    
    return function(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        let lastCall = 0;
        let timeout: any;
        let lastArgs: any[];
        let lastContext: any;

        descriptor.value = function(...args: any[]) {
            const now = Date.now();
            lastArgs = args;
            lastContext = this;

            if (leading && now - lastCall >= ms) {
                // Leading call
                lastCall = now;
                return originalMethod.apply(this, args);
            }

            if (trailing && !timeout) {
                // Schedule trailing call
                timeout = setTimeout(() => {
                    lastCall = Date.now();
                    timeout = null;
                    originalMethod.apply(lastContext, lastArgs);
                }, ms);
            }
        };

        return descriptor;
    };
}
```

## Solution 11: Singleton Decorator

```typescript

// Singleton decorator
function singleton<T extends { new (...args: any[]): {} }>(constructor: T) {
    let instance: InstanceType<T>;

    // Modify the class
    const newClass: any = function(...args: any[]) {
        if (!instance) {
            console.log(`[SINGLETON] Creating first instance of ${constructor.name}`);
            instance = new constructor(...args);
        } else {
            console.log(`[SINGLETON] Returning existing instance of ${constructor.name}`);
        }
        return instance;
    };

    // Copy prototype
    newClass.prototype = constructor.prototype;

    // Add static methods
    newClass.getInstance = function(...args: any[]): InstanceType<T> {
        if (!instance) {
            instance = new constructor(...args);
        }
        return instance;
    };

    newClass.resetInstance = function() {
        instance = undefined as any;
        console.log(`[SINGLETON] Instance reset for ${constructor.name}`);
    };

    newClass.hasInstance = function(): boolean {
        return !!instance;
    };

    // Prevent direct instantiation
    Object.defineProperty(newClass, 'name', { value: constructor.name });

    return newClass as T & {
        getInstance(...args: any[]): InstanceType<T>;
        resetInstance(): void;
        hasInstance(): boolean;
    };
}

// Test class
@singleton
class DatabaseConnection {
    private id: string;
    
    constructor(public host: string, public port: number) {
        this.id = Math.random().toString(36).substring(7);
        console.log(`  🔌 New database connection ${this.id} to ${host}:${port}`);
    }

    query(sql: string): string {
        return `[Connection ${this.id}] Executing: ${sql}`;
    }

    getConnectionId(): string {
        return this.id;
    }
}

// Test
console.log("=== SINGLETON DECORATOR ===\n");

// Try direct instantiation (will always return same instance)
console.log("Creating first instance:");
const db1 = new (DatabaseConnection as any)("localhost", 5432);
console.log("db1 connection ID:", (db1 as any).getConnectionId());

console.log("\nCreating second instance (should reuse):");
const db2 = new (DatabaseConnection as any)("remotehost", 3306);
console.log("db2 connection ID:", (db2 as any).getConnectionId());

console.log(`\ndb1 === db2: ${db1 === db2}`);

// Use getInstance method
console.log("\nUsing getInstance():");
const db3 = (DatabaseConnection as any).getInstance("anotherhost", 27017);
console.log("db3 connection ID:", (db3 as any).getConnectionId());
console.log(`db1 === db3: ${db1 === db3}`);

console.log(`\nHas instance: ${(DatabaseConnection as any).hasInstance()}`);

// Reset instance
console.log("\nResetting instance:");
(DatabaseConnection as any).resetInstance();

console.log(`Has instance after reset: ${(DatabaseConnection as any).hasInstance()}`);

console.log("\nCreating new instance after reset:");
const db4 = (DatabaseConnection as any).getInstance("newhost", 8080);
console.log("db4 connection ID:", (db4 as any).getConnectionId());
console.log(`db1 === db4: ${db1 === db4}`); // false

// Thread-safe version with lazy initialization
function singletonThreadSafe<T extends { new (...args: any[]): {} }>(constructor: T) {
    let instance: InstanceType<T>;
    let creating = false;
    const pending: Array<() => void> = [];

    const newClass: any = function(...args: any[]) {
        if (instance) return instance;

        if (creating) {
            // Wait for instance to be created
            return new Promise(resolve => {
                pending.push(() => resolve(instance));
            });
        }

        creating = true;
        instance = new constructor(...args);
        creating = false;
        
        // Resolve pending promises
        pending.forEach(resolve => resolve(instance));
        pending.length = 0;

        return instance;
    };

    newClass.prototype = constructor.prototype;
    return newClass;
}
```

## Solution 12: Serialization Decorator

```typescript

import 'reflect-metadata';

// Serialization metadata keys
const EXCLUDE_KEY = Symbol('serialize:exclude');
const RENAME_KEY = Symbol('serialize:rename');
const TRANSFORM_KEY = Symbol('serialize:transform');

// Decorators
function serializable() {
    return function<T extends { new (...args: any[]): {} }>(constructor: T) {
        // Add toJSON method
        constructor.prototype.toJSON = function() {
            const result: any = {};
            const properties = Object.getOwnPropertyNames(this);

            for (const prop of properties) {
                // Check if excluded
                if (Reflect.getMetadata(EXCLUDE_KEY, this, prop)) {
                    continue;
                }

                // Get value
                let value = this[prop];

                // Apply transform
                const transform = Reflect.getMetadata(TRANSFORM_KEY, this, prop);
                if (transform) {
                    value = transform(value);
                }

                // Get renamed key
                const newName = Reflect.getMetadata(RENAME_KEY, this, prop);
                const key = newName || prop;

                result[key] = value;
            }

            return result;
        };

        // Add fromJSON static method
        (constructor as any).fromJSON = function(json: string | object) {
            const data = typeof json === 'string' ? JSON.parse(json) : json;
            const instance = new constructor();

            for (const [key, value] of Object.entries(data)) {
                // Find original property name if renamed
                let propName = key;
                // This would need reverse mapping - simplified version
                instance[propName] = value;
            }

            return instance;
        };
    };
}

function exclude() {
    return function(target: any, propertyKey: string) {
        Reflect.defineMetadata(EXCLUDE_KEY, true, target, propertyKey);
    };
}

function rename(newName: string) {
    return function(target: any, propertyKey: string) {
        Reflect.defineMetadata(RENAME_KEY, newName, target, propertyKey);
    };
}

function transform(fn: (value: any) => any) {
    return function(target: any, propertyKey: string) {
        Reflect.defineMetadata(TRANSFORM_KEY, fn, target, propertyKey);
    };
}

// Test class
@serializable()
class User {
    name: string;
    
    @exclude()
    password: string;
    
    @rename('date_of_birth')
    dob: Date;
    
    @transform((v) => v.toUpperCase())
    role: string;

    @transform((v) => v ? v.filter(Boolean) : [])
    tags: string[];

    constructor(name?: string, password?: string, dob?: Date, role?: string, tags?: string[]) {
        this.name = name || '';
        this.password = password || '';
        this.dob = dob || new Date();
        this.role = role || '';
        this.tags = tags || [];
    }
}

// Test
console.log("=== SERIALIZATION DECORATOR ===\n");

const user = new User(
    "Alice",
    "secret123",
    new Date('1990-01-01'),
    "admin",
    ["typescript", "", "decorators", null]
);

console.log("Original user object:", user);

const json = user.toJSON();
console.log("\nSerialized JSON:", json);

const jsonString = JSON.stringify(json, null, 2);
console.log("\nJSON string:", jsonString);

// Test deserialization
const parsed = User.fromJSON(json);
console.log("\nDeserialized object:", parsed);

// Test with nested objects
@serializable()
class Address {
    street: string;
    city: string;
    
    @rename('postal_code')
    zipCode: string;

    constructor(street?: string, city?: string, zipCode?: string) {
        this.street = street || '';
        this.city = city || '';
        this.zipCode = zipCode || '';
    }
}

@serializable()
class Employee {
    name: string;
    
    @exclude()
    ssn: string;
    
    @transform((addr) => addr.toJSON())
    address: Address;

    constructor(name?: string, ssn?: string, address?: Address) {
        this.name = name || '';
        this.ssn = ssn || '';
        this.address = address || new Address();
    }
}

console.log("\n=== NESTED SERIALIZATION ===");
const address = new Address("123 Main St", "New York", "10001");
const employee = new Employee("Bob", "123-45-6789", address);

console.log("Employee JSON:", employee.toJSON());
```

## Solution 13: Event Emitter Decorator

```typescript

// Event types
type EventHandler = (...args: any[]) => void;
type EventMap = Record<string, EventHandler[]>;

// Event emitter decorator
function eventEmitter() {
    return function<T extends { new (...args: any[]): {} }>(constructor: T) {
        return class extends constructor {
            private _events: EventMap = {};
            private _eventHistory: Array<{ event: string; args: any[]; timestamp: Date }> = [];

            // Add event methods
            on(event: string, handler: EventHandler): void {
                if (!this._events[event]) {
                    this._events[event] = [];
                }
                this._events[event].push(handler);
                console.log(`[EVENT] Listener added for '${event}'`);
            }

            off(event: string, handler: EventHandler): void {
                if (!this._events[event]) return;
                this._events[event] = this._events[event].filter(h => h !== handler);
                console.log(`[EVENT] Listener removed for '${event}'`);
            }

            emit(event: string, ...args: any[]): void {
                console.log(`\n[EVENT] Emitting '${event}'`, args);

                // Record history
                this._eventHistory.push({
                    event,
                    args,
                    timestamp: new Date()
                });

                // Call handlers
                const handlers = this._events[event] || [];
                handlers.forEach(handler => {
                    try {
                        handler(...args);
                    } catch (error) {
                        console.error(`[EVENT] Error in handler for '${event}':`, error);
                    }
                });

                // Call wildcard handlers
                const wildcardHandlers = this._events['*'] || [];
                wildcardHandlers.forEach(handler => {
                    try {
                        handler(event, ...args);
                    } catch (error) {
                        console.error(`[EVENT] Error in wildcard handler:`, error);
                    }
                });
            }

            once(event: string, handler: EventHandler): void {
                const onceHandler = (...args: any[]) => {
                    this.off(event, onceHandler);
                    handler(...args);
                };
                this.on(event, onceHandler);
            }

            getEventHistory(): typeof this._eventHistory {
                return [...this._eventHistory];
            }

            listenerCount(event: string): number {
                return (this._events[event] || []).length;
            }

            removeAllListeners(event?: string): void {
                if (event) {
                    delete this._events[event];
                    console.log(`[EVENT] All listeners removed for '${event}'`);
                } else {
                    this._events = {};
                    console.log(`[EVENT] All listeners removed`);
                }
            }
        };
    };
}

// Decorator to mark methods as event handlers
function on(eventName: string) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        
        // Store metadata
        Reflect.defineMetadata('event:handler', eventName, target, propertyKey);

        // Auto-register in constructor
        const constructor = target.constructor;
        const originalConstructor = constructor;

        const newConstructor: any = function(...args: any[]) {
            const instance = new originalConstructor(...args);
            
            // Auto-register if instance has event methods
            if (instance.on) {
                instance.on(eventName, originalMethod.bind(instance));
                console.log(`[AUTO] Registered ${propertyKey} for '${eventName}'`);
            }
            
            return instance;
        };

        newConstructor.prototype = originalConstructor.prototype;
        return newConstructor;
    };
}

// Test class
@eventEmitter()
class UserService {
    constructor(public name: string) {}

    @on('user:created')
    handleUserCreated(user: any) {
        console.log(`  👤 Handler: New user created: ${user.name}`);
    }

    @on('user:updated')
    handleUserUpdated(user: any) {
        console.log(`  📝 Handler: User updated: ${user.name}`);
    }

    createUser(name: string) {
        const user = { id: Date.now(), name };
        console.log(`\nCreating user: ${name}`);
        this.emit('user:created', user);
        return user;
    }

    updateUser(id: number, name: string) {
        const user = { id, name };
        console.log(`\nUpdating user: ${name}`);
        this.emit('user:updated', user);
        return user;
    }
}

// Test
console.log("=== EVENT EMITTER DECORATOR ===\n");

const service = new UserService("UserService");

// Add external handlers
service.on('user:created', (user) => {
    console.log(`  📧 External: Sending welcome email to ${user.name}`);
});

service.on('*', (event, data) => {
    console.log(`  🔍 Wildcard: Event '${event}' with data:`, data);
});

// Test events
service.createUser('Alice');
service.createUser('Bob');
service.updateUser(1, 'Alice Smith');

// Once handler
service.once('user:created', (user) => {
    console.log(`  🔂 Once handler: This will only run once for ${user.name}`);
});

service.createUser('Charlie');
service.createUser('Diana'); // Once handler won't run

// Check listener counts
console.log("\n=== LISTENER STATS ===");
console.log(`user:created listeners: ${service.listenerCount('user:created')}`);
console.log(`user:updated listeners: ${service.listenerCount('user:updated')}`);
console.log(`wildcard listeners: ${service.listenerCount('*')}`);

// View history
console.log("\n=== EVENT HISTORY ===");
service.getEventHistory().forEach(entry => {
    console.log(`  ${entry.timestamp.toLocaleTimeString()}: ${entry.event}`);
});
```

## Solution 14: Dependency Injection Container

```typescript

// Token types
type Token = string | symbol | { new (...args: any[]): any };
type Lifetime = 'singleton' | 'transient' | 'scoped';

// Service registration
interface ServiceRegistration<T = any> {
    token: Token;
    implementation: { new (...args: any[]): T };
    lifetime: Lifetime;
    dependencies?: Token[];
}

// Dependency injection container
class Container {
    private services: Map<Token, ServiceRegistration> = new Map();
    private instances: Map<Token, any> = new Map();
    private scopedInstances: Map<string, Map<Token, any>> = new Map();

    // Register a service
    register<T>(token: Token, implementation: { new (...args: any[]): T }, lifetime: Lifetime = 'transient'): void {
        this.services.set(token, {
            token,
            implementation,
            lifetime,
            dependencies: this.getDependencies(implementation)
        });
        console.log(`[DI] Registered ${String(token)} as ${lifetime}`);
    }

    // Resolve a service
    resolve<T>(token: Token, scopeId?: string): T {
        const registration = this.services.get(token);
        
        if (!registration) {
            throw new Error(`Service not registered: ${String(token)}`);
        }

        // Check lifetime
        if (registration.lifetime === 'singleton') {
            if (!this.instances.has(token)) {
                this.instances.set(token, this.createInstance(registration));
            }
            return this.instances.get(token);
        }

        if (registration.lifetime === 'scoped' && scopeId) {
            if (!this.scopedInstances.has(scopeId)) {
                this.scopedInstances.set(scopeId, new Map());
            }
            const scope = this.scopedInstances.get(scopeId)!;
            if (!scope.has(token)) {
                scope.set(token, this.createInstance(registration));
            }
            return scope.get(token);
        }

        // Transient - create new instance each time
        return this.createInstance(registration);
    }

    // Create instance with dependency resolution
    private createInstance(registration: ServiceRegistration): any {
        console.log(`[DI] Creating instance of ${String(registration.token)}`);
        
        const dependencies = registration.dependencies?.map(dep => 
            this.resolve(dep)
        ) || [];

        return new registration.implementation(...dependencies);
    }

    // Get constructor parameter types (simplified)
    private getDependencies(constructor: Function): Token[] {
        // In a real implementation, you'd use reflect-metadata
        // For demo purposes, return empty array
        return [];
    }

    // Clear scope
    clearScope(scopeId: string): void {
        this.scopedInstances.delete(scopeId);
    }

    // Reset container
    reset(): void {
        this.instances.clear();
        this.scopedInstances.clear();
    }
}

// Injectable decorator
function injectable(lifetime: Lifetime = 'transient') {
    return function<T extends { new (...args: any[]): {} }>(constructor: T) {
        // Register with container automatically
        // This would need a global container instance
        console.log(`[DECORATOR] @injectable(${lifetime}) applied to ${constructor.name}`);
        return constructor;
    };
}

// Inject decorator for parameters
function inject(token: Token) {
    return function(target: any, propertyKey: string | symbol, parameterIndex: number) {
        console.log(`[DECORATOR] @inject(${String(token)}) on parameter ${parameterIndex}`);
        // Store metadata for DI container
        Reflect.defineMetadata(`inject:${parameterIndex}`, token, target);
    };
}

// Test classes
@injectable('singleton')
class Logger {
    log(message: string): void {
        console.log(`[LOG] ${message}`);
    }
}

@injectable('transient')
class Database {
    constructor(private logger: Logger) {}

    query(sql: string): void {
        this.logger.log(`Executing query: ${sql}`);
        console.log(`[DB] Running ${sql}`);
    }
}

@injectable('scoped')
class UserService {
    constructor(
        private db: Database,
        @inject('Logger') private logger: Logger
    ) {}

    getUsers(): string[] {
        this.logger.log('Fetching users...');
        this.db.query('SELECT * FROM users');
        return ['Alice', 'Bob'];
    }
}

// Test
console.log("=== DEPENDENCY INJECTION CONTAINER ===\n");

const container = new Container();

// Register services
container.register('Logger', Logger, 'singleton');
container.register('Database', Database, 'transient');
container.register('UserService', UserService, 'scoped');

// Resolve and use
console.log("\nFirst request (scope 1):");
const service1 = container.resolve<UserService>('UserService', 'scope1');
console.log(service1.getUsers());

console.log("\nSecond request (same scope):");
const service2 = container.resolve<UserService>('UserService', 'scope1');
console.log(`Same instance: ${service1 === service2}`); // true (scoped)

console.log("\nThird request (different scope):");
const service3 = container.resolve<UserService>('UserService', 'scope2');
console.log(`Same as scope1: ${service1 === service3}`); // false (different scope)

console.log("\nLogger (singleton):");
const logger1 = container.resolve<Logger>('Logger');
const logger2 = container.resolve<Logger>('Logger');
console.log(`Same logger instance: ${logger1 === logger2}`); // true

// Clear scope
console.log("\nClearing scope1...");
container.clearScope('scope1');

const service4 = container.resolve<UserService>('UserService', 'scope1');
console.log(`New instance after clear: ${service1 !== service4}`); // true
```

## Solution 15: Complete API Framework

```typescript
import 'reflect-metadata';

// ==============================================
// DECORATORS
// ==============================================

// Controller decorator
function controller(prefix: string = '') {
    return function<T extends { new (...args: any[]): {} }>(constructor: T) {
        Reflect.defineMetadata('controller:prefix', prefix, constructor);
        
        // Store routes metadata
        const routes = Reflect.getMetadata('controller:routes', constructor) || [];
        console.log(`[DECORATOR] @controller('${prefix}') applied to ${constructor.name} with ${routes.length} routes`);
        
        return constructor;
    };
}

// HTTP method decorators
function get(path: string = '') {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const routes = Reflect.getMetadata('controller:routes', target.constructor) || [];
        routes.push({ method: 'GET', path, handler: propertyKey });
        Reflect.defineMetadata('controller:routes', routes, target.constructor);
        
        // Store parameter metadata
        const paramTypes = Reflect.getMetadata('design:paramtypes', target, propertyKey) || [];
        const params = Reflect.getMetadata(`route:params:${propertyKey}`, target) || [];
        Reflect.defineMetadata(`route:metadata:${propertyKey}`, { paramTypes, params }, target);
    };
}

function post(path: string = '') {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const routes = Reflect.getMetadata('controller:routes', target.constructor) || [];
        routes.push({ method: 'POST', path, handler: propertyKey });
        Reflect.defineMetadata('controller:routes', routes, target.constructor);
    };
}

function put(path: string = '') {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const routes = Reflect.getMetadata('controller:routes', target.constructor) || [];
        routes.push({ method: 'PUT', path, handler: propertyKey });
        Reflect.defineMetadata('controller:routes', routes, target.constructor);
    };
}

function del(path: string = '') {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const routes = Reflect.getMetadata('controller:routes', target.constructor) || [];
        routes.push({ method: 'DELETE', path, handler: propertyKey });
        Reflect.defineMetadata('controller:routes', routes, target.constructor);
    };
}

// Parameter decorators
function param(name: string) {
    return function(target: any, propertyKey: string, parameterIndex: number) {
        const params = Reflect.getMetadata(`route:params:${propertyKey}`, target) || [];
        params.push({ type: 'param', name, index: parameterIndex });
        Reflect.defineMetadata(`route:params:${propertyKey}`, params, target);
    };
}

function query(name: string) {
    return function(target: any, propertyKey: string, parameterIndex: number) {
        const params = Reflect.getMetadata(`route:params:${propertyKey}`, target) || [];
        params.push({ type: 'query', name, index: parameterIndex });
        Reflect.defineMetadata(`route:params:${propertyKey}`, params, target);
    };
}

function body() {
    return function(target: any, propertyKey: string, parameterIndex: number) {
        const params = Reflect.getMetadata(`route:params:${propertyKey}`, target) || [];
        params.push({ type: 'body', index: parameterIndex });
        Reflect.defineMetadata(`route:params:${propertyKey}`, params, target);
    };
}

function headers() {
    return function(target: any, propertyKey: string, parameterIndex: number) {
        const params = Reflect.getMetadata(`route:params:${propertyKey}`, target) || [];
        params.push({ type: 'headers', index: parameterIndex });
        Reflect.defineMetadata(`route:params:${propertyKey}`, params, target);
    };
}

// Middleware decorator
function use(middleware: Function) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const middlewares = Reflect.getMetadata(`route:middleware:${propertyKey}`, target) || [];
        middlewares.push(middleware);
        Reflect.defineMetadata(`route:middleware:${propertyKey}`, middlewares, target);
    };
}

// ==============================================
// REQUEST/RESPONSE TYPES
// ==============================================

interface Request {
    params: Record<string, string>;
    query: Record<string, string>;
    body: any;
    headers: Record<string, string>;
    method: string;
    path: string;
}

interface Response {
    status(code: number): Response;
    json(data: any): void;
    send(data: any): void;
}

// ==============================================
// ROUTER
// ==============================================

class Router {
    private routes: Array<{
        method: string;
        path: string;
        handler: Function;
        controller: any;
        middlewares: Function[];
    }> = [];

    registerController(controllerClass: any) {
        const prefix = Reflect.getMetadata('controller:prefix', controllerClass) || '';
        const routes = Reflect.getMetadata('controller:routes', controllerClass) || [];
        
        routes.forEach((route: any) => {
            const fullPath = prefix + route.path;
            const middlewares = Reflect.getMetadata(`route:middleware:${route.handler}`, controllerClass.prototype) || [];
            
            this.routes.push({
                method: route.method,
                path: fullPath,
                handler: route.handler,
                controller: controllerClass,
                middlewares
            });
            
            console.log(`[ROUTE] ${route.method} ${fullPath} -> ${controllerClass.name}.${route.handler}()`);
        });
    }

    async handleRequest(req: Request, res: Response): Promise<void> {
        const route = this.routes.find(r => 
            r.method === req.method && this.matchPath(r.path, req.path)
        );

        if (!route) {
            res.status(404).json({ error: 'Not found' });
            return;
        }

        try {
            // Extract params
            const params = this.extractParams(route.path, req.path);
            req.params = params;

            // Create controller instance
            const controller = new route.controller();

            // Run middlewares
            for (const middleware of route.middlewares) {
                await new Promise((resolve, reject) => {
                    middleware(req, res, (err?: any) => {
                        if (err) reject(err);
                        else resolve(null);
                    });
                });
            }

            // Prepare arguments based on parameter decorators
            const args = this.prepareArguments(route.handler, controller, req);
            
            // Call handler
            const result = await controller[route.handler](...args);
            
            if (!res.headersSent) {
                res.json(result);
            }
        } catch (error) {
            console.error('Error handling request:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    private matchPath(routePath: string, requestPath: string): boolean {
        const routeParts = routePath.split('/');
        const requestParts = requestPath.split('/');
        
        if (routeParts.length !== requestParts.length) return false;
        
        for (let i = 0; i < routeParts.length; i++) {
            if (routeParts[i].startsWith(':')) continue;
            if (routeParts[i] !== requestParts[i]) return false;
        }
        
        return true;
    }

    private extractParams(routePath: string, requestPath: string): Record<string, string> {
        const params: Record<string, string> = {};
        const routeParts = routePath.split('/');
        const requestParts = requestPath.split('/');
        
        for (let i = 0; i < routeParts.length; i++) {
            if (routeParts[i].startsWith(':')) {
                const paramName = routeParts[i].substring(1);
                params[paramName] = requestParts[i];
            }
        }
        
        return params;
    }

    private prepareArguments(handler: string, controller: any, req: Request): any[] {
        const metadata = Reflect.getMetadata(`route:metadata:${handler}`, controller) || { params: [] };
        const args: any[] = [];

        metadata.params.forEach((param: any) => {
            switch (param.type) {
                case 'param':
                    args[param.index] = req.params[param.name];
                    break;
                case 'query':
                    args[param.index] = req.query[param.name];
                    break;
                case 'body':
                    args[param.index] = req.body;
                    break;
                case 'headers':
                    args[param.index] = req.headers;
                    break;
            }
        });

        return args;
    }
}

// ==============================================
// EXAMPLE CONTROLLER
// ==============================================

// Middleware
function authMiddleware(req: Request, res: Response, next: Function) {
    console.log('[MIDDLEWARE] Checking authentication...');
    const token = req.headers['authorization'];
    if (!token) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
    }
    next();
}

function loggerMiddleware(req: Request, res: Response, next: Function) {
    console.log(`[${req.method}] ${req.path}`);
    next();
}

// Controller
@controller('/api/users')
class UserController {
    private users = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' }
    ];

    @get('/')
    @use(loggerMiddleware)
    getAllUsers(
        @query('page') page: string = '1',
        @query('limit') limit: string = '10'
    ) {
        console.log(`  Getting users page ${page}, limit ${limit}`);
        return this.users;
    }

    @get('/:id')
    getUser(@param('id') id: string) {
        const user = this.users.find(u => u.id === parseInt(id));
        if (!user) {
            throw new Error('User not found');
        }
        return user;
    }

    @post('/')
    @use(authMiddleware)
    createUser(@body() userData: any) {
        const newUser = {
            id: this.users.length + 1,
            ...userData
        };
        this.users.push(newUser);
        return newUser;
    }

    @put('/:id')
    updateUser(
        @param('id') id: string,
        @body() userData: any
    ) {
        const index = this.users.findIndex(u => u.id === parseInt(id));
        if (index === -1) {
            throw new Error('User not found');
        }
        this.users[index] = { ...this.users[index], ...userData };
        return this.users[index];
    }

    @del('/:id')
    deleteUser(@param('id') id: string) {
        const index = this.users.findIndex(u => u.id === parseInt(id));
        if (index === -1) {
            throw new Error('User not found');
        }
        this.users.splice(index, 1);
        return { success: true };
    }
}

// ==============================================
// TEST
// ==============================================

console.log("=== COMPLETE API FRAMEWORK ===\n");

// Setup router
const router = new Router();
router.registerController(UserController);

// Simulate requests
async function runTests() {
    // Test GET all users
    console.log("\n1. GET /api/users?page=1&limit=10");
    await router.handleRequest(
        { method: 'GET', path: '/api/users', query: { page: '1', limit: '10' }, params: {}, body: null, headers: {} } as Request,
        createMockResponse()
    );

    // Test GET single user
    console.log("\n2. GET /api/users/1");
    await router.handleRequest(
        { method: 'GET', path: '/api/users/1', query: {}, params: {}, body: null, headers: {} } as Request,
        createMockResponse()
    );

    // Test POST with auth
    console.log("\n3. POST /api/users (with auth)");
    await router.handleRequest(
        { 
            method: 'POST', 
            path: '/api/users', 
            query: {}, 
            params: {}, 
            body: { name: 'Charlie' },
            headers: { authorization: 'Bearer token123' }
        } as Request,
        createMockResponse()
    );

    // Test POST without auth
    console.log("\n4. POST /api/users (without auth)");
    await router.handleRequest(
        { 
            method: 'POST', 
            path: '/api/users', 
            query: {}, 
            params: {}, 
            body: { name: 'Diana' },
            headers: {}
        } as Request,
        createMockResponse()
    );

    // Test PUT
    console.log("\n5. PUT /api/users/1");
    await router.handleRequest(
        { 
            method: 'PUT', 
            path: '/api/users/1', 
            query: {}, 
            params: {}, 
            body: { name: 'Alice Smith' },
            headers: { authorization: 'Bearer token123' }
        } as Request,
        createMockResponse()
    );

    // Test DELETE
    console.log("\n6. DELETE /api/users/2");
    await router.handleRequest(
        { 
            method: 'DELETE', 
            path: '/api/users/2', 
            query: {}, 
            params: {}, 
            body: null,
            headers: { authorization: 'Bearer token123' }
        } as Request,
        createMockResponse()
    );

    // Test 404
    console.log("\n7. GET /api/invalid");
    await router.handleRequest(
        { method: 'GET', path: '/api/invalid', query: {}, params: {}, body: null, headers: {} } as Request,
        createMockResponse()
    );
}

// Mock response helper
function createMockResponse(): Response {
    return {
        status(code: number) {
            console.log(`  Status: ${code}`);
            return this;
        },
        json(data: any) {
            console.log('  Response:', JSON.stringify(data, null, 2));
        },
        send(data: any) {
            console.log('  Response:', data);
        },
        headersSent: false
    } as Response;
}

// Run tests
runTests().catch(console.error);
```

