# Module 04: Classes and OOP - Solutions

## Solution 1: Basic Class Creation

```typescript
class Person {
    constructor(
        public name: string,
        public age: number
    ) {}

    introduce(): string {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old`;
    }
}

// Test the class
console.log("=== BASIC CLASS CREATION ===\n");

const people = [
    new Person("Alice", 25),
    new Person("Bob", 30),
    new Person("Charlie", 22)
];

people.forEach((person, index) => {
    console.log(`Person ${index + 1}: ${person.introduce()}`);
});

// Additional: Add method to celebrate birthday
Person.prototype.haveBirthday = function() {
    this.age++;
    console.log(`🎂 Happy Birthday ${this.name}! Now you're ${this.age}`);
};

console.log("\nAfter birthdays:");
people[0].haveBirthday();
people[1].haveBirthday();
```

## Solution 2: Access Modifiers

```typescript
class BankAccount {
    private _balance: number;
    protected accountNumber: string;
    public readonly owner: string;
    private static nextAccountNumber = 1000;

    constructor(owner: string, initialBalance: number) {
        this.owner = owner;
        this._balance = initialBalance;
        this.accountNumber = `ACC-${BankAccount.nextAccountNumber++}`;
    }

    deposit(amount: number): void {
        if (amount <= 0) {
            throw new Error("Deposit amount must be positive");
        }
        this._balance += amount;
        console.log(`  Deposited $${amount}. New balance: $${this._balance}`);
    }

    withdraw(amount: number): boolean {
        if (amount <= 0) {
            throw new Error("Withdrawal amount must be positive");
        }
        if (amount > this._balance) {
            console.log(`  Error: Insufficient funds! Available: $${this._balance}`);
            return false;
        }
        this._balance -= amount;
        console.log(`  Withdrew $${amount}. New balance: $${this._balance}`);
        return true;
    }

    getBalance(): number {
        return this._balance;
    }

    getAccountInfo(): string {
        return `${this.accountNumber} - ${this.owner}: $${this._balance}`;
    }
}

// Test the class
console.log("=== ACCESS MODIFIERS ===\n");

const account = new BankAccount("Alice", 1000);
console.log(`Created account for ${account.owner}`);
console.log(`Account: ${account.getAccountInfo()}`);

account.deposit(500);
account.withdraw(200);
account.withdraw(2000);

console.log(`\nFinal balance: $${account.getBalance()}`);
// console.log(account._balance); // Error: private
// console.log(account.accountNumber); // Error: protected
console.log(`Owner (readonly): ${account.owner}`);
// account.owner = "Bob"; // Error: readonly
```

## Solution 3: Getters and Setters

```typescript
class Temperature {
    private _celsius: number = 0;

    get celsius(): number {
        return this._celsius;
    }

    set celsius(value: number) {
        if (value < -273.15) {
            throw new Error("Temperature cannot be below absolute zero (-273.15°C)");
        }
        this._celsius = value;
    }

    get fahrenheit(): number {
        return this._celsius * 9/5 + 32;
    }

    set fahrenheit(value: number) {
        this.celsius = (value - 32) * 5/9;
    }

    get kelvin(): number {
        return this._celsius + 273.15;
    }

    toString(): string {
        return `${this._celsius.toFixed(2)}°C | ${this.fahrenheit.toFixed(2)}°F | ${this.kelvin.toFixed(2)}K`;
    }
}

// Test the class
console.log("=== GETTERS AND SETTERS ===\n");

const temp = new Temperature();

// Set in Celsius
temp.celsius = 25;
console.log("Temperature in Celsius: 25°C");
console.log(`  Fahrenheit: ${temp.fahrenheit.toFixed(2)}°F`);
console.log(`  Kelvin: ${temp.kelvin.toFixed(2)}K`);

// Set in Fahrenheit
temp.fahrenheit = 100;
console.log(`\nSetting to 100°F`);
console.log(`  Now in Celsius: ${temp.celsius.toFixed(2)}°C`);

// Try invalid temperature
try {
    console.log("\nAttempting to set -300°C...");
    temp.celsius = -300;
} catch (error) {
    console.log(`  Error: ${(error as Error).message}`);
}

// Show current temperature
console.log(`\nCurrent: ${temp.toString()}`);
```

## Solution 4: Inheritance

```typescript
// Base class
class Vehicle {
    constructor(
        public brand: string,
        public model: string,
        public year: number
    ) {}

    start(): string {
        return `${this.brand} ${this.model} starting...`;
    }

    getInfo(): string {
        return `${this.year} ${this.brand} ${this.model}`;
    }
}

// Derived class Car
class Car extends Vehicle {
    constructor(
        brand: string,
        model: string,
        year: number,
        public doors: number,
        public isElectric: boolean
    ) {
        super(brand, model, year);
    }

    start(): string {
        const sound = this.isElectric ? " (electric whir)" : " (vroom!)";
        return super.start() + sound;
    }

    honk(): string {
        return "Beep beep!";
    }
}

// Derived class Motorcycle
class Motorcycle extends Vehicle {
    constructor(
        brand: string,
        model: string,
        year: number,
        public hasSidecar: boolean,
        public engineSize: number
    ) {
        super(brand, model, year);
    }

    start(): string {
        return super.start() + " (vroom! vroom!)";
    }

    wheelie(): string {
        if (this.engineSize >= 600) {
            return "Doing a wheelie! 🏍️";
        }
        return "Engine too small for wheelie";
    }
}

// Test inheritance
console.log("=== INHERITANCE ===\n");

const car = new Car("Tesla", "Model 3", 2024, 4, true);
console.log(`Car: ${car.getInfo()}`);
console.log(`  ${car.start()}`);
console.log(`  ${car.honk()}`);

const motorcycle = new Motorcycle("Harley", "Sportster", 2023, false, 883);
console.log(`\nMotorcycle: ${motorcycle.getInfo()}`);
console.log(`  ${motorcycle.start()}`);
console.log(`  ${motorcycle.wheelie()}`);

// Polymorphism
const vehicles: Vehicle[] = [
    new Car("Toyota", "Camry", 2023, 4, false),
    new Motorcycle("Ducati", "Monster", 2024, false, 937)
];

console.log("\n=== POLYMORPHISM ===");
vehicles.forEach(v => {
    console.log(`  ${v.start()}`);
});
```

## Solution 5: Abstract Classes

```typescript
abstract class Shape {
    constructor(public color: string) {}

    abstract getArea(): number;

    display(): void {
        console.log(`  ${this.color} ${this.constructor.name}: area = ${this.getArea().toFixed(2)}`);
    }
}

class Circle extends Shape {
    constructor(color: string, public radius: number) {
        super(color);
    }

    getArea(): number {
        return Math.PI * this.radius ** 2;
    }
}

class Rectangle extends Shape {
    constructor(
        color: string,
        public width: number,
        public height: number
    ) {
        super(color);
    }

    getArea(): number {
        return this.width * this.height;
    }
}

class Triangle extends Shape {
    constructor(
        color: string,
        public base: number,
        public height: number
    ) {
        super(color);
    }

    getArea(): number {
        return 0.5 * this.base * this.height;
    }
}

// Test abstract classes
console.log("=== ABSTRACT CLASSES ===\n");

const shapes: Shape[] = [
    new Circle("Red", 5),
    new Rectangle("Blue", 4, 6),
    new Triangle("Green", 3, 4),
    new Circle("Yellow", 3),
    new Rectangle("Purple", 5, 5)
];

console.log("Shapes:");
let totalArea = 0;
shapes.forEach(shape => {
    shape.display();
    totalArea += shape.getArea();
});

console.log(`\nTotal area: ${totalArea.toFixed(2)}`);

// Cannot instantiate abstract class
// const shape = new Shape("Black"); // Error
```

## Solution 6: Interfaces with Classes

```typescript
// Interfaces
interface Drawable {
    draw(): void;
}

interface Movable {
    move(dx: number, dy: number): void;
}

interface Resizable {
    resize(factor: number): void;
}

// Circle implements all interfaces
class Circle implements Drawable, Movable, Resizable {
    constructor(
        public x: number,
        public y: number,
        public radius: number
    ) {}

    draw(): void {
        console.log(`  Drawing circle at (${this.x}, ${this.y}) radius ${this.radius}`);
    }

    move(dx: number, dy: number): void {
        this.x += dx;
        this.y += dy;
        console.log(`  Circle moved to (${this.x}, ${this.y})`);
    }

    resize(factor: number): void {
        this.radius *= factor;
        console.log(`  Circle resized to radius ${this.radius}`);
    }
}

// Rectangle implements Drawable and Movable
class Rectangle implements Drawable, Movable {
    constructor(
        public x: number,
        public y: number,
        public width: number,
        public height: number
    ) {}

    draw(): void {
        console.log(`  Drawing rectangle at (${this.x}, ${this.y}) ${this.width}x${this.height}`);
    }

    move(dx: number, dy: number): void {
        this.x += dx;
        this.y += dy;
        console.log(`  Rectangle moved to (${this.x}, ${this.y})`);
    }
}

// Text implements only Drawable
class Text implements Drawable {
    constructor(public content: string) {}

    draw(): void {
        console.log(`  Drawing text: "${this.content}"`);
    }
}

// Test interfaces
console.log("=== INTERFACES WITH CLASSES ===\n");

const circle = new Circle(10, 20, 5);
const rectangle = new Rectangle(0, 0, 10, 20);
const text = new Text("Hello World");

// Array of Drawable objects
const drawables: Drawable[] = [circle, rectangle, text];

console.log("Drawing all objects:");
drawables.forEach(d => d.draw());

// Array of Movable objects
const movables: Movable[] = [circle, rectangle];

console.log("\nMoving objects:");
movables.forEach(m => m.move(5, 5));

// Resizable only circle
console.log("\nResizing circle:");
circle.resize(1.5);
circle.draw();
```

## Solution 7: Static Members

```typescript
// Static MathHelper class
class MathHelper {
    static readonly PI: number = 3.14159;
    static readonly E: number = 2.71828;
    private static operationCount: number = 0;

    static add(a: number, b: number): number {
        this.operationCount++;
        return a + b;
    }

    static subtract(a: number, b: number): number {
        this.operationCount++;
        return a - b;
    }

    static multiply(a: number, b: number): number {
        this.operationCount++;
        return a * b;
    }

    static divide(a: number, b: number): number {
        if (b === 0) throw new Error("Division by zero");
        this.operationCount++;
        return a / b;
    }

    static getOperationCount(): number {
        return this.operationCount;
    }

    static resetCount(): void {
        this.operationCount = 0;
    }
}

// Static StringHelper class
class StringHelper {
    static capitalize(str: string): string {
        if (str.length === 0) return str;
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }

    static reverse(str: string): string {
        return str.split('').reverse().join('');
    }

    static countWords(str: string): number {
        return str.trim().split(/\s+/).length;
    }

    static truncate(str: string, maxLength: number): string {
        if (str.length <= maxLength) return str;
        return str.slice(0, maxLength - 3) + "...";
    }
}

// Test static members
console.log("=== STATIC MEMBERS ===\n");

console.log(`MathHelper.PI = ${MathHelper.PI}`);
console.log(`MathHelper.E = ${MathHelper.E}`);

console.log(`\nMath operations:`);
console.log(`  add(5,3) = ${MathHelper.add(5, 3)}`);
console.log(`  subtract(10,4) = ${MathHelper.subtract(10, 4)}`);
console.log(`  multiply(6,7) = ${MathHelper.multiply(6, 7)}`);
console.log(`  divide(15,3) = ${MathHelper.divide(15, 3)}`);
console.log(`  Operations performed: ${MathHelper.getOperationCount()}`);

console.log(`\nString operations:`);
console.log(`  capitalize("hello") = ${StringHelper.capitalize("hello")}`);
console.log(`  reverse("world") = ${StringHelper.reverse("world")}`);
console.log(`  countWords("Hello TypeScript") = ${StringHelper.countWords("Hello TypeScript")}`);
console.log(`  truncate("This is a long text", 10) = ${StringHelper.truncate("This is a long text", 10)}`);
```

## Solution 8: Parameter Properties

```typescript
class User {
    constructor(
        public name: string,
        private age: number,
        protected id: number,
        readonly email: string
    ) {}

    getInfo(): string {
        return `${this.name} (ID: ${this.id}) - Age: ${this.age}, Email: ${this.email}`;
    }

    getAge(): number {
        return this.age;
    }
}

class Product {
    readonly createdAt: Date;

    constructor(
        public id: number,
        public name: string,
        public price: number,
        private discount: number = 0
    ) {
        this.createdAt = new Date();
    }

    getFinalPrice(): number {
        return this.price * (1 - this.discount / 100);
    }

    getInfo(): string {
        return `[${this.id}] ${this.name} - $${this.getFinalPrice().toFixed(2)} (${this.discount}% off)`;
    }
}

// Test parameter properties
console.log("=== PARAMETER PROPERTIES ===\n");

const user = new User("Alice", 25, 1, "alice@email.com");
console.log(`User: ${user.getInfo()}`);
console.log(`  Name (public): ${user.name}`);
console.log(`  Email (readonly): ${user.email}`);
// console.log(user.age); // Error: private
// console.log(user.id); // Error: protected

const product = new Product(101, "Laptop", 999.99, 10);
console.log(`\nProduct: ${product.getInfo()}`);
console.log(`  Created at: ${product.createdAt.toISOString()}`);
// product.createdAt = new Date(); // Error: readonly
```

## Solution 9: Polymorphism

```typescript
abstract class Payment {
    constructor(public amount: number) {}

    abstract process(): string;

    getAmount(): number {
        return this.amount;
    }
}

class CreditCardPayment extends Payment {
    constructor(amount: number, public cardNumber: string) {
        super(amount);
    }

    process(): string {
        const maskedCard = this.cardNumber.slice(-4).padStart(12, "*");
        return `Credit Card: Processing $${this.amount.toFixed(2)} - Authorizing card ${maskedCard}...`;
    }
}

class PayPalPayment extends Payment {
    constructor(amount: number, public email: string) {
        super(amount);
    }

    process(): string {
        return `PayPal: Processing $${this.amount.toFixed(2)} - Redirecting to PayPal for ${this.email}...`;
    }
}

class CashPayment extends Payment {
    constructor(amount: number, public currency: string = "USD") {
        super(amount);
    }

    process(): string {
        return `Cash: Please pay $${this.amount.toFixed(2)} in ${this.currency} at the counter`;
    }
}

// Test polymorphism
console.log("=== POLYMORPHISM ===\n");

const payments: Payment[] = [
    new CreditCardPayment(100, "1234567890123456"),
    new PayPalPayment(50, "user@email.com"),
    new CashPayment(75),
    new CreditCardPayment(200, "9876543210987654"),
    new CashPayment(30, "EUR")
];

console.log("Processing payments:");
let totalAmount = 0;

payments.forEach(payment => {
    console.log(`  ${payment.process()}`);
    totalAmount += payment.amount;
});

console.log(`\nTotal payments: $${totalAmount.toFixed(2)}`);

// Demonstrate that each payment type behaves differently
console.log("\n=== POLYMORPHIC BEHAVIOR ===");
payments.forEach((payment, index) => {
    console.log(`Payment ${index + 1} is a ${payment.constructor.name}`);
});
```

## Solution 10: Method Overloading

```typescript
class Calculator {
    // Overload signatures
    calculate(a: number, b: number): number;
    calculate(a: string, b: string): string;
    calculate(a: number[]): number;
    calculate(a: number, b: number, c: number): number;
    calculate(a: any, b?: any, c?: any): any {
        // Two numbers - add
        if (typeof a === "number" && typeof b === "number" && c === undefined) {
            return a + b;
        }
        
        // Two strings - concatenate
        if (typeof a === "string" && typeof b === "string") {
            return a + b;
        }
        
        // Array - sum
        if (Array.isArray(a)) {
            return a.reduce((sum, n) => sum + n, 0);
        }
        
        // Three numbers - multiply
        if (typeof a === "number" && typeof b === "number" && typeof c === "number") {
            return a * b * c;
        }
        
        throw new Error("Invalid arguments");
    }
}

class Formatter {
    // Overload signatures
    format(value: number): string;
    format(value: Date): string;
    format(value: string, uppercase?: boolean): string;
    format(value: any, uppercase?: boolean): string {
        if (typeof value === "number") {
            return `$${value.toFixed(2)}`;
        }
        
        if (value instanceof Date) {
            return value.toISOString().split('T')[0];
        }
        
        if (typeof value === "string") {
            return uppercase ? value.toUpperCase() : value;
        }
        
        return String(value);
    }
}

// Test method overloading
console.log("=== METHOD OVERLOADING ===\n");

const calc = new Calculator();
console.log("Calculator:");
console.log(`  calculate(5, 3) = ${calc.calculate(5, 3)}`);
console.log(`  calculate("Hello", "World") = ${calc.calculate("Hello", "World")}`);
console.log(`  calculate([1,2,3,4]) = ${calc.calculate([1, 2, 3, 4])}`);
console.log(`  calculate(2,3,4) = ${calc.calculate(2, 3, 4)}`);

const formatter = new Formatter();
console.log("\nFormatter:");
console.log(`  format(42.5) = ${formatter.format(42.5)}`);
console.log(`  format(new Date()) = ${formatter.format(new Date())}`);
console.log(`  format("hello") = ${formatter.format("hello")}`);
console.log(`  format("hello", true) = ${formatter.format("hello", true)}`);
```

## Solution 11: Singleton Pattern

```typescript
class ConfigurationManager {
    private static instance: ConfigurationManager;
    private settings: Map<string, any> = new Map();
    private readonly createdAt: Date;

    private constructor() {
        this.createdAt = new Date();
        console.log("  🔧 ConfigurationManager instance created");
        this.loadDefaults();
    }

    static getInstance(): ConfigurationManager {
        if (!ConfigurationManager.instance) {
            ConfigurationManager.instance = new ConfigurationManager();
        }
        return ConfigurationManager.instance;
    }

    private loadDefaults(): void {
        this.settings.set("appName", "MyApp");
        this.settings.set("version", "1.0.0");
        this.settings.set("debug", false);
    }

    set(key: string, value: any): void {
        this.settings.set(key, value);
        console.log(`  Set: ${key} = ${value}`);
    }

    get(key: string): any {
        return this.settings.get(key);
    }

    has(key: string): boolean {
        return this.settings.has(key);
    }

    getAll(): object {
        return Object.fromEntries(this.settings);
    }

    getAge(): number {
        return Date.now() - this.createdAt.getTime();
    }
}

// Test singleton
console.log("=== SINGLETON PATTERN ===\n");

console.log("Getting first instance...");
const config1 = ConfigurationManager.getInstance();

console.log("\nSetting values...");
config1.set("apiUrl", "https://api.example.com");
config1.set("timeout", 5000);
config1.set("retries", 3);

console.log("\nGetting second instance...");
const config2 = ConfigurationManager.getInstance();

console.log(`\nconfig1 === config2: ${config1 === config2}`);

console.log("\nValues from second instance:");
console.log(`  apiUrl: ${config2.get("apiUrl")}`);
console.log(`  timeout: ${config2.get("timeout")}`);
console.log(`  retries: ${config2.get("retries")}`);
console.log(`  appName: ${config2.get("appName")}`);

console.log("\nAll settings:");
console.log(config2.getAll());

console.log(`\nInstance age: ${(config2.getAge() / 1000).toFixed(2)} seconds`);
```

## Solution 12: Composition over Inheritance

```typescript
// Component classes
class CPU {
    constructor(
        public model: string,
        public cores: number,
        public speed: number // GHz
    ) {}

    initialize(): string {
        return `  CPU ${this.model} initializing (${this.cores} cores @ ${this.speed}GHz)`;
    }

    execute(instruction: string): string {
        return `  CPU executing: ${instruction}`;
    }

    getSpecs(): string {
        return `${this.model} (${this.cores} cores @ ${this.speed}GHz)`;
    }
}

class RAM {
    constructor(
        public type: string,
        public sizeGB: number
    ) {}

    check(): string {
        return `  RAM checking: ${this.sizeGB}GB ${this.type}`;
    }

    load(data: string): string {
        return `  RAM loading: ${data}`;
    }

    getSpecs(): string {
        return `${this.sizeGB}GB ${this.type}`;
    }
}

class HardDrive {
    constructor(
        public type: string,
        public sizeGB: number
    ) {}

    spinUp(): string {
        return `  Hard drive spinning up (${this.sizeGB}GB ${this.type})`;
    }

    read(file: string): string {
        return `  Reading ${file} from disk`;
    }

    getSpecs(): string {
        return `${this.sizeGB}GB ${this.type}`;
    }
}

// Computer class using composition
class Computer {
    private cpu: CPU;
    private ram: RAM;
    private hardDrive: HardDrive;
    private isOn: boolean = false;

    constructor(
        public brand: string,
        public model: string,
        cpu: CPU,
        ram: RAM,
        hardDrive: HardDrive
    ) {
        this.cpu = cpu;
        this.ram = ram;
        this.hardDrive = hardDrive;
    }

    start(): void {
        console.log(`\nStarting ${this.brand} ${this.model}...`);
        console.log(this.cpu.initialize());
        console.log(this.ram.check());
        console.log(this.hardDrive.spinUp());
        this.isOn = true;
        console.log("  Computer ready!");
    }

    shutdown(): void {
        this.isOn = false;
        console.log("  Computer shutting down...");
    }

    getSpecs(): string {
        return `
Computer: ${this.brand} ${this.model}
  CPU: ${this.cpu.getSpecs()}
  RAM: ${this.ram.getSpecs()}
  Hard Drive: ${this.hardDrive.getSpecs()}`;
    }

    upgradeRAM(newRam: RAM): void {
        console.log(`\nUpgrading RAM to ${newRam.getSpecs()}...`);
        this.ram = newRam;
        console.log("  RAM upgraded!");
    }

    runProgram(program: string): void {
        if (!this.isOn) {
            console.log("  Computer is off!");
            return;
        }
        console.log(`\nRunning ${program}:`);
        console.log(this.ram.load(program));
        console.log(this.hardDrive.read(program));
        console.log(this.cpu.execute(program));
    }
}

// Test composition
console.log("=== COMPOSITION OVER INHERITANCE ===\n");

// Create components
const cpu = new CPU("Intel i7", 8, 3.5);
const ram = new RAM("DDR4", 16);
const hdd = new HardDrive("SSD", 512);

// Create computer with components
const myPC = new Computer("Dell", "XPS 15", cpu, ram, hdd);

// Use the computer
console.log(myPC.getSpecs());
myPC.start();
myPC.runProgram("Visual Studio Code");
myPC.runProgram("Chrome");

// Upgrade RAM
const newRam = new RAM("DDR5", 32);
myPC.upgradeRAM(newRam);
console.log(myPC.getSpecs());

myPC.shutdown();
myPC.runProgram("Game"); // Won't run because computer is off
```

## Solution 13: Generic Classes

```typescript
// Generic Box class
class Box<T> {
    constructor(private content: T) {}

    get(): T {
        return this.content;
    }

    set(value: T): void {
        this.content = value;
    }

    toString(): string {
        return `Box contains: ${this.content}`;
    }
}

// Generic Pair class
class Pair<T, U> {
    constructor(
        public first: T,
        public second: U
    ) {}

    swap(): Pair<U, T> {
        return new Pair(this.second, this.first);
    }

    toString(): string {
        return `(${this.first}, ${this.second})`;
    }
}

// Generic Stack class
class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }

    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    toString(): string {
        return `Stack [${this.items.join(", ")}]`;
    }
}

// Generic Queue class
class Queue<T> {
    private items: T[] = [];

    enqueue(item: T): void {
        this.items.push(item);
    }

    dequeue(): T | undefined {
        return this.items.shift();
    }

    front(): T | undefined {
        return this.items[0];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    toString(): string {
        return `Queue [${this.items.join(" <- ")}]`;
    }
}

// Test generic classes
console.log("=== GENERIC CLASSES ===\n");

// Box with different types
const numberBox = new Box<number>(42);
const stringBox = new Box<string>("hello");
const booleanBox = new Box<boolean>(true);

console.log("Boxes:");
console.log(`  numberBox: ${numberBox.get()}`);
console.log(`  stringBox: ${stringBox.get()}`);
console.log(`  booleanBox: ${booleanBox.get()}`);

// Pair with different types
const pair1 = new Pair<number, string>(1, "one");
const pair2 = new Pair<string, boolean>("active", true);
const swapped = pair1.swap();

console.log("\nPairs:");
console.log(`  pair1: ${pair1}`);
console.log(`  pair2: ${pair2}`);
console.log(`  swapped: ${swapped}`);

// Stack
const stack = new Stack<number>();
stack.push(1);
stack.push(2);
stack.push(3);
console.log(`\nStack: ${stack}`);
console.log(`  peek: ${stack.peek()}`);
console.log(`  pop: ${stack.pop()}`);
console.log(`  after pop: ${stack}`);

// Queue
const queue = new Queue<string>();
queue.enqueue("a");
queue.enqueue("b");
queue.enqueue("c");
console.log(`\nQueue: ${queue}`);
console.log(`  front: ${queue.front()}`);
console.log(`  dequeue: ${queue.dequeue()}`);
console.log(`  after dequeue: ${queue}`);
```

## Solution 14: Mixins

```typescript
// Base classes with behaviors
class CanFly {
    fly(): string {
        return "flying through the air";
    }
}

class CanSwim {
    swim(): string {
        return "swimming in the water";
    }
}

class CanWalk {
    walk(): string {
        return "walking on land";
    }
}

// Mixin function to combine classes
function applyMixins(derivedCtor: any, baseCtors: any[]) {
    baseCtors.forEach(baseCtor => {
        Object.getOwnPropertyNames(baseCtor.prototype).forEach(name => {
            if (name !== 'constructor') {
                derivedCtor.prototype[name] = baseCtor.prototype[name];
            }
        });
    });
}

// Duck class that combines multiple behaviors
class Duck implements CanFly, CanSwim, CanWalk {
    name: string;
    
    constructor(name: string) {
        this.name = name;
    }

    // These will be provided by mixins
    fly!: () => string;
    swim!: () => string;
    walk!: () => string;

    quack(): string {
        return "Quack! Quack!";
    }

    getAllAbilities(): string[] {
        return ["fly", "swim", "walk", "quack"];
    }
}

// Frog class that combines swim and walk
class Frog implements CanSwim, CanWalk {
    name: string;
    
    constructor(name: string) {
        this.name = name;
    }

    // These will be provided by mixins
    swim!: () => string;
    walk!: () => string;

    croak(): string {
        return "Ribbit! Ribbit!";
    }

    getAllAbilities(): string[] {
        return ["swim", "walk", "croak"];
    }
}

// Apply mixins
applyMixins(Duck, [CanFly, CanSwim, CanWalk]);
applyMixins(Frog, [CanSwim, CanWalk]);

// Test mixins
console.log("=== MIXINS ===\n");

const donald = new Duck("Donald");
const kermit = new Frog("Kermit");

console.log(`${donald.name} the Duck can:`);
donald.getAllAbilities().forEach(ability => {
    console.log(`  • ${ability}`);
});

console.log(`\n${donald.name} is ${donald.fly()}`);
console.log(`${donald.name} is ${donald.swim()}`);
console.log(`${donald.name} is ${donald.walk()}`);
console.log(`${donald.name} says: ${donald.quack()}`);

console.log(`\n${kermit.name} the Frog can:`);
kermit.getAllAbilities().forEach(ability => {
    console.log(`  • ${ability}`);
});

console.log(`\n${kermit.name} is ${kermit.swim()}`);
console.log(`${kermit.name} is ${kermit.walk()}`);
console.log(`${kermit.name} says: ${kermit.croak()}`);
```

## Solution 15: Complete Bank System

```typescript
// Interfaces
interface ITransaction {
    deposit(amount: number): void;
    withdraw(amount: number): boolean;
    getBalance(): number;
}

interface IStatement {
    generateStatement(): string;
}

// Abstract BankAccount class
abstract class BankAccount implements ITransaction, IStatement {
    protected balance: number = 0;
    protected transactions: Transaction[] = [];
    public readonly accountNumber: string;
    public readonly createdAt: Date;
    public isActive: boolean = true;

    constructor(
        public owner: string,
        initialBalance: number
    ) {
        this.accountNumber = this.generateAccountNumber();
        this.createdAt = new Date();
        if (initialBalance > 0) {
            this.deposit(initialBalance);
        }
    }

    private generateAccountNumber(): string {
        const prefix = this.constructor.name === "SavingsAccount" ? "SAV" : "CHK";
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        return `${prefix}-${random}`;
    }

    deposit(amount: number): void {
        if (amount <= 0) throw new Error("Deposit amount must be positive");
        if (!this.isActive) throw new Error("Account is closed");
        
        this.balance += amount;
        this.addTransaction("Deposit", amount, this.balance);
    }

    withdraw(amount: number): boolean {
        if (amount <= 0) throw new Error("Withdrawal amount must be positive");
        if (!this.isActive) throw new Error("Account is closed");
        if (amount > this.balance) return false;
        
        this.balance -= amount;
        this.addTransaction("Withdrawal", -amount, this.balance);
        return true;
    }

    getBalance(): number {
        return this.balance;
    }

    protected addTransaction(type: string, amount: number, balance: number): void {
        this.transactions.push(new Transaction(type, amount, balance));
    }

    generateStatement(): string {
        let statement = `\n=== Account Statement ===\n`;
        statement += `Account: ${this.accountNumber} (${this.constructor.name})\n`;
        statement += `Owner: ${this.owner}\n`;
        statement += `Opened: ${this.createdAt.toLocaleDateString()}\n`;
        statement += `Status: ${this.isActive ? "Active" : "Closed"}\n\n`;
        statement += `Date                Type        Amount     Balance\n`;
        statement += `-`.repeat(50) + "\n";
        
        this.transactions.forEach(t => {
            statement += `${t.date.toLocaleString().padEnd(18)} ${t.type.padEnd(10)} ${t.amount.toFixed(2).padStart(8)} ${t.balance.toFixed(2).padStart(9)}\n`;
        });
        
        statement += `-`.repeat(50) + "\n";
        statement += `Current Balance: $${this.balance.toFixed(2)}\n`;
        
        return statement;
    }

    abstract calculateInterest(): number;
}

// Transaction class
class Transaction {
    constructor(
        public type: string,
        public amount: number,
        public balance: number,
        public date: Date = new Date()
    ) {}
}

// SavingsAccount
class SavingsAccount extends BankAccount {
    private static readonly INTEREST_RATE = 0.02; // 2%
    private static readonly MINIMUM_BALANCE = 100;
    private withdrawalsThisMonth: number = 0;
    private lastWithdrawalReset: Date = new Date();

    deposit(amount: number): void {
        super.deposit(amount);
        this.checkMinimumBalance();
    }

    withdraw(amount: number): boolean {
        this.resetWithdrawalCount();
        
        if (this.withdrawalsThisMonth >= 3) {
            throw new Error("Monthly withdrawal limit (3) exceeded");
        }
        
        if (this.balance - amount < SavingsAccount.MINIMUM_BALANCE) {
            throw new Error(`Cannot withdraw below minimum balance of $${SavingsAccount.MINIMUM_BALANCE}`);
        }
        
        const success = super.withdraw(amount);
        if (success) {
            this.withdrawalsThisMonth++;
        }
        return success;
    }

    private resetWithdrawalCount(): void {
        const now = new Date();
        if (now.getMonth() !== this.lastWithdrawalReset.getMonth() ||
            now.getFullYear() !== this.lastWithdrawalReset.getFullYear()) {
            this.withdrawalsThisMonth = 0;
            this.lastWithdrawalReset = now;
        }
    }

    calculateInterest(): number {
        const interest = this.balance * SavingsAccount.INTEREST_RATE / 12;
        this.balance += interest;
        this.addTransaction("Interest", interest, this.balance);
        return interest;
    }

    private checkMinimumBalance(): void {
        if (this.balance < SavingsAccount.MINIMUM_BALANCE) {
            console.log(`  Warning: Balance below minimum $${SavingsAccount.MINIMUM_BALANCE}`);
        }
    }
}

// CheckingAccount
class CheckingAccount extends BankAccount {
    private static readonly MONTHLY_FEE = 5;
    private static readonly FEE_WAIVER_BALANCE = 1000;
    private lastFeeDate: Date = new Date();

    calculateInterest(): number {
        return 0; // No interest for checking accounts
    }

    applyMonthlyFee(): void {
        const now = new Date();
        if (now.getMonth() !== this.lastFeeDate.getMonth() ||
            now.getFullYear() !== this.lastFeeDate.getFullYear()) {
            
            if (this.balance < CheckingAccount.FEE_WAIVER_BALANCE) {
                this.balance -= CheckingAccount.MONTHLY_FEE;
                this.addTransaction("Monthly Fee", -CheckingAccount.MONTHLY_FEE, this.balance);
            }
            this.lastFeeDate = now;
        }
    }
}

// Customer class
class Customer {
    public readonly customerId: string;
    private accounts: BankAccount[] = [];
    private static nextId = 1000;

    constructor(
        public name: string,
        public email: string
    ) {
        this.customerId = `CUST-${Customer.nextId++}`;
    }

    addAccount(account: BankAccount): void {
        this.accounts.push(account);
    }

    getAccounts(): BankAccount[] {
        return [...this.accounts];
    }

    getTotalBalance(): number {
        return this.accounts.reduce((sum, acc) => sum + acc.getBalance(), 0);
    }

    getStatement(): string {
        let statement = `\n=== Customer Statement ===\n`;
        statement += `Customer: ${this.name} (${this.customerId})\n`;
        statement += `Email: ${this.email}\n`;
        statement += `Total Balance: $${this.getTotalBalance().toFixed(2)}\n`;
        statement += `Accounts: ${this.accounts.length}\n`;
        
        this.accounts.forEach(acc => {
            statement += `\n${acc.generateStatement()}`;
        });
        
        return statement;
    }
}

// Bank class
class Bank {
    private customers: Map<string, Customer> = new Map();
    private accounts: Map<string, BankAccount> = new Map();
    public readonly name: string;

    constructor(name: string) {
        this.name = name;
    }

    addCustomer(customer: Customer): void {
        this.customers.set(customer.customerId, customer);
    }

    createSavingsAccount(customer: Customer, initialBalance: number): SavingsAccount {
        const account = new SavingsAccount(customer.name, initialBalance);
        customer.addAccount(account);
        this.accounts.set(account.accountNumber, account);
        return account;
    }

    createCheckingAccount(customer: Customer, initialBalance: number): CheckingAccount {
        const account = new CheckingAccount(customer.name, initialBalance);
        customer.addAccount(account);
        this.accounts.set(account.accountNumber, account);
        return account;
    }

    findAccount(accountNumber: string): BankAccount | undefined {
        return this.accounts.get(accountNumber);
    }

    transfer(fromAcc: string, toAcc: string, amount: number): boolean {
        const from = this.accounts.get(fromAcc);
        const to = this.accounts.get(toAcc);
        
        if (!from || !to) throw new Error("Account not found");
        
        if (from.withdraw(amount)) {
            to.deposit(amount);
            return true;
        }
        return false;
    }

    generateBankReport(): string {
        let report = `\n${'='.repeat(60)}\n`;
        report += `${this.name} - Bank Report\n`;
        report += `Generated: ${new Date().toLocaleString()}\n`;
        report += `${'='.repeat(60)}\n\n`;
        
        report += `Customers: ${this.customers.size}\n`;
        report += `Total Accounts: ${this.accounts.size}\n`;
        
        let totalBalance = 0;
        this.accounts.forEach(acc => totalBalance += acc.getBalance());
        report += `Total Deposits: $${totalBalance.toFixed(2)}\n\n`;
        
        report += `Accounts by Type:\n`;
        let savings = 0, checking = 0;
        this.accounts.forEach(acc => {
            if (acc instanceof SavingsAccount) savings++;
            else checking++;
        });
        report += `  Savings: ${savings}\n`;
        report += `  Checking: ${checking}\n`;
        
        return report;
    }
}

// Test the complete bank system
console.log("=== COMPLETE BANK SYSTEM ===\n");

const bank = new Bank("Bank of TypeScript");

// Create customer
const alice = new Customer("Alice", "alice@email.com");
bank.addCustomer(alice);

// Create accounts
const savings = bank.createSavingsAccount(alice, 5000);
const checking = bank.createCheckingAccount(alice, 1200);

console.log(`Customer: ${alice.name} (${alice.customerId})`);
console.log(alice.getStatement());

// Perform transactions
console.log("\n=== Transactions ===");
savings.deposit(1000);
console.log(`After deposit: Savings balance $${savings.getBalance()}`);

savings.withdraw(500);
console.log(`After withdrawal: Savings balance $${savings.getBalance()}`);

// Calculate interest
const interest = savings.calculateInterest();
console.log(`Interest earned: $${interest.toFixed(2)}`);

// Transfer
console.log(`\nTransfer $500 from savings to checking...`);
bank.transfer(savings.accountNumber, checking.accountNumber, 500);
console.log(`  Savings: $${savings.getBalance()}`);
console.log(`  Checking: $${checking.getBalance()}`);

// Generate final statement
console.log(alice.getStatement());

// Bank report
console.log(bank.generateBankReport());
```

## Key Learning Points from Module 4

### 1. Class Basics
- Classes are blueprints for objects
- Properties store data
- Methods define behavior
- Constructors initialize objects

### 2. Access Modifiers
- `public` - accessible everywhere (default)
- `private` - only within the same class
- `protected` - within class and subclasses
- `readonly` - can't be modified after initialization

### 3. Inheritance
- `extends` keyword for inheritance
- `super()` calls parent constructor
- Method overriding
- `super.method()` calls parent method

### 4. Abstract Classes
- Cannot be instantiated
- May contain abstract methods (no implementation)
- Provide base functionality
- Force derived classes to implement specific methods

### 5. Interfaces
- Define contracts for classes
- Multiple interface implementation
- Can extend other interfaces
- Describe shape of objects

### 6. Static Members
- Belong to class, not instances
- Accessed via class name
- Useful for utilities and constants
- Static blocks for initialization

### 7. Getters and Setters
- Control property access
- Add validation logic
- Compute values on the fly
- Used like properties, not methods

### 8. Polymorphism
- Objects of different types respond to same method calls
- Achieved through inheritance and interfaces
- Enables flexible and extensible code
- Runtime method resolution

### 9. Composition
- "Has-a" relationship
- More flexible than inheritance
- Combine objects to create complex behavior
- Favor composition over inheritance

### 10. Design Patterns
- Singleton: single instance
- Factory: create objects
- Observer: event handling
- Strategy: interchangeable algorithms

## Common Pitfalls

1. **Forgetting `super()` in derived class constructor**
2. **Using `private` when `protected` is needed**
3. **Not marking methods as `override` (in TS 4.3+)**
4. **Overusing inheritance when composition is better**
5. **Modifying readonly properties after initialization**
6. **Circular dependencies in classes**
7. **Not handling `undefined` in optional properties**

## Best Practices

1. ✅ Use access modifiers explicitly
2. ✅ Make properties readonly when possible
3. ✅ Use getters/setters for computed properties
4. ✅ Prefer composition over inheritance
5. ✅ Keep classes focused (Single Responsibility)
6. ✅ Use interfaces for public APIs
7. ✅ Document complex class relationships