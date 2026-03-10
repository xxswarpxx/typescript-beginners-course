# Module 02: Interfaces and Types - Solutions

## Solution 1: Basic Interface Creation

```typescript
// Define interfaces
interface Book {
    title: string;
    author: string;
    year: number;
    isbn: string;
}

interface Movie {
    title: string;
    director: string;
    year: number;
    rating: number;
}

interface Song {
    title: string;
    artist: string;
    duration: string; // Format: "mm:ss"
    album: string;
}

// Create objects
const book: Book = {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    year: 1937,
    isbn: "978-0547928227"
};

const movie: Movie = {
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    rating: 8.8
};

const song: Song = {
    title: "Bohemian Rhapsody",
    artist: "Queen",
    duration: "5:55",
    album: "A Night at the Opera"
};

// Display objects
console.log("=== BASIC INTERFACES ===\n");

console.log(`Book: "${book.title}" by ${book.author} (${book.year}) - ISBN: ${book.isbn}`);
console.log(`Movie: "${movie.title}" directed by ${movie.director} (${movie.year}) - Rating: ${movie.rating}/10`);
console.log(`Song: "${song.title}" by ${song.artist} (${song.duration}) - Album: "${song.album}"`);

// Additional: Array of books
const books: Book[] = [
    { title: "1984", author: "George Orwell", year: 1949, isbn: "978-0451524935" },
    { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, isbn: "978-0446310789" },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, isbn: "978-0743273565" }
];

console.log("\n=== BOOK COLLECTION ===");
books.forEach(b => console.log(`  - ${b.title} (${b.year})`));
```

## Solution 2: Optional and Readonly Properties

```typescript
// Define interface with optional and readonly properties
interface User {
    readonly id: number;
    name: string;
    email: string;
    phone?: string;
    address?: string;
}

// Create users
const user1: User = {
    id: 1,
    name: "Alice",
    email: "alice@email.com",
    phone: "555-1234"
};

const user2: User = {
    id: 2,
    name: "Bob",
    email: "bob@email.com"
    // phone is optional, so this is fine
};

const user3: User = {
    id: 3,
    name: "Charlie",
    email: "charlie@email.com",
    address: "123 Main St, New York, NY 10001"
};

console.log("=== OPTIONAL AND READONLY PROPERTIES ===\n");

console.log("User 1:", user1);
console.log("User 2:", user2);
console.log("User 3:", user3);

// Try to modify readonly property (will cause error)
console.log("\n=== TRYING TO MODIFY READONLY ===");
console.log("Attempting to change user1.id...");

// This would cause a compilation error:
// user1.id = 100; // Error: Cannot assign to 'id' because it is a read-only property

console.log("✓ Compilation error: Cannot assign to readonly property");

// But we can modify non-readonly properties
user1.name = "Alicia";
user1.phone = "555-5678";

console.log("\n=== AFTER MODIFICATIONS ===");
console.log("User 1 updated:", user1);

// Function that accepts users with optional properties
function displayUserInfo(user: User): string {
    let info = `ID: ${user.id} - ${user.name}, ${user.email}`;
    if (user.phone) {
        info += `, 📞 ${user.phone}`;
    }
    if (user.address) {
        info += `, 📍 ${user.address}`;
    }
    return info;
}

console.log("\n=== FORMATTED USER INFO ===");
console.log(displayUserInfo(user1));
console.log(displayUserInfo(user2));
console.log(displayUserInfo(user3));
```

## Solution 3: Extending Interfaces

```typescript
// Base interface
interface Vehicle {
    make: string;
    model: string;
    year: number;
}

// Extended interfaces
interface Car extends Vehicle {
    doors: number;
    isElectric: boolean;
}

interface Motorcycle extends Vehicle {
    hasSidecar: boolean;
    engineSize: number; // in cc
}

interface Truck extends Vehicle {
    capacity: number; // in kg
    axles: number;
}

// Create objects
const car: Car = {
    make: "Tesla",
    model: "Model 3",
    year: 2024,
    doors: 4,
    isElectric: true
};

const motorcycle: Motorcycle = {
    make: "Harley-Davidson",
    model: "Sportster",
    year: 2023,
    hasSidecar: false,
    engineSize: 883
};

const truck: Truck = {
    make: "Ford",
    model: "F-150",
    year: 2022,
    capacity: 1500,
    axles: 2
};

console.log("=== EXTENDING INTERFACES ===\n");

console.log(`Car: ${car.year} ${car.make} ${car.model} (${car.doors} doors, ${car.isElectric ? 'Electric' : 'Gas'})`);
console.log(`Motorcycle: ${motorcycle.year} ${motorcycle.make} ${motorcycle.model} (${motorcycle.engineSize}cc, ${motorcycle.hasSidecar ? 'With' : 'No'} sidecar)`);
console.log(`Truck: ${truck.year} ${truck.make} ${truck.model} (Capacity: ${truck.capacity}kg, ${truck.axles} axles)`);

// Additional: Vehicle array with type guards
const vehicles: Vehicle[] = [car, motorcycle, truck];

console.log("\n=== VEHICLE INVENTORY ===");
vehicles.forEach(v => {
    console.log(`  - ${v.year} ${v.make} ${v.model}`);
});

// Function to get specific vehicle details
function getVehicleDetails(vehicle: Vehicle): string {
    if ('doors' in vehicle) {
        const c = vehicle as Car;
        return `Car: ${c.doors} doors, ${c.isElectric ? 'Electric' : 'Gas'}`;
    } else if ('engineSize' in vehicle) {
        const m = vehicle as Motorcycle;
        return `Motorcycle: ${m.engineSize}cc, ${m.hasSidecar ? 'with sidecar' : 'no sidecar'}`;
    } else if ('capacity' in vehicle) {
        const t = vehicle as Truck;
        return `Truck: ${t.capacity}kg capacity, ${t.axles} axles`;
    }
    return "Unknown vehicle type";
}

console.log("\n=== VEHICLE DETAILS ===");
vehicles.forEach(v => {
    console.log(`  ${v.make} ${v.model}: ${getVehicleDetails(v)}`);
});
```

## Solution 4: Union Types

```typescript
// Define union types
type ID = number | string;
type Status = "pending" | "processing" | "completed" | "failed";
type PaymentMethod = "credit" | "debit" | "paypal" | "cash";

// Order interface
interface Order {
    id: ID;
    status: Status;
    paymentMethod: PaymentMethod;
    amount: number;
    items: string[];
}

// Process order function
function processOrder(order: Order): string {
    // Validate payment method
    const validPaymentMethods: PaymentMethod[] = ["credit", "debit", "paypal", "cash"];
    if (!validPaymentMethods.includes(order.paymentMethod)) {
        return `Order #${order.id} failed: Invalid payment method`;
    }

    // Process based on status
    switch (order.status) {
        case "pending":
            return `Order #${order.id} is pending payment of $${order.amount}`;
        case "processing":
            return `Order #${order.id} is being prepared for shipping`;
        case "completed":
            return `Order #${order.id} has been delivered`;
        case "failed":
            return `Order #${order.id} failed: Please contact support`;
        default:
            return `Order #${order.id} has unknown status`;
    }
}

// Test orders
const orders: Order[] = [
    {
        id: 123,
        status: "completed",
        paymentMethod: "credit",
        amount: 299.99,
        items: ["Laptop", "Mouse"]
    },
    {
        id: "ABC456",
        status: "pending",
        paymentMethod: "paypal",
        amount: 89.99,
        items: ["Keyboard", "Headphones"]
    },
    {
        id: 789,
        status: "failed",
        paymentMethod: "bitcoin" as PaymentMethod, // This will cause type error!
        amount: 150.00,
        items: ["Monitor"]
    }
];

console.log("=== UNION TYPES ===\n");

orders.forEach(order => {
    console.log(processOrder(order));
});

// Type checking at compile time
console.log("\n=== TYPE SAFETY ===");
console.log("✓ ID can be number or string");
console.log("✓ Status limited to 4 values");
console.log("✓ PaymentMethod limited to 4 values");

// Function demonstrating union type parameters
function formatId(id: ID): string {
    if (typeof id === "number") {
        return `NUM-${id.toString().padStart(5, '0')}`;
    } else {
        return `STR-${id.toUpperCase()}`;
    }
}

console.log("\n=== FORMATTED IDs ===");
console.log(`123 → ${formatId(123)}`);
console.log(`"abc" → ${formatId("abc")}`);
```

## Solution 5: Intersection Types

```typescript
// Base types
type Person = {
    name: string;
    age: number;
};

type Address = {
    street: string;
    city: string;
    zipCode: string;
};

type Contact = {
    email: string;
    phone: string;
};

// Intersection type
type Customer = Person & Address & Contact;

// Create customer
const customer: Customer = {
    name: "Alice Johnson",
    age: 28,
    street: "123 Main St",
    city: "New York",
    zipCode: "10001",
    email: "alice@email.com",
    phone: "555-1234"
};

console.log("=== INTERSECTION TYPES ===\n");

console.log("Customer:");
console.log(`  Name: ${customer.name}`);
console.log(`  Age: ${customer.age}`);
console.log(`  Street: ${customer.street}`);
console.log(`  City: ${customer.city}`);
console.log(`  ZIP: ${customer.zipCode}`);
console.log(`  Email: ${customer.email}`);
console.log(`  Phone: ${customer.phone}`);

// Function that requires all three types
function sendMarketingMaterial(customer: Customer): void {
    console.log(`\n📧 Sending email to ${customer.email}`);
    console.log(`📦 Shipping to ${customer.street}, ${customer.city} ${customer.zipCode}`);
    console.log(`📞 Will call ${customer.phone} for confirmation`);
}

sendMarketingMaterial(customer);

// Partial customer (some fields optional)
type PartialCustomer = Partial<Customer>;

const draftCustomer: PartialCustomer = {
    name: "Bob Smith",
    email: "bob@email.com"
    // Other fields are optional
};

console.log("\n=== PARTIAL CUSTOMER ===");
console.log("Draft customer:", draftCustomer);

// Pick specific fields
type CustomerSummary = Pick<Customer, "name" | "email">;

const summary: CustomerSummary = {
    name: customer.name,
    email: customer.email
};

console.log("\n=== CUSTOMER SUMMARY ===");
console.log(summary);

// Omit specific fields
type CustomerWithoutAddress = Omit<Customer, "street" | "city" | "zipCode">;

const contactOnly: CustomerWithoutAddress = {
    name: customer.name,
    age: customer.age,
    email: customer.email,
    phone: customer.phone
};

console.log("\n=== CONTACT ONLY ===");
console.log(contactOnly);
```

## Solution 6: Discriminated Unions

```typescript
// Discriminated union types
interface Circle {
    kind: "circle";
    radius: number;
}

interface Rectangle {
    kind: "rectangle";
    width: number;
    height: number;
}

interface Triangle {
    kind: "triangle";
    base: number;
    height: number;
}

// Union type
type Shape = Circle | Rectangle | Triangle;

// Type guard functions
function isCircle(shape: Shape): shape is Circle {
    return shape.kind === "circle";
}

function isRectangle(shape: Shape): shape is Rectangle {
    return shape.kind === "rectangle";
}

function isTriangle(shape: Shape): shape is Triangle {
    return shape.kind === "triangle";
}

// Calculate area function
function calculateArea(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "rectangle":
            return shape.width * shape.height;
        case "triangle":
            return 0.5 * shape.base * shape.height;
        default:
            // Exhaustive check - ensures all cases handled
            const _exhaustiveCheck: never = shape;
            return _exhaustiveCheck;
    }
}

// Describe shape function
function describeShape(shape: Shape): string {
    if (isCircle(shape)) {
        return `Circle (radius ${shape.radius})`;
    } else if (isRectangle(shape)) {
        return `Rectangle (${shape.width} x ${shape.height})`;
    } else if (isTriangle(shape)) {
        return `Triangle (base ${shape.base}, height ${shape.height})`;
    }
    return "Unknown shape";
}

// Test shapes
const shapes: Shape[] = [
    { kind: "circle", radius: 5 },
    { kind: "rectangle", width: 4, height: 6 },
    { kind: "triangle", base: 3, height: 4 },
    { kind: "circle", radius: 3 },
    { kind: "rectangle", width: 5, height: 5 } // Square
];

console.log("=== DISCRIMINATED UNIONS ===\n");

shapes.forEach(shape => {
    const description = describeShape(shape);
    const area = calculateArea(shape);
    console.log(`${description}: Area = ${area.toFixed(2)}`);
});

// Function that uses exhaustive checking
function getShapeType(shape: Shape): string {
    switch (shape.kind) {
        case "circle":
            return "🟢 Circle";
        case "rectangle":
            return "🔷 Rectangle";
        case "triangle":
            return "🔺 Triangle";
        default:
            // If we add a new shape type, TypeScript will error here
            const _exhaustiveCheck: never = shape;
            return _exhaustiveCheck;
    }
}

console.log("\n=== SHAPE TYPES ===");
shapes.forEach(shape => {
    console.log(`  ${getShapeType(shape)}`);
});

// Calculate total area
const totalArea = shapes.reduce((sum, shape) => sum + calculateArea(shape), 0);
console.log(`\nTotal area of all shapes: ${totalArea.toFixed(2)}`);
```

## Solution 7: Type Guards

```typescript
// Union type
type StringOrNumber = string | number;

// 1. typeof type guard
function process(value: StringOrNumber): string {
    if (typeof value === "number") {
        return `Number doubled = ${value * 2}`;
    } else {
        return `Uppercase = ${value.toUpperCase()}`;
    }
}

// 2. Classes for instanceof guard
class Dog {
    bark() {
        return "Woof!";
    }
}

class Cat {
    meow() {
        return "Meow!";
    }
}

// 3. Interfaces for in operator guard
interface Car {
    drive(): string;
}

interface Boat {
    sail(): string;
}

// 4. Custom type guard
interface Fish {
    swim(): string;
    layEggs(): boolean;
}

interface Bird {
    fly(): string;
    layEggs(): boolean;
}

function isFish(pet: Fish | Bird): pet is Fish {
    return (pet as Fish).swim !== undefined;
}

// Test all type guards
console.log("=== TYPE GUARDS ===\n");

// typeof guard test
console.log("typeof guard:");
console.log(`  process(42): ${process(42)}`);
console.log(`  process("hello"): ${process("hello")}`);
console.log();

// instanceof guard test
const dog = new Dog();
const cat = new Cat();

function makeSound(animal: Dog | Cat): string {
    if (animal instanceof Dog) {
        return animal.bark();
    } else {
        return animal.meow();
    }
}

console.log("instanceof guard:");
console.log(`  Dog says: ${makeSound(dog)}`);
console.log(`  Cat says: ${makeSound(cat)}`);
console.log();

// in operator guard test
const car: Car = {
    drive: () => "Car drives at 100 mph"
};

const boat: Boat = {
    sail: () => "Boat sails at 30 knots"
};

function operate(vehicle: Car | Boat): string {
    if ("drive" in vehicle) {
        return vehicle.drive();
    } else {
        return vehicle.sail();
    }
}

console.log("in operator guard:");
console.log(`  ${operate(car)}`);
console.log(`  ${operate(boat)}`);
console.log();

// Custom type guard test
const fish: Fish = {
    swim: () => "Fish swims in water",
    layEggs: () => true
};

const bird: Bird = {
    fly: () => "Bird flies in sky",
    layEggs: () => true
};

function move(pet: Fish | Bird): string {
    if (isFish(pet)) {
        return pet.swim();
    } else {
        return pet.fly();
    }
}

console.log("custom type guard:");
console.log(`  Fish: ${move(fish)}`);
console.log(`  Bird: ${move(bird)}`);

// Multiple type guards
function processInput(input: string | number | boolean | null): string {
    // Null check
    if (input === null) {
        return "No input provided";
    }
    
    // Type guards
    if (typeof input === "string") {
        return `String length: ${input.length}`;
    } else if (typeof input === "number") {
        return `Number squared: ${input * input}`;
    } else if (typeof input === "boolean") {
        return `Boolean: ${input ? "true" : "false"}`;
    }
    
    return "Unknown type";
}

console.log("\n=== MULTIPLE TYPE GUARDS ===");
console.log(processInput("hello"));
console.log(processInput(42));
console.log(processInput(true));
console.log(processInput(null));
```


## Solution 8: Index Signatures

```typescript
// Basic dictionary interface
interface Dictionary {
    [key: string]: string;
}

// Number map interface
interface NumberMap {
    [key: string]: number;
}

// Grade book interface with index signature and regular property
interface GradeBook {
    readonly teacher: string;
    [studentName: string]: number[] | string;  // Can be number[] or string (for teacher)
}

// 2D dictionary
interface NestedDictionary {
    [category: string]: {
        [key: string]: string;
    };
}

console.log("=== INDEX SIGNATURES ===\n");

// 1. Dictionary example
const colors: Dictionary = {
    "red": "#FF0000",
    "green": "#00FF00",
    "blue": "#0000FF",
    "black": "#000000",
    "white": "#FFFFFF"
};

console.log("Dictionary (color hex codes):");
Object.entries(colors).forEach(([color, hex]) => {
    console.log(`  ${color.padEnd(5)} → ${hex}`);
});

// 2. Number map example
const inventory: NumberMap = {
    "apples": 5,
    "oranges": 3,
    "bananas": 7,
    "grapes": 12,
    "pears": 4
};

console.log("\nNumberMap (inventory counts):");
Object.entries(inventory).forEach(([item, count]) => {
    console.log(`  ${item.padEnd(7)} → ${count}`);
});

// 3. Grade book example
const gradeBook: GradeBook = {
    teacher: "Mr. Smith",
    "Alice": [85, 92, 78],
    "Bob": [88, 76, 95],
    "Charlie": [90, 87, 91],
    "Diana": [94, 89, 93]
};

console.log("\nGradeBook (Teacher: " + gradeBook.teacher + "):");
Object.entries(gradeBook).forEach(([student, grades]) => {
    if (student !== "teacher") {
        const gradeArray = grades as number[];
        const average = gradeArray.reduce((a, b) => a + b, 0) / gradeArray.length;
        console.log(`  ${student.padEnd(7)} → [${gradeArray.join(", ")}] (avg: ${average.toFixed(1)})`);
    }
});

// 4. Nested dictionary example
const translations: NestedDictionary = {
    "greetings": {
        "hello": "hola",
        "goodbye": "adiós",
        "good morning": "buenos días"
    },
    "colors": {
        "red": "rojo",
        "blue": "azul",
        "green": "verde"
    },
    "days": {
        "monday": "lunes",
        "tuesday": "martes",
        "wednesday": "miércoles"
    }
};

console.log("\nNestedDictionary (Spanish translations):");
Object.entries(translations).forEach(([category, words]) => {
    console.log(`  ${category}:`);
    Object.entries(words).forEach(([english, spanish]) => {
        console.log(`    ${english.padEnd(12)} → ${spanish}`);
    });
});

// 5. Dynamic property access
function addToDictionary(dict: Dictionary, key: string, value: string): void {
    dict[key] = value;
    console.log(`  Added: ${key} → ${value}`);
}

console.log("\n=== DYNAMIC ADDITIONS ===");
addToDictionary(colors, "purple", "#800080");
addToDictionary(colors, "orange", "#FFA500");
console.log("Updated colors:", Object.keys(colors).length, "total");

// 6. Readonly index signature
interface ReadonlyDictionary {
    readonly [key: string]: string;
}

const readonlyDict: ReadonlyDictionary = {
    "api": "https://api.example.com",
    "version": "1.0.0"
};

// readonlyDict["api"] = "new url"; // Error: Index signature in type 'ReadonlyDictionary' only permits reading

console.log("\n=== READONLY DICTIONARY ===");
console.log("  ReadonlyDict:", readonlyDict);

// 7. Generic index signature
interface GenericMap<T> {
    [key: string]: T;
}

const stringMap: GenericMap<string> = {
    "key1": "value1",
    "key2": "value2"
};

const numberMap: GenericMap<number> = {
    "count1": 10,
    "count2": 20
};

console.log("\n=== GENERIC MAPS ===");
console.log("  StringMap:", stringMap);
console.log("  NumberMap:", numberMap);
```

## Solution 9: Function Interfaces

```typescript

// 1. Binary operation interface
interface BinaryOperation {
    (a: number, b: number): number;
}

// 2. String formatter interface
interface StringFormatter {
    (input: string): string;
}

// 3. Logger interface with multiple signatures
interface Logger {
    (message: string): void;
    (level: string, message: string): void;
    (level: string, message: string, ...meta: any[]): void;
}

// 4. Event handler interface with properties
interface EventHandler {
    (event: string, data?: any): void;
    handlerId?: number;
    name?: string;
}

console.log("=== FUNCTION INTERFACES ===\n");

// Implement binary operations
const add: BinaryOperation = (a, b) => a + b;
const subtract: BinaryOperation = (a, b) => a - b;
const multiply: BinaryOperation = (a, b) => a * b;
const divide: BinaryOperation = (a, b) => {
    if (b === 0) throw new Error("Cannot divide by zero");
    return a / b;
};
const power: BinaryOperation = (a, b) => Math.pow(a, b);

console.log("Binary Operations:");
console.log(`  5 + 3 = ${add(5, 3)}`);
console.log(`  5 - 3 = ${subtract(5, 3)}`);
console.log(`  5 × 3 = ${multiply(5, 3)}`);
console.log(`  10 ÷ 2 = ${divide(10, 2)}`);
console.log(`  5² = ${power(5, 2)}`);

// Implement string formatters
const toUpperCase: StringFormatter = (input) => input.toUpperCase();
const toLowerCase: StringFormatter = (input) => input.toLowerCase();
const capitalize: StringFormatter = (input) => {
    if (input.length === 0) return input;
    return input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
};
const reverse: StringFormatter = (input) => input.split('').reverse().join('');

console.log("\nString Formatters:");
console.log(`  "hello" → ${toUpperCase("hello")}`);
console.log(`  "WORLD" → ${toLowerCase("WORLD")}`);
console.log(`  "hELlO" → ${capitalize("hELlO")}`);
console.log(`  "hello" → ${reverse("hello")}`);

// Implement logger with multiple signatures
const logger: Logger = (levelOrMessage: string, message?: string, ...meta: any[]) => {
    const timestamp = new Date().toISOString();
    
    if (message === undefined) {
        // Single parameter version
        console.log(`[${timestamp}] INFO: ${levelOrMessage}`);
    } else if (meta.length === 0) {
        // Two parameter version
        console.log(`[${timestamp}] ${levelOrMessage.toUpperCase()}: ${message}`);
    } else {
        // Three+ parameter version
        console.log(`[${timestamp}] ${levelOrMessage.toUpperCase()}: ${message}`, ...meta);
    }
};

console.log("\nLogger:");
logger("Application started");
logger("error", "Database connection failed");
logger("debug", "User logged in", { userId: 123, role: "admin" });

// Implement event handlers with properties
function createEventHandler(name: string): EventHandler {
    const handler: EventHandler = (event: string, data?: any) => {
        console.log(`[${handler.name}] Event '${event}' received:`, data);
    };
    
    handler.name = name;
    handler.handlerId = Math.floor(Math.random() * 1000);
    
    return handler;
}

const clickHandler = createEventHandler("ClickHandler");
const keypressHandler = createEventHandler("KeypressHandler");

console.log("\nEvent Handlers:");
clickHandler("click", { x: 100, y: 200 });
keypressHandler("keydown", { key: "Enter" });

console.log(`\nHandler properties:`);
console.log(`  ClickHandler ID: ${clickHandler.handlerId}, Name: ${clickHandler.name}`);
console.log(`  KeypressHandler ID: ${keypressHandler.handlerId}, Name: ${keypressHandler.name}`);

// Function returning function (higher-order function)
interface MathOperationFactory {
    (operation: string): BinaryOperation;
}

const createOperation: MathOperationFactory = (operation) => {
    switch (operation) {
        case "add": return (a, b) => a + b;
        case "subtract": return (a, b) => a - b;
        case "multiply": return (a, b) => a * b;
        case "divide": return (a, b) => a / b;
        default: throw new Error(`Unknown operation: ${operation}`);
    }
};

console.log("\n=== FACTORY FUNCTIONS ===");
const adder = createOperation("add");
const multiplier = createOperation("multiply");
console.log(`  adder(10,5): ${adder(10, 5)}`);
console.log(`  multiplier(10,5): ${multiplier(10, 5)}`);
```


## Solution 10: Generic Interfaces


```typescript

// 1. Generic Box interface
interface Box<T> {
    value: T;
    getValue(): T;
    setValue(value: T): void;
}

// 2. Generic Pair interface
interface Pair<T, U> {
    first: T;
    second: U;
    swap(): Pair<U, T>;
    describe(): string;
}

// 3. Generic Result interface
interface Result<T> {
    success: boolean;
    data?: T;
    error?: string;
    code?: number;
}

// 4. Generic Repository interface
interface Repository<T> {
    findAll(): T[];
    findById(id: string | number): T | undefined;
    add(item: T): void;
    update(id: string | number, item: T): boolean;
    delete(id: string | number): boolean;
    count(): number;
}

console.log("=== GENERIC INTERFACES ===\n");

// Implement Box for different types
class SimpleBox<T> implements Box<T> {
    private _value: T;

    constructor(value: T) {
        this._value = value;
    }

    get value(): T {
        return this._value;
    }

    getValue(): T {
        return this._value;
    }

    setValue(value: T): void {
        this._value = value;
    }
}

const numberBox = new SimpleBox<number>(42);
const stringBox = new SimpleBox<string>("hello");
const booleanBox = new SimpleBox<boolean>(true);

console.log("Box implementations:");
console.log(`  Box<number>: ${numberBox.getValue()}`);
console.log(`  Box<string>: ${stringBox.getValue()}`);
console.log(`  Box<boolean>: ${booleanBox.getValue()}`);

// Implement Pair
class SimplePair<T, U> implements Pair<T, U> {
    constructor(public first: T, public second: U) {}

    swap(): Pair<U, T> {
        return new SimplePair(this.second, this.first);
    }

    describe(): string {
        return `(${this.first}, ${this.second})`;
    }
}

const pair1 = new SimplePair<string, number>("Alice", 25);
const pair2 = new SimplePair<number, boolean>(1, true);
const swapped = pair1.swap();

console.log("\nPair implementations:");
console.log(`  Pair<string, number>: ${pair1.describe()}`);
console.log(`  Pair<number, boolean>: ${pair2.describe()}`);
console.log(`  Swapped: ${swapped.describe()}`);

// Implement Result with type safety
function success<T>(data: T): Result<T> {
    return { success: true, data };
}

function failure<T>(error: string, code?: number): Result<T> {
    return { success: false, error, code };
}

const result1 = success<number>(42);
const result2 = success<string>("Operation completed");
const result3 = failure<number>("Not found", 404);

console.log("\nResult implementations:");
console.log(`  Success<number>:`, result1);
console.log(`  Success<string>:`, result2);
console.log(`  Failure:`, result3);

// Implement Repository for User type
interface User {
    id: number;
    name: string;
    email: string;
}

class UserRepository implements Repository<User> {
    private users: Map<number, User> = new Map();

    findAll(): User[] {
        return Array.from(this.users.values());
    }

    findById(id: string | number): User | undefined {
        const numId = typeof id === "string" ? parseInt(id) : id;
        return this.users.get(numId);
    }

    add(user: User): void {
        if (this.users.has(user.id)) {
            throw new Error(`User with id ${user.id} already exists`);
        }
        this.users.set(user.id, user);
    }

    update(id: string | number, user: User): boolean {
        const numId = typeof id === "string" ? parseInt(id) : id;
        if (!this.users.has(numId)) {
            return false;
        }
        this.users.set(numId, { ...user, id: numId });
        return true;
    }

    delete(id: string | number): boolean {
        const numId = typeof id === "string" ? parseInt(id) : id;
        return this.users.delete(numId);
    }

    count(): number {
        return this.users.size;
    }
}

// Test the repository
const userRepo = new UserRepository();

console.log("\nRepository<User>:");
userRepo.add({ id: 1, name: "Alice", email: "alice@email.com" });
userRepo.add({ id: 2, name: "Bob", email: "bob@email.com" });
userRepo.add({ id: 3, name: "Charlie", email: "charlie@email.com" });

console.log(`  Added: ${userRepo.count()} users`);
console.log(`  Find by ID 2:`, userRepo.findById(2));
console.log(`  Update user 2:`, userRepo.update(2, { id: 2, name: "Robert", email: "robert@email.com" }));
console.log(`  After update:`, userRepo.findById(2));
console.log(`  Delete user 3:`, userRepo.delete(3));
console.log(`  Final count: ${userRepo.count()}`);
console.log(`  All users:`, userRepo.findAll());

// Generic function with constraints
interface HasId {
    id: number;
}

function findById<T extends HasId>(items: T[], id: number): T | undefined {
    return items.find(item => item.id === id);
}

const users: User[] = [
    { id: 1, name: "Alice", email: "a@e.com" },
    { id: 2, name: "Bob", email: "b@e.com" }
];

console.log("\n=== GENERIC FUNCTION ===");
console.log("  findById(users, 1):", findById(users, 1));
```

## Solution 11: Interface vs Type Alias

```typescript

// 1. Same shape with interface and type
interface PointInterface {
    x: number;
    y: number;
}

type PointType = {
    x: number;
    y: number;
};

console.log("=== INTERFACE VS TYPE ALIAS ===\n");

console.log("Same shape:");
console.log("  interface PointInterface { x: number; y: number; }");
console.log("  type PointType = { x: number; y: number; }");

// 2. Extending
interface Point3DInterface extends PointInterface {
    z: number;
}

type Point3DType = PointType & {
    z: number;
};

const point1: Point3DInterface = { x: 1, y: 2, z: 3 };
const point2: Point3DType = { x: 4, y: 5, z: 6 };

console.log("\nExtending:");
console.log(`  Interface extends: Point3DInterface = { x:1, y:2, z:3 }`);
console.log(`  Type intersection: Point3DType = { x:4, y:5, z:6 }`);

// 3. Declaration merging (interfaces only)
interface User {
    name: string;
}

interface User {
    age: number;
}

// User now has both name and age
const mergedUser: User = {
    name: "Alice",
    age: 25
};

console.log("\nDeclaration merging (interfaces only):");
console.log("  interface User { name: string; }");
console.log("  interface User { age: number; }");
console.log("  // Results in: { name: string; age: number; }");
console.log("  Merged user:", mergedUser);

// 4. Computed properties (types only)
type Keys = "red" | "green" | "blue";
type ColorMap = {
    [K in Keys]: string;
};

const colors: ColorMap = {
    red: "#FF0000",
    green: "#00FF00",
    blue: "#0000FF"
};

console.log("\nComputed properties (types only):");
console.log("  type ColorMap = { [K in 'red'|'green'|'blue']: string }");
console.log("  ColorMap:", colors);

// 5. Union types (types only)
type ID = number | string;
type Status = "active" | "inactive" | "pending";
type Shape = Circle | Rectangle;

console.log("\nUnion types (types only):");
console.log("  type ID = number | string");
console.log("  type Status = 'active' | 'inactive' | 'pending'");

// 6. Primitive types (types only)
type Name = string;
type Age = number;
type IsActive = boolean;

console.log("\nPrimitive aliases (types only):");
console.log("  type Name = string");
console.log("  type Age = number");
console.log("  type IsActive = boolean");

// 7. Tuple types (types only)
type Point = [number, number];
type Person = [string, number, boolean];

const point: Point = [10, 20];
const person: Person = ["Alice", 25, true];

console.log("\nTuple types (types only):");
console.log("  type Point = [number, number] →", point);
console.log("  type Person = [string, number, boolean] →", person);

// 8. Function types comparison
interface MathOperationInterface {
    (a: number, b: number): number;
}

type MathOperationType = (a: number, b: number) => number;

const add1: MathOperationInterface = (a, b) => a + b;
const add2: MathOperationType = (a, b) => a + b;

console.log("\nFunction types:");
console.log("  interface MathOperationInterface { (a,b): number }");
console.log("  type MathOperationType = (a,b) => number");
console.log(`  Both work: add1(5,3)=${add1(5,3)}, add2(5,3)=${add2(5,3)}`);

// 9. When to use what
console.log("\n=== WHEN TO USE ===");
console.log("\n✅ Use INTERFACE when:");
console.log("  • Defining object shapes for public APIs");
console.log("  • You need declaration merging");
console.log("  • Working with classes (implements)");
console.log("  • You want better error messages");

console.log("\n✅ Use TYPE ALIAS when:");
console.log("  • Creating unions (|) or intersections (&)");
console.log("  • Working with primitive types");
console.log("  • Creating tuples");
console.log("  • Using mapped or conditional types");
console.log("  • You need computed properties");

// 10. Class implementation
interface Drawable {
    draw(): void;
}

type Renderable = {
    render(): void;
};

class Circle implements Drawable {
    draw() {
        console.log("  Drawing circle");
    }
}

class Square implements Renderable {
    render() {
        console.log("  Rendering square");
    }
}

console.log("\n=== CLASS IMPLEMENTATION ===");
const circle = new Circle();
circle.draw();
const square = new Square();
square.render();
```

## Solution 12: Complex API Response

```typescript
// Generic API response interface
interface ApiResponse<T> {
    status: "success" | "error" | "loading";
    data?: T;
    error?: {
        code: number;
        message: string;
        details?: any;
    };
    metadata?: {
        timestamp: Date;
        version: string;
        requestId: string;
    };
}

// Specific response types
interface User {
    id: number;
    name: string;
    email: string;
    role: "admin" | "user" | "guest";
    createdAt: Date;
}

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    inStock: boolean;
}

interface Order {
    id: string;
    userId: number;
    items: Array<{
        productId: number;
        quantity: number;
        price: number;
    }>;
    total: number;
    status: "pending" | "processing" | "shipped" | "delivered";
    createdAt: Date;
}

// Type guards for API responses
function isSuccessResponse<T>(response: ApiResponse<T>): response is ApiResponse<T> & { status: "success"; data: T } {
    return response.status === "success" && response.data !== undefined;
}

function isErrorResponse<T>(response: ApiResponse<T>): response is ApiResponse<T> & { status: "error"; error: NonNullable<ApiResponse<T>['error']> } {
    return response.status === "error" && response.error !== undefined;
}

function isLoadingResponse<T>(response: ApiResponse<T>): response is ApiResponse<T> & { status: "loading" } {
    return response.status === "loading";
}

// Mock API functions
class ApiClient {
    private requestId = 0;
    private version = "1.0.0";

    private createMetadata(): ApiResponse<any>['metadata'] {
        return {
            timestamp: new Date(),
            version: this.version,
            requestId: `req_${++this.requestId}`
        };
    }

    async fetchUsers(): Promise<ApiResponse<User[]>> {
        // Simulate API call
        try {
            // Simulate loading
            console.log("  Loading users...");
            
            // Simulate success response
            return {
                status: "success",
                data: [
                    { id: 1, name: "Alice", email: "alice@email.com", role: "admin", createdAt: new Date() },
                    { id: 2, name: "Bob", email: "bob@email.com", role: "user", createdAt: new Date() },
                    { id: 3, name: "Charlie", email: "charlie@email.com", role: "user", createdAt: new Date() }
                ],
                metadata: this.createMetadata()
            };
        } catch (err) {
            return {
                status: "error",
                error: {
                    code: 500,
                    message: "Failed to fetch users",
                    details: err
                },
                metadata: this.createMetadata()
            };
        }
    }

    async fetchProduct(id: number): Promise<ApiResponse<Product>> {
        try {
            if (id === 999) {
                return {
                    status: "error",
                    error: {
                        code: 404,
                        message: `Product with id ${id} not found`
                    },
                    metadata: this.createMetadata()
                };
            }

            return {
                status: "success",
                data: {
                    id,
                    name: "Laptop",
                    price: 999.99,
                    category: "Electronics",
                    inStock: true
                },
                metadata: this.createMetadata()
            };
        } catch (err) {
            return {
                status: "error",
                error: {
                    code: 500,
                    message: "Internal server error"
                },
                metadata: this.createMetadata()
            };
        }
    }

    async createOrder(order: Omit<Order, "id" | "createdAt" | "status">): Promise<ApiResponse<Order>> {
        try {
            // Validate order
            if (order.items.length === 0) {
                return {
                    status: "error",
                    error: {
                        code: 400,
                        message: "Order must have at least one item"
                    },
                    metadata: this.createMetadata()
                };
            }

            const newOrder: Order = {
                id: `ORD-${Math.floor(Math.random() * 10000)}`,
                ...order,
                status: "pending",
                createdAt: new Date()
            };

            return {
                status: "success",
                data: newOrder,
                metadata: this.createMetadata()
            };
        } catch (err) {
            return {
                status: "error",
                error: {
                    code: 500,
                    message: "Failed to create order"
                },
                metadata: this.createMetadata()
            };
        }
    }
}

// Handler function for responses
function handleApiResponse<T>(response: ApiResponse<T>): void {
    if (isLoadingResponse(response)) {
        console.log("  ⏳ Loading...");
    } else if (isSuccessResponse(response)) {
        console.log("  ✅ Success:", response.data);
        if (response.metadata) {
            console.log(`     Request: ${response.metadata.requestId} at ${response.metadata.timestamp.toLocaleTimeString()}`);
        }
    } else if (isErrorResponse(response)) {
        console.log(`  ❌ Error ${response.error.code}: ${response.error.message}`);
        if (response.error.details) {
            console.log("     Details:", response.error.details);
        }
    }
}

// Test the API system
console.log("=== COMPLEX API RESPONSE ===\n");

const api = new ApiClient();

async function runTests() {
    // Test 1: Fetch users (success)
    console.log("1. Fetching users...");
    const usersResponse = await api.fetchUsers();
    handleApiResponse(usersResponse);
    
    if (isSuccessResponse(usersResponse) && usersResponse.data) {
        console.log(`   Found ${usersResponse.data.length} users:`);
        usersResponse.data.forEach(user => {
            console.log(`     - ${user.name} (${user.email})`);
        });
    }
    console.log();

    // Test 2: Fetch product (success)
    console.log("2. Fetching product 123...");
    const productResponse = await api.fetchProduct(123);
    handleApiResponse(productResponse);
    console.log();

    // Test 3: Fetch product (error)
    console.log("3. Fetching product 999 (should fail)...");
    const errorResponse = await api.fetchProduct(999);
    handleApiResponse(errorResponse);
    console.log();

    // Test 4: Create order (success)
    console.log("4. Creating order...");
    const orderResponse = await api.createOrder({
        userId: 1,
        items: [
            { productId: 123, quantity: 2, price: 999.99 },
            { productId: 456, quantity: 1, price: 29.99 }
        ],
        total: 2029.97
    });
    handleApiResponse(orderResponse);

    if (isSuccessResponse(orderResponse) && orderResponse.data) {
        console.log(`   Order ID: ${orderResponse.data.id}`);
        console.log(`   Status: ${orderResponse.data.status}`);
        console.log(`   Total: $${orderResponse.data.total.toFixed(2)}`);
    }
    console.log();

    // Test 5: Create order (error)
    console.log("5. Creating invalid order...");
    const invalidResponse = await api.createOrder({
        userId: 1,
        items: [],
        total: 0
    });
    handleApiResponse(invalidResponse);
}

// Run the tests
runTests().catch(console.error);
```

## Solution 13: Configuration System

```typescript

// Configuration interfaces
interface DatabaseConfig {
    host: string;
    port: number;
    username: string;
    password: string;
    database: string;
    ssl?: boolean;
    poolSize?: number;
    timeout?: number;
}

interface ServerConfig {
    port: number;
    ssl: boolean;
    sslCert?: string;
    sslKey?: string;
    staticPath: string;
    corsOrigins?: string[];
    rateLimit?: {
        windowMs: number;
        maxRequests: number;
    };
}

interface LoggingConfig {
    level: "debug" | "info" | "warn" | "error";
    file?: string;
    format: "json" | "text" | "pretty";
    maxSize?: number; // in MB
    retention?: number; // in days
}

interface FeatureFlags {
    authentication: boolean;
    caching: boolean;
    analytics: boolean;
    betaFeatures: boolean;
    [key: string]: boolean; // Additional features
}

// Main AppConfig interface
interface AppConfig {
    environment: "development" | "test" | "staging" | "production";
    readonly version: string;
    name: string;
    database: DatabaseConfig;
    server: ServerConfig;
    logging: LoggingConfig;
    features: FeatureFlags;
    apiKeys?: Record<string, string>;
    createdAt: Date;
    updatedAt?: Date;
}

// Configuration validator
class ConfigValidator {
    static validateDatabase(config: DatabaseConfig): string[] {
        const errors: string[] = [];

        if (!config.host) errors.push("Database host is required");
        if (config.port < 1 || config.port > 65535) errors.push("Database port must be between 1 and 65535");
        if (!config.username) errors.push("Database username is required");
        if (!config.password) errors.push("Database password is required");
        if (!config.database) errors.push("Database name is required");
        if (config.poolSize && config.poolSize < 1) errors.push("Pool size must be at least 1");

        return errors;
    }

    static validateServer(config: ServerConfig): string[] {
        const errors: string[] = [];

        if (config.port < 1 || config.port > 65535) errors.push("Server port must be between 1 and 65535");
        if (!config.staticPath) errors.push("Static path is required");
        if (config.ssl && (!config.sslCert || !config.sslKey)) {
            errors.push("SSL certificate and key are required when SSL is enabled");
        }
        if (config.rateLimit) {
            if (config.rateLimit.windowMs <= 0) errors.push("Rate limit window must be positive");
            if (config.rateLimit.maxRequests <= 0) errors.push("Rate limit max requests must be positive");
        }

        return errors;
    }

    static validateLogging(config: LoggingConfig): string[] {
        const errors: string[] = [];

        const validLevels = ["debug", "info", "warn", "error"];
        if (!validLevels.includes(config.level)) {
            errors.push(`Log level must be one of: ${validLevels.join(", ")}`);
        }

        const validFormats = ["json", "text", "pretty"];
        if (!validFormats.includes(config.format)) {
            errors.push(`Log format must be one of: ${validFormats.join(", ")}`);
        }

        return errors;
    }

    static validateConfig(config: AppConfig): { isValid: boolean; errors: string[] } {
        const allErrors: string[] = [];

        // Validate environment
        const validEnvs = ["development", "test", "staging", "production"];
        if (!validEnvs.includes(config.environment)) {
            allErrors.push(`Environment must be one of: ${validEnvs.join(", ")}`);
        }

        // Validate each section
        allErrors.push(...this.validateDatabase(config.database));
        allErrors.push(...this.validateServer(config.server));
        allErrors.push(...this.validateLogging(config.logging));

        return {
            isValid: allErrors.length === 0,
            errors: allErrors
        };
    }
}

// Configuration builder
class ConfigBuilder {
    private config: Partial<AppConfig> = {};

    setEnvironment(env: AppConfig["environment"]): this {
        this.config.environment = env;
        return this;
    }

    setVersion(version: string): this {
        this.config.version = version;
        return this;
    }

    setName(name: string): this {
        this.config.name = name;
        return this;
    }

    setDatabase(db: DatabaseConfig): this {
        this.config.database = db;
        return this;
    }

    setServer(server: ServerConfig): this {
        this.config.server = server;
        return this;
    }

    setLogging(logging: LoggingConfig): this {
        this.config.logging = logging;
        return this;
    }

    setFeatures(features: FeatureFlags): this {
        this.config.features = features;
        return this;
    }

    setApiKeys(keys: Record<string, string>): this {
        this.config.apiKeys = keys;
        return this;
    }

    build(): AppConfig {
        if (!this.config.environment) throw new Error("Environment is required");
        if (!this.config.version) throw new Error("Version is required");
        if (!this.config.name) throw new Error("Name is required");
        if (!this.config.database) throw new Error("Database config is required");
        if (!this.config.server) throw new Error("Server config is required");
        if (!this.config.logging) throw new Error("Logging config is required");
        if (!this.config.features) throw new Error("Features are required");

        return {
            ...this.config as AppConfig,
            createdAt: new Date(),
            updatedAt: new Date()
        };
    }
}

// Create development configuration
const devConfig: AppConfig = {
    environment: "development",
    version: "1.0.0",
    name: "MyApp (Dev)",
    database: {
        host: "localhost",
        port: 5432,
        username: "dev_user",
        password: "dev_pass",
        database: "myapp_dev",
        poolSize: 5,
        timeout: 30000
    },
    server: {
        port: 3000,
        ssl: false,
        staticPath: "./public",
        corsOrigins: ["http://localhost:3000"],
        rateLimit: {
            windowMs: 60000,
            maxRequests: 100
        }
    },
    logging: {
        level: "debug",
        format: "pretty",
        maxSize: 100,
        retention: 7
    },
    features: {
        authentication: true,
        caching: false,
        analytics: false,
        betaFeatures: true
    },
    apiKeys: {
        "stripe": "sk_test_...",
        "sendgrid": "sg_test_..."
    },
    createdAt: new Date()
};

// Create production configuration
const prodConfig: AppConfig = {
    environment: "production",
    version: "1.0.0",
    name: "MyApp (Prod)",
    database: {
        host: "db.example.com",
        port: 5432,
        username: "prod_user",
        password: "secure_password_here",
        database: "myapp_prod",
        ssl: true,
        poolSize: 20,
        timeout: 10000
    },
    server: {
        port: 443,
        ssl: true,
        sslCert: "/etc/ssl/certs/cert.pem",
        sslKey: "/etc/ssl/private/key.pem",
        staticPath: "/var/www/static",
        corsOrigins: ["https://example.com"],
        rateLimit: {
            windowMs: 60000,
            maxRequests: 60
        }
    },
    logging: {
        level: "info",
        file: "/var/log/app.log",
        format: "json",
        maxSize: 500,
        retention: 30
    },
    features: {
        authentication: true,
        caching: true,
        analytics: true,
        betaFeatures: false
    },
    createdAt: new Date()
};

// Display configuration
function displayConfig(config: AppConfig): void {
    console.log(`\n=== ${config.name} Configuration ===`);
    console.log(`Environment: ${config.environment}`);
    console.log(`Version: ${config.version}`);
    console.log(`Created: ${config.createdAt.toLocaleString()}`);
    
    console.log("\n📁 Database:");
    console.log(`  Host: ${config.database.host}:${config.database.port}`);
    console.log(`  Database: ${config.database.database}`);
    console.log(`  User: ${config.database.username}`);
    console.log(`  Pool: ${config.database.poolSize || 10} connections`);
    
    console.log("\n🌐 Server:");
    console.log(`  Port: ${config.server.port}`);
    console.log(`  SSL: ${config.server.ssl ? "enabled" : "disabled"}`);
    console.log(`  Static path: ${config.server.staticPath}`);
    if (config.server.corsOrigins) {
        console.log(`  CORS: ${config.server.corsOrigins.join(", ")}`);
    }
    
    console.log("\n📝 Logging:");
    console.log(`  Level: ${config.logging.level}`);
    console.log(`  Format: ${config.logging.format}`);
    if (config.logging.file) console.log(`  File: ${config.logging.file}`);
    
    console.log("\n🚀 Features:");
    Object.entries(config.features).forEach(([feature, enabled]) => {
        console.log(`  ${feature}: ${enabled ? "✅" : "❌"}`);
    });
}

// Validate configurations
console.log("=== CONFIGURATION SYSTEM ===\n");

console.log("Development Config:");
displayConfig(devConfig);
const devValidation = ConfigValidator.validateConfig(devConfig);
console.log(`\nValidation: ${devValidation.isValid ? "✅ PASSED" : "❌ FAILED"}`);
if (devValidation.errors.length > 0) {
    devValidation.errors.forEach(err => console.log(`  • ${err}`));
}

console.log("\n" + "=".repeat(60));

console.log("\nProduction Config:");
displayConfig(prodConfig);
const prodValidation = ConfigValidator.validateConfig(prodConfig);
console.log(`\nValidation: ${prodValidation.isValid ? "✅ PASSED" : "❌ FAILED"}`);
if (prodValidation.errors.length > 0) {
    prodValidation.errors.forEach(err => console.log(`  • ${err}`));
}

// Build configuration using builder
console.log("\n" + "=".repeat(60));
console.log("\n🔧 Building config with builder:");

try {
    const builtConfig = new ConfigBuilder()
        .setEnvironment("test")
        .setVersion("2.0.0-beta")
        .setName("TestApp")
        .setDatabase({
            host: "test.db",
            port: 5432,
            username: "test",
            password: "test",
            database: "test_db"
        })
        .setServer({
            port: 4000,
            ssl: false,
            staticPath: "./test-static"
        })
        .setLogging({
            level: "debug",
            format: "text"
        })
        .setFeatures({
            authentication: true,
            caching: false,
            analytics: false,
            betaFeatures: true
        })
        .build();

    console.log("✅ Configuration built successfully!");
    console.log(`  Name: ${builtConfig.name}`);
    console.log(`  Environment: ${builtConfig.environment}`);
    console.log(`  Version: ${builtConfig.version}`);
} catch (err) {
    console.log("❌ Error building config:", (err as Error).message);
}
```


## Solution 14: Event System


```typescript

// Base event interface
interface BaseEvent {
    type: string;
    timestamp: Date;
    target?: any;
}

// Specific event interfaces
interface ClickEvent extends BaseEvent {
    type: "click";
    x: number;
    y: number;
    button: number;
    ctrlKey: boolean;
    shiftKey: boolean;
    altKey: boolean;
}

interface KeyEvent extends BaseEvent {
    type: "keydown" | "keyup" | "keypress";
    key: string;
    code: string;
    ctrlKey: boolean;
    shiftKey: boolean;
    altKey: boolean;
    repeat: boolean;
}

interface ScrollEvent extends BaseEvent {
    type: "scroll";
    deltaX: number;
    deltaY: number;
    deltaZ?: number;
    deltaMode: number;
}

interface ResizeEvent extends BaseEvent {
    type: "resize";
    width: number;
    height: number;
    oldWidth?: number;
    oldHeight?: number;
}

interface MouseEvent extends BaseEvent {
    type: "mousedown" | "mouseup" | "mousemove";
    x: number;
    y: number;
    button: number;
    buttons: number;
}

interface TouchEvent extends BaseEvent {
    type: "touchstart" | "touchmove" | "touchend";
    touches: Array<{ id: number; x: number; y: number }>;
    changedTouches: Array<{ id: number; x: number; y: number }>;
}

// Event map type - maps event types to their interfaces
interface EventMap {
    click: ClickEvent;
    keydown: KeyEvent;
    keyup: KeyEvent;
    keypress: KeyEvent;
    scroll: ScrollEvent;
    resize: ResizeEvent;
    mousedown: MouseEvent;
    mouseup: MouseEvent;
    mousemove: MouseEvent;
    touchstart: TouchEvent;
    touchmove: TouchEvent;
    touchend: TouchEvent;
}

// Generic EventEmitter interface
interface EventEmitter<T extends EventMap> {
    on<K extends keyof T>(eventType: K, handler: (event: T[K]) => void): void;
    off<K extends keyof T>(eventType: K, handler: (event: T[K]) => void): void;
    emit<K extends keyof T>(eventType: K, event: T[K]): void;
    once<K extends keyof T>(eventType: K, handler: (event: T[K]) => void): void;
    listenerCount<K extends keyof T>(eventType: K): number;
    removeAllListeners<K extends keyof T>(eventType?: K): void;
}

// Event statistics interface
interface EventStats {
    totalEvents: number;
    byType: Map<string, number>;
    lastEvent?: BaseEvent;
}

// Implementation of EventEmitter
class TypedEventEmitter<T extends EventMap> implements EventEmitter<T> {
    private listeners: Map<keyof T, Array<(event: any) => void>> = new Map();
    private onceListeners: Map<keyof T, Array<(event: any) => void>> = new Map();
    private stats: EventStats = {
        totalEvents: 0,
        byType: new Map()
    };

    on<K extends keyof T>(eventType: K, handler: (event: T[K]) => void): void {
        if (!this.listeners.has(eventType)) {
            this.listeners.set(eventType, []);
        }
        this.listeners.get(eventType)!.push(handler);
        console.log(`  ✓ Registered handler for '${String(eventType)}'`);
    }

    off<K extends keyof T>(eventType: K, handler: (event: T[K]) => void): void {
        const handlers = this.listeners.get(eventType);
        if (handlers) {
            const index = handlers.indexOf(handler);
            if (index !== -1) {
                handlers.splice(index, 1);
                console.log(`  ✗ Removed handler for '${String(eventType)}'`);
            }
        }
    }

    emit<K extends keyof T>(eventType: K, event: T[K]): void {
        // Update statistics
        this.stats.totalEvents++;
        const count = this.stats.byType.get(String(eventType)) || 0;
        this.stats.byType.set(String(eventType), count + 1);
        this.stats.lastEvent = event;

        // Call regular listeners
        const handlers = this.listeners.get(eventType);
        if (handlers) {
            handlers.forEach(handler => {
                try {
                    handler(event);
                } catch (err) {
                    console.error(`Error in handler for ${String(eventType)}:`, err);
                }
            });
        }

        // Call once listeners and remove them
        const onceHandlers = this.onceListeners.get(eventType);
        if (onceHandlers) {
            onceHandlers.forEach(handler => {
                try {
                    handler(event);
                } catch (err) {
                    console.error(`Error in once handler for ${String(eventType)}:`, err);
                }
            });
            this.onceListeners.delete(eventType);
        }
    }

    once<K extends keyof T>(eventType: K, handler: (event: T[K]) => void): void {
        if (!this.onceListeners.has(eventType)) {
            this.onceListeners.set(eventType, []);
        }
        this.onceListeners.get(eventType)!.push(handler);
        console.log(`  ✓ Registered one-time handler for '${String(eventType)}'`);
    }

    listenerCount<K extends keyof T>(eventType: K): number {
        const regular = this.listeners.get(eventType)?.length || 0;
        const once = this.onceListeners.get(eventType)?.length || 0;
        return regular + once;
    }

    removeAllListeners<K extends keyof T>(eventType?: K): void {
        if (eventType) {
            this.listeners.delete(eventType);
            this.onceListeners.delete(eventType);
            console.log(`  ✗ Removed all listeners for '${String(eventType)}'`);
        } else {
            this.listeners.clear();
            this.onceListeners.clear();
            console.log(`  ✗ Removed all listeners for all events`);
        }
    }

    getStats(): EventStats {
        return {
            totalEvents: this.stats.totalEvents,
            byType: new Map(this.stats.byType),
            lastEvent: this.stats.lastEvent
        };
    }
}

// Create event emitter
type AppEvents = Pick<EventMap, "click" | "keydown" | "scroll" | "resize" | "mousedown" | "mouseup">;
const emitter = new TypedEventEmitter<AppEvents>();

// Create handlers
function handleClick(event: ClickEvent): void {
    console.log(`  🖱️ Click at (${event.x}, ${event.y}) with button ${event.button}`);
}

function handleKeyDown(event: KeyEvent): void {
    console.log(`  ⌨️ Key '${event.key}' pressed (${event.ctrlKey ? 'Ctrl+' : ''}${event.shiftKey ? 'Shift+' : ''}${event.altKey ? 'Alt+' : ''})`);
}

function handleScroll(event: ScrollEvent): void {
    console.log(`  📜 Scrolled (dx: ${event.deltaX}, dy: ${event.deltaY})`);
}

function handleResize(event: ResizeEvent): void {
    console.log(`  📏 Window resized to ${event.width}x${event.height}`);
}

function handleMouseDown(event: MouseEvent): void {
    console.log(`  👇 Mouse down at (${event.x}, ${event.y})`);
}

function handleMouseUp(event: MouseEvent): void {
    console.log(`  👆 Mouse up at (${event.x}, ${event.y})`);
}

// Test the event system
console.log("=== EVENT SYSTEM ===\n");

// Register handlers
console.log("Registering handlers:");
emitter.on("click", handleClick);
emitter.on("keydown", handleKeyDown);
emitter.on("scroll", handleScroll);
emitter.on("resize", handleResize);
emitter.once("mousedown", handleMouseDown); // One-time handler
emitter.on("mouseup", handleMouseUp);

console.log("\n" + "=".repeat(50));
console.log("EMITTING EVENTS");
console.log("=".repeat(50));

// Emit various events
console.log("\n1. Click event:");
emitter.emit("click", {
    type: "click",
    timestamp: new Date(),
    x: 100,
    y: 200,
    button: 0,
    ctrlKey: false,
    shiftKey: false,
    altKey: false
});

console.log("\n2. KeyDown event:");
emitter.emit("keydown", {
    type: "keydown",
    timestamp: new Date(),
    key: "Enter",
    code: "Enter",
    ctrlKey: false,
    shiftKey: false,
    altKey: false,
    repeat: false
});

console.log("\n3. Scroll event:");
emitter.emit("scroll", {
    type: "scroll",
    timestamp: new Date(),
    deltaX: 0,
    deltaY: 50,
    deltaMode: 0
});

console.log("\n4. Resize event:");
emitter.emit("resize", {
    type: "resize",
    timestamp: new Date(),
    width: 1024,
    height: 768,
    oldWidth: 800,
    oldHeight: 600
});

console.log("\n5. MouseDown event (one-time):");
emitter.emit("mousedown", {
    type: "mousedown",
    timestamp: new Date(),
    x: 150,
    y: 300,
    button: 0,
    buttons: 1
});

console.log("\n6. MouseDown again (should not trigger):");
emitter.emit("mousedown", {
    type: "mousedown",
    timestamp: new Date(),
    x: 200,
    y: 400,
    button: 0,
    buttons: 1
});

console.log("\n7. MouseUp event:");
emitter.emit("mouseup", {
    type: "mouseup",
    timestamp: new Date(),
    x: 150,
    y: 300,
    button: 0,
    buttons: 0
});

// Check listener counts
console.log("\n" + "=".repeat(50));
console.log("LISTENER COUNTS");
console.log("=".repeat(50));
console.log(`  click: ${emitter.listenerCount("click")} listener(s)`);
console.log(`  keydown: ${emitter.listenerCount("keydown")} listener(s)`);
console.log(`  scroll: ${emitter.listenerCount("scroll")} listener(s)`);
console.log(`  resize: ${emitter.listenerCount("resize")} listener(s)`);
console.log(`  mousedown: ${emitter.listenerCount("mousedown")} listener(s)`);
console.log(`  mouseup: ${emitter.listenerCount("mouseup")} listener(s)`);

// Get statistics
const stats = emitter.getStats();
console.log("\n" + "=".repeat(50));
console.log("EVENT STATISTICS");
console.log("=".repeat(50));
console.log(`  Total events: ${stats.totalEvents}`);
console.log("  By type:");
stats.byType.forEach((count, type) => {
    console.log(`    ${type}: ${count}`);
});
console.log(`  Last event: ${stats.lastEvent?.type} at ${stats.lastEvent?.timestamp.toLocaleTimeString()}`);

// Remove a handler
console.log("\n" + "=".repeat(50));
console.log("REMOVING HANDLER");
console.log("=".repeat(50));
emitter.off("click", handleClick);

console.log("\nClick event after removal (should not trigger):");
emitter.emit("click", {
    type: "click",
    timestamp: new Date(),
    x: 300,
    y: 400,
    button: 0,
    ctrlKey: false,
    shiftKey: false,
    altKey: false
});

// Remove all listeners
console.log("\n" + "=".repeat(50));
console.log("REMOVING ALL LISTENERS");
console.log("=".repeat(50));
emitter.removeAllListeners();

console.log("\nResize event after removal (should not trigger):");
emitter.emit("resize", {
    type: "resize",
    timestamp: new Date(),
    width: 1920,
    height: 1080
});
```

## Solution 15: Type-Safe Redux-like Store

```typescript

// ==============================================
// STATE TYPES
// ==============================================

// Todo item interface
interface Todo {
    id: number;
    text: string;
    completed: boolean;
    createdAt: Date;
    priority: "low" | "medium" | "high";
    tags?: string[];
}

// Filter type
type FilterType = "all" | "active" | "completed" | "high" | "medium" | "low";

// App state interface
interface AppState {
    todos: Todo[];
    filter: FilterType;
    loading: boolean;
    error: string | null;
    lastUpdated: Date | null;
    stats: {
        total: number;
        completed: number;
        pending: number;
        highPriority: number;
    };
}

// ==============================================
// ACTION TYPES (Discriminated Union)
// ==============================================

interface AddTodoAction {
    type: "ADD_TODO";
    payload: {
        text: string;
        priority?: Todo["priority"];
        tags?: string[];
    };
}

interface ToggleTodoAction {
    type: "TOGGLE_TODO";
    payload: {
        id: number;
    };
}

interface DeleteTodoAction {
    type: "DELETE_TODO";
    payload: {
        id: number;
    };
}

interface UpdateTodoAction {
    type: "UPDATE_TODO";
    payload: {
        id: number;
        text?: string;
        priority?: Todo["priority"];
        tags?: string[];
    };
}

interface SetFilterAction {
    type: "SET_FILTER";
    payload: {
        filter: FilterType;
    };
}

interface ClearCompletedAction {
    type: "CLEAR_COMPLETED";
}

interface SetLoadingAction {
    type: "SET_LOADING";
    payload: {
        loading: boolean;
    };
}

interface SetErrorAction {
    type: "SET_ERROR";
    payload: {
        error: string | null;
    };
}

interface LoadTodosAction {
    type: "LOAD_TODOS";
    payload: {
        todos: Todo[];
    };
}

// Union type of all actions
type TodoAction = 
    | AddTodoAction
    | ToggleTodoAction
    | DeleteTodoAction
    | UpdateTodoAction
    | SetFilterAction
    | ClearCompletedAction
    | SetLoadingAction
    | SetErrorAction
    | LoadTodosAction;

// ==============================================
// STORE INTERFACE
// ==============================================

interface Store<TState, TAction> {
    getState(): TState;
    dispatch(action: TAction): void;
    subscribe(listener: (state: TState) => void): () => void;
    getHistory(): TState[];
    reset(): void;
}

// ==============================================
// SELECTOR INTERFACES
// ==============================================

type Selector<TState, TSelected> = (state: TState) => TSelected;

interface Selectors<TState> {
    getTodos: Selector<TState, Todo[]>;
    getFilteredTodos: Selector<TState, Todo[]>;
    getStats: Selector<TState, AppState["stats"]>;
    getCompletedCount: Selector<TState, number>;
    getPendingCount: Selector<TState, number>;
    getHighPriorityCount: Selector<TState, number>;
    isLoading: Selector<TState, boolean>;
    getError: Selector<TState, string | null>;
}

// ==============================================
// REDUCER
// ==============================================

const initialState: AppState = {
    todos: [],
    filter: "all",
    loading: false,
    error: null,
    lastUpdated: null,
    stats: {
        total: 0,
        completed: 0,
        pending: 0,
        highPriority: 0
    }
};

function todoReducer(state: AppState = initialState, action: TodoAction): AppState {
    switch (action.type) {
        case "ADD_TODO": {
            const newTodo: Todo = {
                id: Date.now(),
                text: action.payload.text,
                completed: false,
                createdAt: new Date(),
                priority: action.payload.priority || "medium",
                tags: action.payload.tags
            };

            const newTodos = [...state.todos, newTodo];
            
            return {
                ...state,
                todos: newTodos,
                lastUpdated: new Date(),
                stats: calculateStats(newTodos)
            };
        }

        case "TOGGLE_TODO": {
            const newTodos = state.todos.map(todo =>
                todo.id === action.payload.id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            );

            return {
                ...state,
                todos: newTodos,
                lastUpdated: new Date(),
                stats: calculateStats(newTodos)
            };
        }

        case "DELETE_TODO": {
            const newTodos = state.todos.filter(todo => todo.id !== action.payload.id);

            return {
                ...state,
                todos: newTodos,
                lastUpdated: new Date(),
                stats: calculateStats(newTodos)
            };
        }

        case "UPDATE_TODO": {
            const newTodos = state.todos.map(todo =>
                todo.id === action.payload.id
                    ? { ...todo, ...action.payload }
                    : todo
            );

            return {
                ...state,
                todos: newTodos,
                lastUpdated: new Date(),
                stats: calculateStats(newTodos)
            };
        }

        case "SET_FILTER": {
            return {
                ...state,
                filter: action.payload.filter
            };
        }

        case "CLEAR_COMPLETED": {
            const newTodos = state.todos.filter(todo => !todo.completed);

            return {
                ...state,
                todos: newTodos,
                lastUpdated: new Date(),
                stats: calculateStats(newTodos)
            };
        }

        case "SET_LOADING": {
            return {
                ...state,
                loading: action.payload.loading
            };
        }

        case "SET_ERROR": {
            return {
                ...state,
                error: action.payload.error
            };
        }

        case "LOAD_TODOS": {
            return {
                ...state,
                todos: action.payload.todos,
                lastUpdated: new Date(),
                stats: calculateStats(action.payload.todos)
            };
        }

        default:
            return state;
    }
}

// Helper function to calculate statistics
function calculateStats(todos: Todo[]): AppState["stats"] {
    return {
        total: todos.length,
        completed: todos.filter(t => t.completed).length,
        pending: todos.filter(t => !t.completed).length,
        highPriority: todos.filter(t => t.priority === "high").length
    };
}

// ==============================================
// STORE IMPLEMENTATION
// ==============================================

class TodoStore implements Store<AppState, TodoAction> {
    private state: AppState;
    private listeners: Array<(state: AppState) => void> = [];
    private history: AppState[] = [];
    private readonly maxHistory: number = 50;

    constructor(initialState?: Partial<AppState>) {
        this.state = {
            ...initialState,
            ...todoReducer(initialState as AppState, { type: "LOAD_TODOS", payload: { todos: initialState?.todos || [] } })
        };
        this.history.push(this.state);
    }

    getState(): AppState {
        return { ...this.state };
    }

    dispatch(action: TodoAction): void {
        console.log(`\n📨 Dispatching: ${action.type}`);

        const newState = todoReducer(this.state, action);
        
        // Update state
        this.state = newState;
        
        // Add to history
        this.history.push(newState);
        if (this.history.length > this.maxHistory) {
            this.history.shift();
        }

        // Notify listeners
        this.listeners.forEach(listener => listener(newState));
    }

    subscribe(listener: (state: AppState) => void): () => void {
        this.listeners.push(listener);
        
        // Return unsubscribe function
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    getHistory(): AppState[] {
        return [...this.history];
    }

    reset(): void {
        this.state = initialState;
        this.history = [initialState];
        this.listeners.forEach(listener => listener(this.state));
    }
}

// ==============================================
// SELECTORS
// ==============================================

const selectors: Selectors<AppState> = {
    getTodos: (state) => state.todos,
    
    getFilteredTodos: (state) => {
        switch (state.filter) {
            case "active":
                return state.todos.filter(t => !t.completed);
            case "completed":
                return state.todos.filter(t => t.completed);
            case "high":
                return state.todos.filter(t => t.priority === "high");
            case "medium":
                return state.todos.filter(t => t.priority === "medium");
            case "low":
                return state.todos.filter(t => t.priority === "low");
            default:
                return state.todos;
        }
    },
    
    getStats: (state) => state.stats,
    
    getCompletedCount: (state) => state.stats.completed,
    
    getPendingCount: (state) => state.stats.pending,
    
    getHighPriorityCount: (state) => state.stats.highPriority,
    
    isLoading: (state) => state.loading,
    
    getError: (state) => state.error
};

// ==============================================
// TEST THE STORE
// ==============================================

console.log("=== TYPE-SAFE REDUX-LIKE STORE ===\n");

// Create store
const store = new TodoStore();

// Subscribe to changes
const unsubscribe = store.subscribe((state) => {
    console.log("  State updated:");
    console.log(`    Filter: ${state.filter}`);
    console.log(`    Stats: ${state.stats.completed}/${state.stats.total} completed`);
});

// Dispatch actions
console.log("Dispatching actions:");

store.dispatch({
    type: "ADD_TODO",
    payload: {
        text: "Learn TypeScript",
        priority: "high",
        tags: ["programming", "learning"]
    }
});

store.dispatch({
    type: "ADD_TODO",
    payload: {
        text: "Build a project",
        priority: "medium",
        tags: ["project"]
    }
});

store.dispatch({
    type: "ADD_TODO",
    payload: {
        text: "Write documentation",
        priority: "low",
        tags: ["docs"]
    }
});

// Toggle first todo
const firstTodo = store.getState().todos[0];
if (firstTodo) {
    store.dispatch({
        type: "TOGGLE_TODO",
        payload: { id: firstTodo.id }
    });
}

// Set filter
store.dispatch({
    type: "SET_FILTER",
    payload: { filter: "active" }
});

// Update a todo
const secondTodo = store.getState().todos[1];
if (secondTodo) {
    store.dispatch({
        type: "UPDATE_TODO",
        payload: {
            id: secondTodo.id,
            priority: "high",
            tags: [...(secondTodo.tags || []), "updated"]
        }
    });
}

// Get current state
const currentState = store.getState();
console.log("\n=== CURRENT STATE ===");
console.log(`Filter: ${currentState.filter}`);
console.log(`Loading: ${currentState.loading}`);
console.log(`Error: ${currentState.error || "none"}`);

// Use selectors
console.log("\n=== SELECTORS ===");
console.log(`All todos: ${selectors.getTodos(currentState).length}`);
console.log(`Filtered todos: ${selectors.getFilteredTodos(currentState).length}`);
console.log(`Stats:`, selectors.getStats(currentState));
console.log(`Completed: ${selectors.getCompletedCount(currentState)}`);
console.log(`Pending: ${selectors.getPendingCount(currentState)}`);
console.log(`High priority: ${selectors.getHighPriorityCount(currentState)}`);

// Show filtered todos
console.log("\n=== FILTERED TODOS ===");
selectors.getFilteredTodos(currentState).forEach(todo => {
    console.log(`  [${todo.completed ? '✓' : '☐'}] ${todo.text} (${todo.priority})`);
});

// Show history
console.log("\n=== HISTORY (last 3 states) ===");
const history = store.getHistory();
history.slice(-3).forEach((state, index) => {
    console.log(`  State ${index + 1}: ${state.stats.completed}/${state.stats.total} completed`);
});

// Clear completed
store.dispatch({ type: "CLEAR_COMPLETED" });

// Test loading and error
store.dispatch({
    type: "SET_LOADING",
    payload: { loading: true }
});

store.dispatch({
    type: "SET_ERROR",
    payload: { error: "Failed to save data" }
});

// Unsubscribe
unsubscribe();
console.log("\nUnsubscribed from updates");

// Final state
const finalState = store.getState();
console.log("\n=== FINAL STATE ===");
console.log(`Todos: ${finalState.todos.length}`);
console.log(`Stats:`, finalState.stats);
```