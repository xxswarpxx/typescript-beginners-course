# Module 04: Classes and Object-Oriented Programming - Theory

## 1. Introduction to OOP in TypeScript 🏗️

TypeScript provides full support for Object-Oriented Programming (OOP) with classes, interfaces, and advanced features like access modifiers, abstract classes, and more.

### Why OOP in TypeScript?
- ✅ **Encapsulation** - Hide internal details
- ✅ **Inheritance** - Reuse code across classes
- ✅ **Polymorphism** - Same interface, different implementations
- ✅ **Abstraction** - Focus on what, not how
- ✅ **Type Safety** - Compile-time checking

## 2. Classes Basics 📋

### Defining a Class
```typescript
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
}

// Creating an instance
const alice = new Person("Alice", 25);
console.log(alice.introduce());
```

### Readonly Properties
```typescript
class Config {
    readonly id: number;
    readonly createdAt: Date;
    name: string; // Not readonly

    constructor(name: string) {
        this.id = Math.floor(Math.random() * 1000);
        this.createdAt = new Date();
        this.name = name;
    }
}

const config = new Config("App");
// config.id = 123; // Error: Cannot assign to 'id' because it is read-only
```

## 3. Access Modifiers 🔒

TypeScript provides three access modifiers:

| Modifier | Class | Subclass | External |
|----------|-------|----------|----------|
| `public` | ✅ | ✅ | ✅ |
| `protected` | ✅ | ✅ | ❌ |
| `private` | ✅ | ❌ | ❌ |

### Public (default)
```typescript
class Animal {
    public name: string; // explicitly public
    age: number; // also public (implicitly)

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

const animal = new Animal("Rex", 3);
console.log(animal.name); // OK
console.log(animal.age);  // OK
```

### Private
```typescript
class BankAccount {
    private balance: number;
    private transactionHistory: string[] = [];

    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }

    public deposit(amount: number): void {
        this.balance += amount;
        this.transactionHistory.push(`Deposited: ${amount}`);
    }

    public getBalance(): number {
        return this.balance;
    }

    private logTransaction(type: string): void {
        console.log(`[LOG] ${type} transaction`);
    }
}

const account = new BankAccount(1000);
// account.balance = 2000; // Error: Property 'balance' is private
// account.logTransaction("Test"); // Error: Method 'logTransaction' is private
console.log(account.getBalance()); // OK
```

### Protected
```typescript
class Employee {
    protected id: number;
    public name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    protected getEmployeeInfo(): string {
        return `ID: ${this.id}, Name: ${this.name}`;
    }
}

class Manager extends Employee {
    private department: string;

    constructor(id: number, name: string, department: string) {
        super(id, name);
        this.department = department;
    }

    public getInfo(): string {
        // Can access protected members from parent
        return `${this.getEmployeeInfo()}, Department: ${this.department}`;
    }
}

const manager = new Manager(1, "Alice", "IT");
console.log(manager.getInfo()); // OK
// console.log(manager.id); // Error: Property 'id' is protected
```

## 4. Parameter Properties 📝

TypeScript provides a shorthand for declaring and initializing properties in the constructor:

```typescript
class User {
    constructor(
        public name: string,
        private age: number,
        protected id: number,
        readonly email: string
    ) {
        // Properties are automatically created and initialized
    }

    public getInfo(): string {
        return `${this.name} (${this.id}) - Age: ${this.age}, Email: ${this.email}`;
    }
}

const user = new User("Alice", 25, 1, "alice@email.com");
console.log(user.name); // OK
console.log(user.email); // OK (readonly)
// console.log(user.age); // Error: Property 'age' is private
```

## 5. Getters and Setters 🔄

Control access to properties with getters and setters:

```typescript
class Temperature {
    private _celsius: number = 0;

    get celsius(): number {
        return this._celsius;
    }

    set celsius(value: number) {
        if (value < -273.15) {
            throw new Error("Temperature below absolute zero!");
        }
        this._celsius = value;
    }

    get fahrenheit(): number {
        return this._celsius * 9/5 + 32;
    }

    set fahrenheit(value: number) {
        this._celsius = (value - 32) * 5/9;
    }
}

const temp = new Temperature();
temp.celsius = 25;
console.log(temp.fahrenheit); // 77
temp.fahrenheit = 100;
console.log(temp.celsius); // 37.777...
```

## 6. Inheritance 🧬

### Basic Inheritance
```typescript
class Vehicle {
    constructor(
        public brand: string,
        public model: string,
        public year: number
    ) {}

    start(): string {
        return `${this.brand} ${this.model} is starting...`;
    }

    getInfo(): string {
        return `${this.year} ${this.brand} ${this.model}`;
    }
}

class Car extends Vehicle {
    constructor(
        brand: string,
        model: string,
        year: number,
        public doors: number,
        public isElectric: boolean
    ) {
        super(brand, model, year); // Call parent constructor
    }

    // Override method
    start(): string {
        return `${super.start()} Vroom!`; // Call parent method
    }

    honk(): string {
        return "Beep beep!";
    }
}

const car = new Car("Tesla", "Model 3", 2024, 4, true);
console.log(car.start());
console.log(car.getInfo());
console.log(car.honk());
```

### Method Overriding
```typescript
class Animal {
    constructor(public name: string) {}

    makeSound(): string {
        return "Some generic animal sound";
    }

    move(): string {
        return `${this.name} is moving`;
    }
}

class Dog extends Animal {
    constructor(name: string, public breed: string) {
        super(name);
    }

    // Override
    makeSound(): string {
        return "Woof! Woof!";
    }

    // New method
    fetch(): string {
        return `${this.name} is fetching the ball`;
    }
}
```

## 7. Abstract Classes 🎭

Abstract classes cannot be instantiated - they serve as base classes:

```typescript
abstract class Shape {
    constructor(public color: string) {}

    // Abstract method - must be implemented by derived classes
    abstract calculateArea(): number;

    // Regular method - can have implementation
    display(): void {
        console.log(`This is a ${this.color} shape with area ${this.calculateArea()}`);
    }
}

class Circle extends Shape {
    constructor(color: string, public radius: number) {
        super(color);
    }

    calculateArea(): number {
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

    calculateArea(): number {
        return this.width * this.height;
    }
}

// const shape = new Shape("red"); // Error: Cannot create instance of abstract class
const circle = new Circle("blue", 5);
const rect = new Rectangle("red", 4, 6);

circle.display();
rect.display();
```

## 8. Interfaces with Classes 📄

### Implementing Interfaces
```typescript
interface Drawable {
    draw(): void;
}

interface Movable {
    move(dx: number, dy: number): void;
}

interface Resizable {
    resize(factor: number): void;
}

class Circle2 implements Drawable, Movable, Resizable {
    constructor(
        public x: number,
        public y: number,
        public radius: number
    ) {}

    draw(): void {
        console.log(`Drawing circle at (${this.x}, ${this.y}) with radius ${this.radius}`);
    }

    move(dx: number, dy: number): void {
        this.x += dx;
        this.y += dy;
    }

    resize(factor: number): void {
        this.radius *= factor;
    }
}
```

### Interface for Constructor
```typescript
interface ClockConstructor {
    new (hour: number, minute: number): ClockInterface;
}

interface ClockInterface {
    tick(): void;
}

class DigitalClock implements ClockInterface {
    constructor(public hour: number, public minute: number) {}

    tick(): void {
        console.log(`${this.hour}:${this.minute} - beep beep`);
    }
}

function createClock(
    ctor: ClockConstructor,
    hour: number,
    minute: number
): ClockInterface {
    return new ctor(hour, minute);
}
```

## 9. Static Members ⚡

Static members belong to the class itself, not to instances:

```typescript
class MathUtils {
    static readonly PI: number = 3.14159;
    static readonly E: number = 2.71828;

    static add(a: number, b: number): number {
        return a + b;
    }

    static multiply(a: number, b: number): number {
        return a * b;
    }

    private static instanceCount: number = 0;

    constructor() {
        MathUtils.instanceCount++;
    }

    static getInstanceCount(): number {
        return MathUtils.instanceCount;
    }
}

console.log(MathUtils.PI); // 3.14159
console.log(MathUtils.add(5, 3)); // 8

const m1 = new MathUtils();
const m2 = new MathUtils();
console.log(MathUtils.getInstanceCount()); // 2
```

## 10. Polymorphism 🔄

```typescript
abstract class Employee {
    constructor(public name: string, protected salary: number) {}

    abstract calculateBonus(): number;

    getInfo(): string {
        return `${this.name} earns $${this.salary}`;
    }
}

class Developer extends Employee {
    constructor(name: string, salary: number, public skills: string[]) {
        super(name, salary);
    }

    calculateBonus(): number {
        return this.salary * 0.1 + this.skills.length * 1000;
    }
}

class Manager extends Employee {
    constructor(name: string, salary: number, public teamSize: number) {
        super(name, salary);
    }

    calculateBonus(): number {
        return this.salary * 0.2 + this.teamSize * 500;
    }
}

const employees: Employee[] = [
    new Developer("Alice", 80000, ["TypeScript", "React"]),
    new Manager("Bob", 100000, 5)
];

employees.forEach(emp => {
    console.log(`${emp.getInfo()}, Bonus: $${emp.calculateBonus()}`);
});
```

## 11. Method Overloading in Classes 🔢

```typescript
class Calculator {
    // Overload signatures
    add(a: number, b: number): number;
    add(a: string, b: string): string;
    add(a: number[]): number;
    add(a: any, b?: any): any {
        if (typeof a === "number" && typeof b === "number") {
            return a + b;
        } else if (typeof a === "string" && typeof b === "string") {
            return a + b;
        } else if (Array.isArray(a)) {
            return a.reduce((sum, n) => sum + n, 0);
        }
        throw new Error("Invalid arguments");
    }
}

const calc = new Calculator();
console.log(calc.add(5, 3));      // 8
console.log(calc.add("Hello", " World")); // "Hello World"
console.log(calc.add([1, 2, 3])); // 6
```

## 12. Singletons 🎯

```typescript
class Database {
    private static instance: Database;
    private connection: string = "";

    private constructor() {
        // Private constructor prevents direct instantiation
    }

    static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    connect(connectionString: string): void {
        this.connection = connectionString;
        console.log(`Connected to ${connectionString}`);
    }

    query(sql: string): void {
        console.log(`Executing: ${sql} on ${this.connection}`);
    }
}

// const db = new Database(); // Error: Constructor is private
const db1 = Database.getInstance();
const db2 = Database.getInstance();

console.log(db1 === db2); // true (same instance)
```

## 13. Best Practices 🌟

### 1. Use Access Modifiers
```typescript
class User {
    constructor(
        public name: string,
        private password: string,
        protected role: string
    ) {}
    // Always specify access level
}
```

### 2. Prefer Readonly for Immutable Properties
```typescript
class Config {
    constructor(
        public readonly apiUrl: string,
        public readonly timeout: number
    ) {}
}
```

### 3. Use Getters/Setters for Computed Properties
```typescript
class Rectangle {
    constructor(public width: number, public height: number) {}

    get area(): number {
        return this.width * this.height;
    }

    get perimeter(): number {
        return 2 * (this.width + this.height);
    }
}
```

### 4. Favor Composition over Inheritance
```typescript
class Engine {
    start() { console.log("Engine started"); }
}

class Wheels {
    rotate() { console.log("Wheels rotating"); }
}

class Car {
    private engine = new Engine();
    private wheels = new Wheels();

    drive() {
        this.engine.start();
        this.wheels.rotate();
        console.log("Car moving");
    }
}
```

## Key Takeaways 🎯

After this module, you should understand:
- ✅ Class declaration and instantiation
- ✅ Access modifiers (public, private, protected)
- ✅ Parameter properties shorthand
- ✅ Getters and setters
- ✅ Inheritance and method overriding
- ✅ Abstract classes
- ✅ Interface implementation
- ✅ Static members
- ✅ Polymorphism
- ✅ Singleton pattern
- ✅ Best practices

## Practice Questions 🤔

1. What's the difference between private and protected?
2. When would you use an abstract class instead of an interface?
3. How do parameter properties simplify class definitions?
4. Why use getters and setters instead of public properties?
5. What's the purpose of the `super` keyword?
6. How does polymorphism improve code flexibility?
7. When would you implement the singleton pattern?