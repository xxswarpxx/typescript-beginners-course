/**
 * Module 04: Classes and OOP
 * Example 1: Basic Classes
 */

// ==============================================
// 1. SIMPLE CLASS
// ==============================================

console.log("=".repeat(60));
console.log("SIMPLE CLASS");
console.log("=".repeat(60));

class Person {
    // Properties
    name: string;
    age: number;

    // Constructor
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    // Method
    introduce(): string {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
    }

    // Method with logic
    haveBirthday(): void {
        this.age++;
        console.log(`🎂 Happy Birthday ${this.name}! Now you're ${this.age}`);
    }
}

// Creating instances
const person1 = new Person("Alice", 25);
const person2 = new Person("Bob", 30);

console.log(person1.introduce());
console.log(person2.introduce());

person1.haveBirthday();
console.log(person1.introduce());

// ==============================================
// 2. CLASS WITH READONLY PROPERTIES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("READONLY PROPERTIES");
console.log("=".repeat(60));

class Product {
    readonly id: number;
    readonly createdAt: Date;
    name: string;
    price: number;

    constructor(id: number, name: string, price: number) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.createdAt = new Date();
    }

    getInfo(): string {
        return `[${this.id}] ${this.name} - $${this.price} (created: ${this.createdAt.toLocaleDateString()})`;
    }
}

const product = new Product(1, "Laptop", 999.99);
console.log(product.getInfo());

// These would cause errors:
// product.id = 2;        // Error: Cannot assign to 'id' because it is read-only
// product.createdAt = new Date(); // Error: Cannot assign to 'createdAt' because it is read-only

product.name = "Gaming Laptop"; // OK
product.price = 1099.99;        // OK
console.log("After update:", product.getInfo());

// ==============================================
// 3. CLASS WITH METHODS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CLASS WITH METHODS");
console.log("=".repeat(60));

class Calculator {
    // Properties
    private result: number = 0;
    private history: string[] = [];

    // Methods
    add(value: number): this {
        this.result += value;
        this.history.push(`Added ${value}`);
        return this; // Return this for method chaining
    }

    subtract(value: number): this {
        this.result -= value;
        this.history.push(`Subtracted ${value}`);
        return this;
    }

    multiply(value: number): this {
        this.result *= value;
        this.history.push(`Multiplied by ${value}`);
        return this;
    }

    divide(value: number): this {
        if (value === 0) throw new Error("Division by zero");
        this.result /= value;
        this.history.push(`Divided by ${value}`);
        return this;
    }

    getResult(): number {
        return this.result;
    }

    getHistory(): string[] {
        return [...this.history];
    }

    clear(): void {
        this.result = 0;
        this.history = [];
    }
}

// Method chaining
const calc = new Calculator();
const result = calc.add(10)
                  .multiply(2)
                  .subtract(5)
                  .divide(3)
                  .getResult();

console.log(`Calculation result: ${result}`);
console.log("History:", calc.getHistory());

// ==============================================
// 4. CLASS WITH STATIC MEMBERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("STATIC MEMBERS");
console.log("=".repeat(60));

class Counter {
    static count: number = 0;
    static readonly MAX_COUNT: number = 100;

    private id: number;

    constructor() {
        Counter.count++;
        this.id = Counter.count;
    }

    static getInstanceCount(): number {
        return Counter.count;
    }

    static canCreateMore(): boolean {
        return Counter.count < Counter.MAX_COUNT;
    }

    getId(): number {
        return this.id;
    }
}

console.log(`Initial count: ${Counter.getInstanceCount()}`);
console.log(`Can create more: ${Counter.canCreateMore()}`);

const c1 = new Counter();
const c2 = new Counter();
const c3 = new Counter();

console.log(`After creating 3 instances: ${Counter.getInstanceCount()}`);
console.log(`c1 id: ${c1.getId()}, c2 id: ${c2.getId()}, c3 id: ${c3.getId()}`);

// ==============================================
// 5. CLASS WITH COMPUTED PROPERTIES (GETTERS)
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("COMPUTED PROPERTIES");
console.log("=".repeat(60));

class Rectangle {
    constructor(
        public width: number,
        public height: number
    ) {}

    get area(): number {
        return this.width * this.height;
    }

    get perimeter(): number {
        return 2 * (this.width + this.height);
    }

    get isSquare(): boolean {
        return this.width === this.height;
    }

    // Setter with validation
    set dimension(value: { width: number; height: number }) {
        if (value.width <= 0 || value.height <= 0) {
            throw new Error("Dimensions must be positive");
        }
        this.width = value.width;
        this.height = value.height;
    }
}

const rect = new Rectangle(5, 3);
console.log(`Rectangle ${rect.width}x${rect.height}:`);
console.log(`  Area: ${rect.area}`);
console.log(`  Perimeter: ${rect.perimeter}`);
console.log(`  Is square? ${rect.isSquare}`);

rect.dimension = { width: 4, height: 4 };
console.log(`\nAfter resize to ${rect.width}x${rect.height}:`);
console.log(`  Area: ${rect.area}`);
console.log(`  Is square? ${rect.isSquare}`);

// ==============================================
// 6. CLASS WITH PRIVATE FIELDS (ECMAScript # syntax)
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRIVATE FIELDS (ES6 # syntax)");
console.log("=".repeat(60));

class BankAccount {
    #balance: number; // Private field (hard private)
    #transactions: string[] = [];

    constructor(initialBalance: number) {
        this.#balance = initialBalance;
        this.#addTransaction(`Account opened with $${initialBalance}`);
    }

    #addTransaction(description: string): void {
        this.#transactions.push(`${new Date().toLocaleString()}: ${description}`);
    }

    deposit(amount: number): void {
        if (amount <= 0) throw new Error("Amount must be positive");
        this.#balance += amount;
        this.#addTransaction(`Deposited $${amount}`);
    }

    withdraw(amount: number): boolean {
        if (amount <= 0) throw new Error("Amount must be positive");
        if (amount > this.#balance) return false;
        
        this.#balance -= amount;
        this.#addTransaction(`Withdrew $${amount}`);
        return true;
    }

    getBalance(): number {
        return this.#balance;
    }

    getStatement(): string[] {
        return [...this.#transactions];
    }
}

const account = new BankAccount(1000);
account.deposit(500);
account.withdraw(200);
console.log(`Balance: $${account.getBalance()}`);
console.log("Statement:", account.getStatement());

// These would cause errors:
// console.log(account.#balance); // Error: Property '#balance' is not accessible
// account.#addTransaction("test"); // Error: Method '#addTransaction' is not accessible

// ==============================================
// 7. CLASS INHERITANCE BASICS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CLASS INHERITANCE BASICS");
console.log("=".repeat(60));

class Animal {
    constructor(
        public name: string,
        public age: number
    ) {}

    eat(): string {
        return `${this.name} is eating`;
    }

    sleep(): string {
        return `${this.name} is sleeping`;
    }

    makeSound(): string {
        return `${this.name} makes a sound`;
    }
}

class Dog extends Animal {
    constructor(name: string, age: number, public breed: string) {
        super(name, age); // Call parent constructor
    }

    // Override method
    makeSound(): string {
        return `${this.name} barks: Woof! Woof!`;
    }

    // New method
    fetch(): string {
        return `${this.name} is fetching the ball`;
    }
}

const dog = new Dog("Rex", 3, "German Shepherd");
console.log(dog.eat());        // Inherited
console.log(dog.sleep());       // Inherited
console.log(dog.makeSound());   // Overridden
console.log(dog.fetch());       // New method
console.log(`Breed: ${dog.breed}`);

export {};