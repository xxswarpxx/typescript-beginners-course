/**
 * Module 02: Interfaces and Types
 * Example 1: Basic Interfaces
 */

// ==============================================
// 1. BASIC INTERFACE
// ==============================================

interface Person {
    name: string;
    age: number;
    email: string;
}

console.log("=".repeat(60));
console.log("BASIC INTERFACE");
console.log("=".repeat(60));

// Creating objects that implement the interface
const alice: Person = {
    name: "Alice",
    age: 25,
    email: "alice@email.com"
};

const bob: Person = {
    name: "Bob",
    age: 30,
    email: "bob@email.com"
};

console.log("Person objects:");
console.log("  Alice:", alice);
console.log("  Bob:", bob);

// Function that uses the interface
function greetPerson(person: Person): string {
    return `Hello, ${person.name}! You are ${person.age} years old.`;
}

console.log("\n" + greetPerson(alice));
console.log(greetPerson(bob));

// ==============================================
// 2. OPTIONAL PROPERTIES
// ==============================================

interface User {
    id: number;
    username: string;
    email: string;
    fullName?: string;  // Optional
    phone?: string;      // Optional
    isActive?: boolean;  // Optional
}

console.log("\n" + "=".repeat(60));
console.log("OPTIONAL PROPERTIES");
console.log("=".repeat(60));

const user1: User = {
    id: 1,
    username: "john_doe",
    email: "john@email.com",
    fullName: "John Doe",
    isActive: true
};

const user2: User = {
    id: 2,
    username: "jane_smith",
    email: "jane@email.com"
    // fullName and isActive are optional, so this is fine
};

console.log("User 1 (with optional fields):", user1);
console.log("User 2 (without optional fields):", user2);

// Function handling optional properties
function displayUser(user: User): void {
    console.log(`  ID: ${user.id}`);
    console.log(`  Username: ${user.username}`);
    console.log(`  Email: ${user.email}`);
    if (user.fullName) {
        console.log(`  Full Name: ${user.fullName}`);
    }
    if (user.phone) {
        console.log(`  Phone: ${user.phone}`);
    }
    console.log(`  Status: ${user.isActive ? 'Active' : 'Inactive'}`);
}

console.log("\nUser 1 details:");
displayUser(user1);
console.log("\nUser 2 details:");
displayUser(user2);

// ==============================================
// 3. READONLY PROPERTIES
// ==============================================

interface Point {
    readonly x: number;
    readonly y: number;
    label?: string;
}

console.log("\n" + "=".repeat(60));
console.log("READONLY PROPERTIES");
console.log("=".repeat(60));

const point: Point = { x: 10, y: 20, label: "Center" };
console.log("Point:", point);

// This would cause an error:
// point.x = 30; // Error: Cannot assign to 'x' because it is a read-only property

// But we can modify non-readonly properties
point.label = "New Center";
console.log("After modifying label:", point);

// Readonly array
const readOnlyArray: readonly number[] = [1, 2, 3, 4, 5];
console.log("\nReadonly array:", readOnlyArray);
// readOnlyArray.push(6); // Error: Property 'push' does not exist on type 'readonly number[]'

// Readonly in classes
class CircleClass {  // Renamed from Circle to CircleClass
    readonly PI: number = 3.14159;
    constructor(public radius: number) {}
    
    get area(): number {
        return this.PI * this.radius ** 2;
    }
}

const circle = new CircleClass(5);
console.log("\nCircle:");
console.log(`  Radius: ${circle.radius}`);
console.log(`  Area: ${circle.area.toFixed(2)}`);
// circle.PI = 3.14; // Error: Cannot assign to 'PI' because it is a read-only property

// ==============================================
// 4. INTERFACE METHODS
// ==============================================

interface Counter {
    count: number;
    increment(): void;
    decrement(): void;
    reset(): void;
    getValue(): number;
}

console.log("\n" + "=".repeat(60));
console.log("INTERFACE METHODS");
console.log("=".repeat(60));

// Implementing the interface
const counter: Counter = {
    count: 0,
    increment() {
        this.count++;
        console.log(`  Count incremented to: ${this.count}`);
    },
    decrement() {
        this.count--;
        console.log(`  Count decremented to: ${this.count}`);
    },
    reset() {
        this.count = 0;
        console.log(`  Count reset to: ${this.count}`);
    },
    getValue() {
        return this.count;
    }
};

counter.increment();
counter.increment();
counter.decrement();
console.log(`  Current value: ${counter.getValue()}`);
counter.reset();

// ==============================================
// 5. NESTED INTERFACES
// ==============================================

interface Address {
    street: string;
    city: string;
    country: string;
    postalCode: string;
}

interface Contact {
    email: string;
    phone?: string;
}

interface Employee extends Person {
    employeeId: number;
    department: string;
    salary: number;
    address: Address;
    contact: Contact;
    skills: string[];
}

console.log("\n" + "=".repeat(60));
console.log("NESTED INTERFACES");
console.log("=".repeat(60));

const employee: Employee = {
    name: "Charlie Brown",
    age: 35,
    email: "charlie@company.com",
    employeeId: 12345,
    department: "Engineering",
    salary: 85000,
    address: {
        street: "123 Main St",
        city: "San Francisco",
        country: "USA",
        postalCode: "94105"
    },
    contact: {
        email: "charlie@company.com",
        phone: "555-1234"
    },
    skills: ["TypeScript", "React", "Node.js"]
};

console.log("Employee:", employee);
console.log(`  Works in: ${employee.department}`);
console.log(`  Lives at: ${employee.address.street}, ${employee.address.city}`);
console.log(`  Skills: ${employee.skills.join(", ")}`);

// ==============================================
// 6. INTERFACE EXTENSION
// ==============================================

interface Animal {
    name: string;
    age: number;
    eat(): void;
}

interface Mammal extends Animal {
    hasFur: boolean;
    giveBirth(): void;
}

interface Dog extends Mammal {
    breed: string;
    bark(): void;
}

console.log("\n" + "=".repeat(60));
console.log("INTERFACE EXTENSION");
console.log("=".repeat(60));

const myDog: Dog = {
    name: "Rex",
    age: 3,
    breed: "German Shepherd",
    hasFur: true,
    eat() {
        console.log(`  ${this.name} is eating`);
    },
    giveBirth() {
        console.log(`  ${this.name} is giving birth`);
    },
    bark() {
        console.log(`  ${this.name} barks: Woof! Woof!`);
    }
};

myDog.eat();
myDog.bark();

// ==============================================
// 7. INTERFACE FOR FUNCTION TYPES
// ==============================================

interface MathOperation {
    (a: number, b: number): number;
}

interface StringTransformer {
    (input: string): string;
    description?: string;
}

console.log("\n" + "=".repeat(60));
console.log("FUNCTION INTERFACES");
console.log("=".repeat(60));

const add: MathOperation = (x, y) => x + y;
const subtract: MathOperation = (x, y) => x - y;
const multiply: MathOperation = (x, y) => x * y;

console.log("Math operations:");
console.log(`  add(5,3): ${add(5, 3)}`);
console.log(`  subtract(5,3): ${subtract(5, 3)}`);
console.log(`  multiply(5,3): ${multiply(5, 3)}`);

// Function interface with properties
const toUpperCase: StringTransformer = (input) => input.toUpperCase();
toUpperCase.description = "Converts string to uppercase";

const reverse: StringTransformer = (input) => input.split('').reverse().join('');
reverse.description = "Reverses the string";

console.log("\nString transformers:");
console.log(`  ${toUpperCase.description}: ${toUpperCase("hello")}`);
console.log(`  ${reverse.description}: ${reverse("hello")}`);

// ==============================================
// 8. INDEX SIGNATURES
// ==============================================

interface StringDictionary {
    [key: string]: string;
}

interface NumberDictionary {
    [key: string]: number;
}

// Usamos MixedDictionary para demostrar su uso
interface MixedDictionary {
    [key: string]: string | number | boolean;
    readonly name: string;  // Can mix with known properties
}

console.log("\n" + "=".repeat(60));
console.log("INDEX SIGNATURES");
console.log("=".repeat(60));

const colors: StringDictionary = {
    red: "#FF0000",
    green: "#00FF00",
    blue: "#0000FF"
};

console.log("Color dictionary:");
Object.entries(colors).forEach(([color, hex]) => {
    console.log(`  ${color}: ${hex}`);
});

const scores: NumberDictionary = {
    math: 95,
    physics: 88,
    chemistry: 92
};

console.log("\nScores dictionary:");
Object.entries(scores).forEach(([subject, score]) => {
    console.log(`  ${subject}: ${score}`);
});

// Dynamic property access
colors["yellow"] = "#FFFF00";
colors["purple"] = "#800080";
console.log("\nAdded colors:", colors);

// Demostramos MixedDictionary
const mixed: MixedDictionary = {
    name: "Mixed Dictionary",
    age: 30,
    isActive: true,
    score: 95.5
};
console.log("\nMixed dictionary:", mixed);

// ==============================================
// 9. INTERFACE VS TYPE (COMPARISON)
// ==============================================

// Interface can be extended
interface Shape {
    color: string;
}

interface Square extends Shape {
    side: number;
}

// Type can use unions and intersections
type CircleType = {  // Renamed from Circle to CircleType
    radius: number;
} & Shape;

// Usamos ShapeType para demostrar su uso
type ShapeType = Square | CircleType;

console.log("\n" + "=".repeat(60));
console.log("INTERFACE VS TYPE");
console.log("=".repeat(60));

const square: Square = {
    color: "red",
    side: 5
};

const circle2: CircleType = {  // Usamos CircleType en lugar de Circle
    color: "blue",
    radius: 3
};

console.log("Square:", square);
console.log("Circle:", circle2);

// Demostramos ShapeType con un ejemplo de type guard
function printShapeInfo(shape: ShapeType): void {
    if ('side' in shape) {
        console.log(`  Square - Color: ${shape.color}, Side: ${shape.side}`);
    } else {
        console.log(`  Circle - Color: ${shape.color}, Radius: ${shape.radius}`);
    }
}

console.log("\nShapeType demonstration:");
printShapeInfo(square);
printShapeInfo(circle2);

// ==============================================
// 10. PRACTICAL EXAMPLE: API RESPONSE
// ==============================================

interface ApiResponse<T> {
    status: "success" | "error";
    data?: T;
    error?: {
        code: number;
        message: string;
    };
    timestamp: Date;
}

interface Product {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
}

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL: API RESPONSE");
console.log("=".repeat(60));

const successResponse: ApiResponse<Product[]> = {
    status: "success",
    data: [
        { id: 1, name: "Laptop", price: 999.99, inStock: true },
        { id: 2, name: "Mouse", price: 29.99, inStock: true }
    ],
    timestamp: new Date()
};

const errorResponse: ApiResponse<null> = {
    status: "error",
    error: {
        code: 404,
        message: "Products not found"
    },
    timestamp: new Date()
};

console.log("Success response:", successResponse);
console.log("Error response:", errorResponse);

export {};