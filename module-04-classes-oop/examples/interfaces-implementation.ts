/**
 * Module 04: Classes and OOP
 * Example 5: Interface Implementation
 */

// ==============================================
// 1. BASIC INTERFACE IMPLEMENTATION
// ==============================================

console.log("=".repeat(60));
console.log("BASIC INTERFACE IMPLEMENTATION");
console.log("=".repeat(60));

interface Drawable {
    draw(): void;
}

interface Movable {
    move(dx: number, dy: number): void;
}

interface Resizable {
    resize(factor: number): void;
}

// Class implementing multiple interfaces
class Circle implements Drawable, Movable, Resizable {
    constructor(
        public x: number,
        public y: number,
        public radius: number
    ) {}

    draw(): void {
        console.log(`  Drawing circle at (${this.x}, ${this.y}) with radius ${this.radius}`);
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

// Create instances
const circle = new Circle(10, 20, 5);
const rect = new Rectangle(0, 0, 10, 20);

// Use interfaces polymorphically
const drawables: Drawable[] = [circle, rect];
const movables: Movable[] = [circle, rect];
const resizables: Resizable[] = [circle];

console.log("Drawing all objects:");
drawables.forEach(d => d.draw());

console.log("\nMoving all objects:");
movables.forEach(m => m.move(5, 5));

console.log("\nResizing circle:");
resizables.forEach(r => r.resize(2));

// ==============================================
// 2. INTERFACE WITH PROPERTIES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("INTERFACE WITH PROPERTIES");
console.log("=".repeat(60));

interface Product {
    readonly id: number;
    name: string;
    price: number;
    inStock: boolean;
    category?: string; // Optional
}

class Book implements Product {
    readonly id: number;
    name: string;
    price: number;
    inStock: boolean;
    category?: string;
    
    constructor(
        id: number,
        public title: string,
        public author: string,
        price: number,
        inStock: boolean,
        category?: string
    ) {
        this.id = id;
        this.name = title;
        this.price = price;
        this.inStock = inStock;
        this.category = category;
    }

    getInfo(): string {
        return `${this.title} by ${this.author} - $${this.price}`;
    }
}

class Electronic implements Product {
    constructor(
        public readonly id: number,
        public name: string,
        public price: number,
        public inStock: boolean,
        public warrantyYears: number,
        public category?: string
    ) {}

    getWarrantyInfo(): string {
        return `${this.warrantyYears} year warranty`;
    }
}

const book = new Book(1, "TypeScript Guide", "John Doe", 29.99, true, "Programming");
const laptop = new Electronic(2, "Laptop", 999.99, true, 2, "Electronics");

console.log(book.getInfo());
console.log(`${laptop.name}: $${laptop.price}, ${laptop.getWarrantyInfo()}`);

// ==============================================
// 3. INTERFACE EXTENDING INTERFACES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("INTERFACE EXTENDING INTERFACES");
console.log("=".repeat(60));

interface Named {
    name: string;
}

interface Aged {
    age: number;
}

interface Person extends Named, Aged {
    email: string;
    greet(): string;
}

class Employee implements Person {
    constructor(
        public name: string,
        public age: number,
        public email: string,
        public employeeId: number
    ) {}

    greet(): string {
        return `Hello, I'm ${this.name} (ID: ${this.employeeId})`;
    }

    work(): string {
        return `${this.name} is working`;
    }
}

const emp = new Employee("Alice", 25, "alice@company.com", 1001);
console.log(emp.greet());
console.log(emp.work());
console.log(`Email: ${emp.email}`);

// ==============================================
// 4. CLASS IMPLEMENTING MULTIPLE INTERFACES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE INTERFACE IMPLEMENTATION");
console.log("=".repeat(60));

interface Flyable {
    fly(): string;
    land(): string;
}

interface Swimmable {
    swim(): string;
    dive(): string;
}

interface Walkable {
    walk(): string;
    run(): string;
}

class Duck implements Flyable, Swimmable, Walkable {
    constructor(public name: string) {}

    fly(): string {
        return `${this.name} is flying`;
    }

    land(): string {
        return `${this.name} is landing`;
    }

    swim(): string {
        return `${this.name} is swimming`;
    }

    dive(): string {
        return `${this.name} is diving`;
    }

    walk(): string {
        return `${this.name} is walking`;
    }

    run(): string {
        return `${this.name} is running`;
    }

    quack(): string {
        return `${this.name} says Quack!`;
    }
}

class Fish implements Swimmable {
    constructor(public name: string) {}

    swim(): string {
        return `${this.name} is swimming`;
    }

    dive(): string {
        return `${this.name} is diving deep`;
    }
}

const duck = new Duck("Donald");
const fish = new Fish("Nemo");

console.log(duck.fly());
console.log(duck.swim());
console.log(duck.walk());
console.log(duck.quack());

console.log(`\n${fish.swim()}`);
console.log(fish.dive());

// ==============================================
// 5. INTERFACE FOR FUNCTION TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("INTERFACE FOR FUNCTION TYPES");
console.log("=".repeat(60));

interface MathOperation {
    (a: number, b: number): number;
    description?: string;
}

class Calculator {
    add: MathOperation = (a, b) => a + b;
    subtract: MathOperation = (a, b) => a - b;
    multiply: MathOperation = (a, b) => a * b;
    divide: MathOperation = (a, b) => {
        if (b === 0) throw new Error("Division by zero");
        return a / b;
    };

    constructor() {
        this.add.description = "Adds two numbers";
        this.subtract.description = "Subtracts two numbers";
        this.multiply.description = "Multiplies two numbers";
        this.divide.description = "Divides two numbers";
    }

    execute(op: MathOperation, a: number, b: number): number {
        console.log(`  ${op.description}: ${a} ? ${b}`);
        return op(a, b);
    }
}

const calc = new Calculator();
console.log(`  add(10,5): ${calc.execute(calc.add, 10, 5)}`);
console.log(`  multiply(10,5): ${calc.execute(calc.multiply, 10, 5)}`);

// ==============================================
// 6. INTERFACE FOR INDEX SIGNATURES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("INTERFACE FOR INDEX SIGNATURES");
console.log("=".repeat(60));

interface StringDictionary {
    [key: string]: string;
}

interface NumberDictionary {
    [key: string]: number;
}

// Solución 1: Usar composición en lugar de implementación directa
class Configuration {
    private data: StringDictionary = {};
    
    constructor() {
        this.data["appName"] = "MyApp";
        this.data["version"] = "1.0.0";
        this.data["environment"] = "development";
    }

    get(key: string): string {
        return this.data[key];
    }

    set(key: string, value: string): void {
        this.data[key] = value;
    }

    getAll(): StringDictionary {
        return { ...this.data };
    }
}

class Scores {
    private data: NumberDictionary = {};
    
    constructor() {
        this.data["math"] = 95;
        this.data["physics"] = 88;
        this.data["chemistry"] = 92;
    }

    get(key: string): number {
        return this.data[key];
    }

    set(key: string, value: number): void {
        this.data[key] = value;
    }

    average(): number {
        const values = Object.values(this.data);
        return values.reduce((a, b) => a + b, 0) / values.length;
    }

    getAll(): NumberDictionary {
        return { ...this.data };
    }
}

const config = new Configuration();
console.log("Config:", config.get("appName"), config.get("version"));

const scores = new Scores();
scores.set("english", 85);
console.log("Scores average:", scores.average());
console.log("All scores:", scores.getAll());

// Solución 2: Implementar la interfaz pero evitar métodos adicionales
class SimpleConfig implements StringDictionary {
    [key: string]: string;
    
    constructor() {
        this["appName"] = "MyApp";
        this["version"] = "1.0.0";
        this["environment"] = "development";
    }
}

const simpleConfig = new SimpleConfig();
console.log("Simple config:", simpleConfig["appName"], simpleConfig["version"]);

// ==============================================
// 7. INTERFACE EXTENDING CLASS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("INTERFACE EXTENDING CLASS");
console.log("=".repeat(60));

class Animal2 {
    constructor(public name: string) {}
    
    eat(): string {
        return `${this.name} is eating`;
    }
}

interface Pet extends Animal2 {
    play(): string;
}

class Dog2 implements Pet {
    name: string;
    
    constructor(name: string) {
        this.name = name;
    }
    
    eat(): string {
        return `${this.name} is eating dog food`;
    }
    
    play(): string {
        return `${this.name} is playing fetch`;
    }
    
    bark(): string {
        return `${this.name} barks`;
    }
}

const dog2 = new Dog2("Rex");
console.log(dog2.eat());
console.log(dog2.play());
console.log(dog2.bark());

// ==============================================
// 8. INTERFACE WITH OPTIONAL PROPERTIES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("INTERFACE WITH OPTIONAL PROPERTIES");
console.log("=".repeat(60));

interface User {
    id: number;
    name: string;
    email: string;
    phone?: string;      // Optional
    address?: string;    // Optional
    isActive?: boolean;  // Optional
}

class Customer implements User {
    id: number;
    name: string;
    email: string;
    phone?: string;
    address?: string;
    isActive?: boolean;

    constructor(
        id: number,
        name: string,
        email: string,
        phone?: string,
        address?: string
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.address = address;
        this.isActive = true;
    }

    getContactInfo(): string {
        let info = `${this.name} (${this.email})`;
        if (this.phone) info += ` - Tel: ${this.phone}`;
        if (this.address) info += ` - Addr: ${this.address}`;
        return info;
    }
}

const user1 = new Customer(1, "Alice", "alice@email.com", "555-1234");
const user2 = new Customer(2, "Bob", "bob@email.com", undefined, "123 Main St");

console.log(user1.getContactInfo());
console.log(user2.getContactInfo());

// ==============================================
// 9. INTERFACE FOR CLASS CONSTRUCTOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("INTERFACE FOR CLASS CONSTRUCTOR");
console.log("=".repeat(60));

interface ClockConstructor {
    new (hour: number, minute: number): ClockInterface;
}

interface ClockInterface {
    tick(): void;
    getTime(): string;
}

class DigitalClock implements ClockInterface {
    constructor(private hour: number, private minute: number) {}

    tick(): void {
        console.log(`  ${this.getTime()} - beep beep`);
    }

    getTime(): string {
        return `${this.hour.toString().padStart(2, '0')}:${this.minute.toString().padStart(2, '0')}`;
    }
}

class AnalogClock implements ClockInterface {
    constructor(private hour: number, private minute: number) {}

    tick(): void {
        const hourAngle = (this.hour % 12) * 30 + this.minute * 0.5;
        const minuteAngle = this.minute * 6;
        console.log(`  Analog: hour hand ${hourAngle}°, minute hand ${minuteAngle}°`);
    }

    getTime(): string {
        return `${this.hour}:${this.minute}`;
    }
}

function createClock(
    ctor: ClockConstructor,
    hour: number,
    minute: number
): ClockInterface {
    return new ctor(hour, minute);
}

const digital = createClock(DigitalClock, 10, 30);
const analog = createClock(AnalogClock, 10, 30);

digital.tick();
analog.tick();

export {};