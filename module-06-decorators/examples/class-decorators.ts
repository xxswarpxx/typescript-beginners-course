/**
 * Module 06: Decorators
 * Example 1: Class Decorators
 */

// ==============================================
// 1. BASIC CLASS DECORATOR
// ==============================================

console.log("=".repeat(60));
console.log("BASIC CLASS DECORATOR");
console.log("=".repeat(60));

function sealed(constructor: Function) {
    console.log(`  [DECORATOR] Sealing class: ${constructor.name}`);
    Object.seal(constructor);
    Object.seal(constructor.prototype);
}

@sealed
class Animal {
    constructor(public name: string) {}

    makeSound(): string {
        return `${this.name} makes a sound`;
    }
}

console.log("Creating Animal instance...");
const animal = new Animal("Rex");
console.log(`  Animal: ${animal.makeSound()}`);

console.log(`  Is Animal sealed? ${Object.isSealed(Animal)}`);
console.log(`  Is Animal.prototype sealed? ${Object.isSealed(Animal.prototype)}`);


// ==============================================
// 2. CLASS DECORATOR FACTORY
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CLASS DECORATOR FACTORY");
console.log("=".repeat(60));

function withTemplate(template: string, hookId: string) {
    return function<T extends { new (...args: any[]): { name: string } }>(
        originalConstructor: T
    ) {
        return class extends originalConstructor {
            constructor(...args: any[]) {
                super(...args);

                console.log(`  [FACTORY] Template: ${template}`);
                console.log(`  [FACTORY] HookId: ${hookId}`);
                console.log(`  [FACTORY] Rendering template for ${this.name}`);

                const rendered = template.replace("{{name}}", this.name);
                console.log(`  [FACTORY] Rendered: ${rendered}`);
            }
        };
    };
}

@withTemplate("<h1>Hello {{name}}!</h1>", "app")
class User {
    constructor(public name: string) {}
}

console.log("Creating User instance...");
const user = new User("Alice");
console.log(`  User created with name: ${user.name}`);


// ==============================================
// 3. LOGGING CLASS DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("LOGGING CLASS DECORATOR");
console.log("=".repeat(60));

function logClass(message: string) {
    return function(constructor: Function) {
        console.log(`  [LOG] ${message} - ${constructor.name}`);
    };
}

@logClass("Initializing class")
class Person {
    constructor(public name: string, public age: number) {}
}

@logClass("Creating model")
class Car {
    constructor(public brand: string, public model: string) {}
}

console.log("Creating instances...");
const person = new Person("Bob", 25);
const car = new Car("Toyota", "Corolla");

console.log(`  Person: ${person.name}, ${person.age}`);
console.log(`  Car: ${car.brand} ${car.model}`);


// ==============================================
// 4. TIMESTAMP CLASS DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("TIMESTAMP CLASS DECORATOR");
console.log("=".repeat(60));

function timestamp<T extends { new (...args: any[]): {} }>(constructor: T) {
    return class extends constructor {
        createdAt = new Date();

        getAge(): number {
            return Date.now() - (this as any).createdAt.getTime();
        }
    };
}

@timestamp
class Document {
    constructor(public title: string, public content: string) {}

    getInfo(): string {
        return `${this.title}: ${this.content.substring(0, 20)}...`;
    }
}

console.log("Creating Document instance...");
const doc = new Document("Report", "This is the content of the report");

console.log(`  Document title: ${doc.title}`);
console.log(`  Created at: ${(doc as any).createdAt.toLocaleTimeString()}`);


// ==============================================
// 5. MULTIPLE CLASS DECORATORS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE CLASS DECORATORS");
console.log("=".repeat(60));

function first() {
    console.log("  first(): factory evaluated");
    return function(_: Function) {
        console.log("  first(): called");
    };
}

function second() {
    console.log("  second(): factory evaluated");
    return function(_: Function) {
        console.log("  second(): called");
    };
}

@first()
@second()
class Example {
    constructor() {
        console.log("  Example: constructor called");
    }
}

console.log("\nCreating Example instance...");
const example = new Example();
console.log(`  Example instance created:`, example);


// ==============================================
// 6. SINGLETON CLASS DECORATOR (FIXED)
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("SINGLETON CLASS DECORATOR");
console.log("=".repeat(60));

function singleton<T extends { new (...args: any[]): any }>(constructor: T): T {

    let instance!: InstanceType<T>;

    return new Proxy(constructor, {
        construct(target, args, newTarget) {

            if (!instance) {
                console.log(`  [SINGLETON] Creating first instance of ${target.name}`);
                instance = Reflect.construct(target, args, newTarget);
            } else {
                console.log(`  [SINGLETON] Returning existing instance`);
            }

            return instance;
        }
    });
}

@singleton
class Database {
    private connectionId: string;

    constructor(public host: string, public port: number) {
        this.connectionId = Math.random().toString(36).substring(7);
        console.log(`  🔌 Database connection ${this.connectionId} to ${host}:${port}`);
    }

    query(sql: string): string {
        return `[${this.connectionId}] Executing: ${sql}`;
    }
}

console.log("Creating first database instance:");
const db1 = new Database("localhost", 5432);

console.log("\nCreating second database instance:");
const db2 = new Database("remotehost", 3306);

console.log(`\ndb1 === db2: ${db1 === db2}`);
console.log(`db1.query(): ${db1.query("SELECT * FROM users")}`);
console.log(`db2.query(): ${db2.query("SELECT * FROM products")}`);


// ==============================================
// 7. CONFIGURABLE CLASS DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONFIGURABLE CLASS DECORATOR");
console.log("=".repeat(60));

interface ClassOptions {
    prefix?: string;
    logCreation?: boolean;
    freeze?: boolean;
}

function configure(options: ClassOptions = {}) {
    return function<T extends { new (...args: any[]): {} }>(constructor: T) {

        if (options.prefix) {
            const proto = constructor.prototype;

            Object.getOwnPropertyNames(proto).forEach(prop => {
                if (prop !== "constructor" && typeof (proto as any)[prop] === "function") {

                    const original = (proto as any)[prop];

                    (proto as any)[prop] = function(...args: any[]) {
                        console.log(`[${options.prefix}] Calling ${prop}`);
                        return original.apply(this, args);
                    };
                }
            });
        }

        if (options.logCreation) {
            console.log(`[CONFIGURE] Creating instance of ${constructor.name}`);
        }

        if (options.freeze) {
            return class extends constructor {
                constructor(...args: any[]) {
                    super(...args);
                    Object.freeze(this);
                }
            };
        }

        return constructor;
    };
}

@configure({ prefix: "API", logCreation: true })
class ApiService {

    getUsers() {
        return ["Alice", "Bob"];
    }

    getProducts() {
        return ["Laptop", "Phone"];
    }
}

@configure({ freeze: true })
class ImmutableConfig {
    constructor(public settings: any) {}
}

console.log("\nCreating ApiService...");
const api = new ApiService();

console.log(`  getUsers(): ${api.getUsers().join(", ")}`);
console.log(`  getProducts(): ${api.getProducts().join(", ")}`);

console.log("\nCreating ImmutableConfig...");
const config = new ImmutableConfig({ port: 3000 });

console.log(`  Config:`, config.settings);


// ==============================================
// 8. DEPENDENCY INJECTION CLASS DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("DEPENDENCY INJECTION CLASS DECORATOR");
console.log("=".repeat(60));

class Container {

    private static dependencies = new Map<string, any>();

    static register(token: string, implementation: any) {
        this.dependencies.set(token, implementation);
    }

    static resolve(token: string) {

        const implementation = this.dependencies.get(token);

        if (!implementation) {
            throw new Error(`No implementation registered for ${token}`);
        }

        return implementation;
    }
}

function inject(...tokens: string[]) {

    return function<T extends { new (...args: any[]): any }>(constructor: T) {

        return class extends constructor {

            constructor(...args: any[]) {

                const resolvedDeps = tokens.map(token => Container.resolve(token));

                super(...resolvedDeps, ...args);
            }
        };
    };
}

Container.register("logger", console);
Container.register("config", { apiUrl: "https://api.example.com" });

@inject("logger", "config")
class UserService {

    constructor(private logger: any, private config: any) {}

    getUsers() {

        this.logger.log("Fetching users from " + this.config.apiUrl);

        return ["Alice", "Bob"];
    }
}

console.log("\nCreating UserService with injected dependencies...");

const userService = new (UserService as any)();

console.log(`  Users: ${userService.getUsers().join(", ")}`);

export {};