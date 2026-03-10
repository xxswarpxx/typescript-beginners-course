# Module 01: TypeScript Basics - Solutions

## Solution 1: Basic Types

```typescript
// Enum definition
enum Direction {
    Up,
    Down,
    Left,
    Right
}

// Variables with explicit types
let age: number = 25;
let name: string = "Alice";
let isStudent: boolean = true;
let hobbies: string[] = ["reading", "gaming", "coding"];
let scores: number[] = [85, 92, 78];
let person: [string, number, boolean] = ["Alice", 25, true];
let direction: Direction = Direction.Up;

// Display all values
console.log("=== BASIC TYPES ===\n");
console.log(`Age: ${age} (${typeof age})`);
console.log(`Name: ${name} (${typeof name})`);
console.log(`Is Student: ${isStudent} (${typeof isStudent})`);
console.log(`Hobbies: ${hobbies.join(", ")} (${typeof hobbies})`);
console.log(`Scores: ${scores.join(", ")} (${typeof scores})`);
console.log(`Person: [${person[0]}, ${person[1]}, ${person[2]}] (tuple)`);
console.log(`Direction: ${Direction[direction]} (value: ${direction})`);

// Additional enum exploration
console.log("\n=== ENUM VALUES ===");
console.log("Direction values:");
for (let dir in Direction) {
    if (isNaN(Number(dir))) {
        console.log(`  ${dir}: ${Direction[dir as keyof typeof Direction]}`);
    }
}
```

## Solution 2: Type Inference

```typescript
// Variables without type annotations (TypeScript infers types)
let age = 25;
let name = "John";
let isActive = true;
let numbers = [1, 2, 3, 4, 5];
let mixedArray = [1, "two", 3, "four"];

console.log("=== TYPE INFERENCE ===\n");
console.log(`age: ${age} (${typeof age})`);
console.log(`name: ${name} (${typeof name})`);
console.log(`isActive: ${isActive} (${typeof isActive})`);
console.log(`numbers: [${numbers}] (${typeof numbers} - array of ${typeof numbers[0]})`);
console.log(`mixedArray: [${mixedArray}] (${typeof mixedArray} - mixed types)`);

// Trying to assign wrong types (uncomment to see errors)
// age = "25";        // ERROR: Type 'string' is not assignable to type 'number'
// name = 42;         // ERROR: Type 'number' is not assignable to type 'string'
// numbers.push(true); // ERROR: Argument of type 'boolean' is not assignable to parameter of type 'number'

// This works because mixedArray is inferred as (string | number)[]
mixedArray.push(true);  // Now mixedArray becomes (string | number | boolean)[]
console.log(`\nAfter pushing boolean: [${mixedArray}]`);

// Check types
console.log("\n=== TYPE CHECKING ===");
console.log(`numbers is array? ${Array.isArray(numbers)}`);
console.log(`numbers element type: ${typeof numbers[0]}`);
console.log(`mixedArray element types: ${mixedArray.map(item => typeof item).join(", ")}`);
```

## Solution 3: Functions with Types

```typescript
// 1. Add function
function add(a: number, b: number): number {
    return a + b;
}

// 2. Greet function with optional parameter
function greet(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello, ${name}!`;
}

// 3. Multiply with optional parameter
function multiply(a: number, b: number, c?: number): number {
    if (c !== undefined) {
        return a * b * c;
    }
    return a * b;
}

// 4. Concat strings
function concat(strings: string[]): string {
    return strings.join("");
}

// 5. Get first element (generic version)
function getFirst<T>(arr: T[]): T {
    return arr[0];
}

// Test all functions
console.log("=== FUNCTIONS WITH TYPES ===\n");

console.log(`add(5, 3) = ${add(5, 3)}`);
console.log(`greet("Alice") = ${greet("Alice")}`);
console.log(`greet("Bob", "Hi") = ${greet("Bob", "Hi")}`);
console.log(`multiply(2, 3, 4) = ${multiply(2, 3, 4)}`);
console.log(`multiply(2, 3) = ${multiply(2, 3)}`);
console.log(`concat(["Hello", " ", "World"]) = ${concat(["Hello", " ", "World"])}`);
console.log(`getFirst([1,2,3]) = ${getFirst([1, 2, 3])}`);
console.log(`getFirst(["a","b","c"]) = ${getFirst(["a", "b", "c"])}`);

// Arrow function versions
const addArrow = (a: number, b: number): number => a + b;
const double = (x: number): number => x * 2;

console.log(`\nArrow functions: addArrow(10, 5) = ${addArrow(10, 5)}`);
console.log(`double(7) = ${double(7)}`);
```

## Solution 4: Enums and Constants

```typescript
// Numeric enum for HTTP status
enum HttpStatus {
    OK = 200,
    BadRequest = 400,
    NotFound = 404,
    InternalServerError = 500
}

// String enum for user roles
enum UserRole {
    Admin = "ADMIN",
    User = "USER",
    Guest = "GUEST"
}

// Function to get status message
function getStatusMessage(status: HttpStatus): string {
    switch (status) {
        case HttpStatus.OK:
            return "OK - Request successful";
        case HttpStatus.BadRequest:
            return "Bad Request - Invalid input";
        case HttpStatus.NotFound:
            return "Not Found - Resource not found";
        case HttpStatus.InternalServerError:
            return "Internal Server Error - Something went wrong";
        default:
            return "Unknown status code";
    }
}

// Test the function
console.log("=== HTTP STATUS MESSAGES ===\n");
console.log(`Status ${HttpStatus.OK}: ${getStatusMessage(HttpStatus.OK)}`);
console.log(`Status ${HttpStatus.NotFound}: ${getStatusMessage(HttpStatus.NotFound)}`);
console.log(`Status ${HttpStatus.InternalServerError}: ${getStatusMessage(HttpStatus.InternalServerError)}`);
console.log(`Status ${HttpStatus.BadRequest}: ${getStatusMessage(HttpStatus.BadRequest)}`);

// User roles
console.log("\n=== USER ROLES ===");
console.log(`Admin: ${UserRole.Admin}`);
console.log(`User: ${UserRole.User}`);
console.log(`Guest: ${UserRole.Guest}`);

// Practical example: function with enum parameter
function hasPermission(role: UserRole, action: string): boolean {
    switch (role) {
        case UserRole.Admin:
            return true; // Admins can do everything
        case UserRole.User:
            return !action.startsWith("delete"); // Users can't delete
        case UserRole.Guest:
            return action === "view"; // Guests can only view
        default:
            return false;
    }
}

console.log("\n=== PERMISSION CHECK ===");
console.log(`Admin can delete? ${hasPermission(UserRole.Admin, "delete")}`);
console.log(`User can delete? ${hasPermission(UserRole.User, "delete")}`);
console.log(`Guest can view? ${hasPermission(UserRole.Guest, "view")}`);
console.log(`Guest can delete? ${hasPermission(UserRole.Guest, "delete")}`);
```

## Solution 5: Union and Intersection Types

```typescript
// Basic shape types
type Circle = {
    radius: number;
};

type Rectangle = {
    width: number;
    height: number;
};

type Colored = {
    color: string;
};

// Union type (Circle OR Rectangle)
type Shape = Circle | Rectangle;

// Intersection type (Circle AND Colored)
type ColoredCircle = Circle & Colored;

// Type guard to check if shape is a Circle
function isCircle(shape: Shape): shape is Circle {
    return (shape as Circle).radius !== undefined;
}

// Function to calculate area
function getArea(shape: Shape): number {
    if (isCircle(shape)) {
        return Math.PI * shape.radius * shape.radius;
    } else {
        // It must be a Rectangle
        return shape.width * shape.height;
    }
}

// Test the types
console.log("=== UNION AND INTERSECTION TYPES ===\n");

const circle: Circle = { radius: 5 };
const rectangle: Rectangle = { width: 4, height: 6 };
const coloredCircle: ColoredCircle = { radius: 3, color: "red" };

console.log(`Circle (radius ${circle.radius}): Area = ${getArea(circle).toFixed(2)}`);
console.log(`Rectangle (${rectangle.width}x${rectangle.height}): Area = ${getArea(rectangle)}`);
console.log(`Colored Circle (radius ${coloredCircle.radius}, ${coloredCircle.color}): Area = ${getArea(coloredCircle).toFixed(2)}`);

// Union type with type narrowing
function processShape(shape: Shape): string {
    if ("radius" in shape) {
        return `Circle with radius ${shape.radius}`;
    } else {
        return `Rectangle ${shape.width} x ${shape.height}`;
    }
}

console.log("\n=== TYPE NARROWING ===");
console.log(processShape(circle));
console.log(processShape(rectangle));
```

## Solution 6: Type Assertions

```typescript
// 1. Unknown to string
let someValue: unknown = "Hello World";

// Type assertion to get length
let strLength1: number = (someValue as string).length;
let strLength2: number = (<string>someValue).length;

console.log("=== TYPE ASSERTIONS ===\n");
console.log(`String: "${someValue}"`);
console.log(`Length (as syntax): ${strLength1}`);
console.log(`Length (angle-bracket): ${strLength2}`);

// 2. DOM element assertion (simulated for Node environment)
interface HTMLElement {
    tagName: string;
}

interface HTMLInputElement extends HTMLElement {
    value: string;
    type: string;
}

// Simulate document.getElementById
function getElementById(id: string): HTMLElement | null {
    // Simulating an input element
    return {
        tagName: "INPUT",
        value: "test value",
        type: "text"
    } as HTMLInputElement;
}

let input = getElementById("myInput") as HTMLInputElement;
if (input) {
    console.log(`\nInput value: ${input.value}`);
    console.log(`Input type: ${input.type}`);
}

// 3. Function that handles different types
function processValue(value: unknown): string {
    // Type assertion inside type guards
    if (typeof value === "number") {
        return `Number * 2 = ${(value as number) * 2}`;
    } else if (typeof value === "string") {
        return `UPPERCASE: ${(value as string).toUpperCase()}`;
    } else if (typeof value === "boolean") {
        return `Boolean: ${value}`;
    } else {
        return "Unknown type";
    }
}

console.log("\n=== PROCESSING VALUES ===");
console.log(processValue(42));
console.log(processValue("hello"));
console.log(processValue(true));

// 4. Caution with assertions
let risky: any = "123";
let num = risky as number; // TypeScript trusts you, but this is wrong!
console.log(`\nRisky assertion: ${typeof num} - value: ${num}`); // Still a string!

// Better approach - use type guards
function isNumber(value: any): value is number {
    return typeof value === "number";
}

if (isNumber(risky)) {
    console.log("risky is a number");
} else {
    console.log("risky is not a number, it's:", typeof risky);
}
```

## Solution 7: Optional and Default Parameters

```typescript
// 1. Create user function
function createUser(name: string, age?: number, isAdmin: boolean = false): object {
    return {
        name,
        age: age !== undefined ? age : "not provided",
        isAdmin
    };
}

// 2. Format date function
function formatDate(date: Date, format: string = "YYYY-MM-DD"): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    switch (format) {
        case "YYYY-MM-DD":
            return `${year}-${month}-${day}`;
        case "MM/DD/YYYY":
            return `${month}/${day}/${year}`;
        case "DD/MM/YYYY":
            return `${day}/${month}/${year}`;
        default:
            return `${year}-${month}-${day}`;
    }
}

// 3. Calculate price function
function calculatePrice(base: number, tax: number = 0.08, discount?: number): number {
    let price = base * (1 + tax);
    if (discount !== undefined) {
        price -= discount;
    }
    return price;
}

// 4. Log message function
function logMessage(message: string, level: string = "info", timestamp?: Date): string {
    const time = timestamp ? timestamp.toISOString() : new Date().toISOString();
    return `[${level.toUpperCase()}] ${time}: ${message}`;
}

// Test all functions
console.log("=== OPTIONAL AND DEFAULT PARAMETERS ===\n");

console.log("createUser(\"Alice\"):");
console.log(createUser("Alice"));

console.log("\ncreateUser(\"Bob\", 30, true):");
console.log(createUser("Bob", 30, true));

const today = new Date();
console.log(`\nformatDate(today): ${formatDate(today)}`);
console.log(`formatDate(today, "MM/DD/YYYY"): ${formatDate(today, "MM/DD/YYYY")}`);
console.log(`formatDate(today, "DD/MM/YYYY"): ${formatDate(today, "DD/MM/YYYY")}`);

console.log(`\ncalculatePrice(100): $${calculatePrice(100).toFixed(2)}`);
console.log(`calculatePrice(100, 0.1): $${calculatePrice(100, 0.1).toFixed(2)}`);
console.log(`calculatePrice(100, 0.1, 10): $${calculatePrice(100, 0.1, 10).toFixed(2)}`);

console.log(`\nlogMessage("Server started"): ${logMessage("Server started")}`);
console.log(`logMessage("Database error", "error"): ${logMessage("Database error", "error")}`);
console.log(`logMessage("Job completed", "success", new Date()): ${logMessage("Job completed", "success", new Date())}`);
```

## Solution 8: Array Methods with Types

```typescript
// Create array of numbers
const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log("=== ARRAY METHODS WITH TYPES ===\n");
console.log(`Original: [${numbers}]`);

// 1. Filter even numbers
const evens: number[] = numbers.filter(n => n % 2 === 0);
console.log(`Even numbers: [${evens}]`);

// 2. Map to double
const doubled: number[] = numbers.map(n => n * 2);
console.log(`Doubled: [${doubled}]`);

// 3. Reduce to sum
const sum: number = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(`Sum: ${sum}`);

// 4. Find first > 5
const firstOverFive: number | undefined = numbers.find(n => n > 5);
console.log(`First > 5: ${firstOverFive}`);

// 5. Some - any > 8?
const anyOverEight: boolean = numbers.some(n => n > 8);
console.log(`Any > 8? ${anyOverEight}`);

// 6. Every - all < 20?
const allUnderTwenty: boolean = numbers.every(n => n < 20);
console.log(`All < 20? ${allUnderTwenty}`);

// Additional array methods with types
console.log("\n=== MORE ARRAY METHODS ===");

// Sort (with proper typing)
const sortedDesc: number[] = [...numbers].sort((a, b) => b - a);
console.log(`Sorted descending: [${sortedDesc}]`);

// Reduce to object
type Stats = {
    sum: number;
    count: number;
    average: number;
};

const stats: Stats = numbers.reduce((acc, curr, _, arr) => ({
    sum: acc.sum + curr,
    count: arr.length,
    average: (acc.sum + curr) / arr.length
}), { sum: 0, count: 0, average: 0 });

console.log(`Statistics:`, stats);

// Chaining methods
const result: number = numbers
    .filter(n => n % 2 === 0)    // [2,4,6,8,10]
    .map(n => n * n)              // [4,16,36,64,100]
    .reduce((a, b) => a + b, 0);  // 220

console.log(`\nChained result (even numbers squared sum): ${result}`);
```

## Solution 9: Tuple Types

```typescript
// Define tuple types
type Person = [string, number, boolean, string?];  // name, age, isActive, email?
type RGBColor = [number, number, number];          // red, green, blue
type HTTPResponse<T = any> = [number, string, T];  // status, message, data

// 1. Format person function
function formatPerson(person: Person): string {
    const [name, age, isActive, email] = person;
    const status = isActive ? "Active" : "Inactive";
    if (email) {
        return `${name}, ${age}, ${status}, ${email}`;
    }
    return `${name}, ${age}, ${status}`;
}

// 2. Get brightness function (standard luminance formula)
function getBrightness(color: RGBColor): number {
    const [r, g, b] = color;
    // Relative luminance formula: 0.299R + 0.587G + 0.114B
    return 0.299 * r + 0.587 * g + 0.114 * b;
}

// Test tuple types
console.log("=== TUPLE TYPES ===\n");

const person1: Person = ["Alice", 25, true, "alice@email.com"];
const person2: Person = ["Bob", 30, false];
const red: RGBColor = [255, 0, 0];
const green: RGBColor = [0, 255, 0];
const blue: RGBColor = [0, 0, 255];
const response: HTTPResponse = [200, "OK", { id: 1, name: "Product" }];

console.log(`Person 1: ${formatPerson(person1)}`);
console.log(`Person 2: ${formatPerson(person2)}`);

console.log(`\nRGB Color (255,0,0): Brightness = ${getBrightness(red).toFixed(3)}`);
console.log(`RGB Color (0,255,0): Brightness = ${getBrightness(green).toFixed(3)}`);
console.log(`RGB Color (0,0,255): Brightness = ${getBrightness(blue).toFixed(3)}`);

console.log(`\nHTTP Response: Status ${response[0]} - ${response[1]}`);
console.log("Data:", response[2]);

// Tuple destructuring
const [name, age, isActive, email] = person1;
console.log(`\nDestructured: ${name} is ${age} years old`);

// Tuple with rest elements
type StringNumberBooleans = [string, number, ...boolean[]];
const mixed: StringNumberBooleans = ["hello", 42, true, false, true];
console.log(`\nRest tuple: ${mixed}`);
```

## Solution 10: Type Aliases and Objects

```typescript
// Define complex types
type Address = {
    street: string;
    city: string;
    zipCode: string;
    country?: string;
};

type Product = {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
    category?: string;
};

type Order = {
    id: number;
    customer: string;
    items: Product[];
    total: number;
    date: Date;
    status: "pending" | "shipped" | "delivered";
};

type APIResponse<T> = {
    success: boolean;
    data: T;
    error?: string;
    timestamp: Date;
};

// Functions to work with types
function formatProduct(product: Product): string {
    return `[${product.id}] ${product.name} - $${product.price.toFixed(2)} (In Stock: ${product.inStock})`;
}

function calculateOrderTotal(items: Product[]): number {
    return items.reduce((sum, item) => sum + item.price, 0);
}

function createOrder(id: number, customer: string, items: Product[]): Order {
    return {
        id,
        customer,
        items,
        total: calculateOrderTotal(items),
        date: new Date(),
        status: "pending"
    };
}

// Test the types
console.log("=== TYPE ALIASES AND OBJECTS ===\n");

const address: Address = {
    street: "123 Main St",
    city: "New York",
    zipCode: "10001",
    country: "USA"
};

const products: Product[] = [
    { id: 1, name: "Laptop", price: 999.99, inStock: true, category: "Electronics" },
    { id: 2, name: "Mouse", price: 29.99, inStock: true, category: "Accessories" },
    { id: 3, name: "Keyboard", price: 79.99, inStock: false, category: "Accessories" }
];

console.log("Products:");
products.forEach(p => console.log(`  ${formatProduct(p)}`));

const order = createOrder(1001, "Alice", products.filter(p => p.inStock));
console.log("\nOrder:", order);

const response: APIResponse<Product[]> = {
    success: true,
    data: products,
    timestamp: new Date()
};

console.log(`\nAPI Response: Success = ${response.success}, Items = ${response.data.length}`);

// Function with generic response
function createSuccessResponse<T>(data: T): APIResponse<T> {
    return {
        success: true,
        data,
        timestamp: new Date()
    };
}

function createErrorResponse(error: string): APIResponse<null> {
    return {
        success: false,
        data: null,
        error,
        timestamp: new Date()
    };
}

const successResponse = createSuccessResponse(products);
const errorResponse = createErrorResponse("Database connection failed");

console.log("\nGeneric Responses:");
console.log(`  Success: ${successResponse.success}, Data length: ${successResponse.data.length}`);
console.log(`  Error: ${errorResponse.success}, Message: ${errorResponse.error}`);
```

## Solution 11: Readonly and Const

```typescript
// 1. Interface with readonly properties
interface ReadonlyPerson {
    readonly name: string;
    readonly age: number;
    email?: string;  // Optional and not readonly
}

// 2. Readonly array
const readonlyNumbers: readonly number[] = [1, 2, 3, 4, 5];

// 3. Const assertion
const colors = ["red", "green", "blue"] as const;
const config = {
    server: "localhost",
    port: 3000
} as const;

console.log("=== READONLY AND CONST ===\n");

// Test readonly interface
const person: ReadonlyPerson = { name: "Alice", age: 25, email: "alice@email.com" };
console.log(`Readonly Person:`, person);

// This would cause errors (uncomment to test)
// person.name = "Bob";  // Error: Cannot assign to 'name' because it is a read-only property
// person.age = 26;      // Error: Cannot assign to 'age' because it is a read-only property
person.email = "new@email.com";  // OK - not readonly

console.log(`\nReadonly Numbers: [${readonlyNumbers}]`);
// readonlyNumbers.push(6);  // Error: Property 'push' does not exist on type 'readonly number[]'
// readonlyNumbers[0] = 10;  // Error: Cannot assign to '0' because it is a read-only property

// But we can create new arrays from readonly ones
const mutableCopy = [...readonlyNumbers];
mutableCopy.push(6);
console.log(`Mutable copy: [${mutableCopy}]`);

// Const assertion creates literal types
console.log("\n=== CONST ASSERTION ===");

// Without const assertion
let regularColors = ["red", "green", "blue"];
// Type of regularColors is string[]

// With const assertion
type ColorsType = typeof colors;  // readonly ["red", "green", "blue"]
type ConfigType = typeof config;   // { readonly server: "localhost"; readonly port: 3000; }

console.log(`colors (as const):`, colors);
console.log(`Type of colors: ${typeof colors} (readonly tuple)`);

console.log(`\nconfig (as const):`, config);
console.log(`port is literal type: ${config.port} (not just number)`);

// Practical example: function that requires specific strings
function setTheme(color: typeof colors[number]) {
    console.log(`Theme set to ${color}`);
}

setTheme("red");   // OK
setTheme("green"); // OK
setTheme("blue");  // OK
// setTheme("yellow"); // Error: Argument of type '"yellow"' is not assignable to parameter of type '"red" | "green" | "blue"'

// Another practical example: readonly in classes
class User {
    constructor(
        public readonly id: number,
        public name: string
    ) {}

    display() {
        console.log(`User ${this.id}: ${this.name}`);
    }
}

const user = new User(1, "Alice");
user.name = "Alicia";  // OK
// user.id = 2;  // Error: Cannot assign to 'id' because it is a read-only property
user.display();
```

## Solution 12: Type Guards

```typescript
// Union types
type StringOrNumber = string | number;
type Dog = { breed: string; bark: () => string };
type Cat = { breed: string; meow: () => string };
type Animal = Dog | Cat;

// 1. Process value with typeof type guard
function processValue(value: StringOrNumber): string {
    // Type guard using typeof
    if (typeof value === "number") {
        return `Number * 2 = ${value * 2}`;
    } else {
        return `UPPERCASE: ${value.toUpperCase()}`;
    }
}

// 2. Custom type guards for animals
function isDog(animal: Animal): animal is Dog {
    return (animal as Dog).bark !== undefined;
}

function isCat(animal: Animal): animal is Cat {
    return (animal as Cat).meow !== undefined;
}

// 3. Function that uses type guards
function makeSound(animal: Animal): string {
    if (isDog(animal)) {
        return animal.bark();
    } else if (isCat(animal)) {
        return animal.meow();
    } else {
        // This should never happen with proper typing
        const _exhaustiveCheck: never = animal;
        return _exhaustiveCheck;
    }
}

// 4. Type guard using 'in' operator
function describeAnimal(animal: Animal): string {
    if ("bark" in animal) {
        return `${animal.breed} dog: ${animal.bark()}`;
    } else {
        return `${animal.breed} cat: ${animal.meow()}`;
    }
}

// Test type guards
console.log("=== TYPE GUARDS ===\n");

console.log(processValue(42));
console.log(processValue("hello"));
console.log();

const dog: Dog = {
    breed: "Labrador",
    bark: () => "Woof! Woof!"
};

const cat: Cat = {
    breed: "Siamese",
    meow: () => "Meow!"
};

console.log(`Dog (${dog.breed}) says: ${makeSound(dog)}`);
console.log(`Cat (${cat.breed}) says: ${makeSound(cat)}`);

console.log(`\nDescribe Dog: ${describeAnimal(dog)}`);
console.log(`Describe Cat: ${describeAnimal(cat)}`);

// Type guard with class and instanceof
class Vehicle {
    constructor(public brand: string, public speed: number) {}
}

class Car extends Vehicle {
    honk() {
        return "Beep!";
    }
}

class Bicycle extends Vehicle {
    ringBell() {
        return "Ring!";
    }
}

function testVehicle(vehicle: Vehicle) {
    if (vehicle instanceof Car) {
        console.log(`Car ${vehicle.brand}: ${vehicle.honk()}`);
    } else if (vehicle instanceof Bicycle) {
        console.log(`Bicycle ${vehicle.brand}: ${vehicle.ringBell()}`);
    } else {
        console.log(`Unknown vehicle: ${vehicle.brand}`);
    }
}

const car = new Car("Toyota", 180);
const bike = new Bicycle("Giant", 30);

console.log("\n=== INSTANCEOF TYPE GUARD ===");
testVehicle(car);
testVehicle(bike);

// Type guard for null/undefined
function processInput(input: string | null | undefined): string {
    if (input == null) {  // Checks both null and undefined
        return "No input provided";
    }
    return `Input: ${input.toUpperCase()}`;
}

console.log("\n=== NULL/UNDEFINED GUARD ===");
console.log(processInput("hello"));
console.log(processInput(null));
console.log(processInput(undefined));
```

## Solution 13: Function Overloads

```typescript

// 1. Format function overloads
function format(value: number): string;
function format(value: Date): string;
function format(value: string, uppercase?: boolean): string;
function format(value: any, uppercase?: boolean): string {
    // Implementation handles all cases
    if (typeof value === "number") {
        return `$${value.toFixed(2)}`;
    } else if (value instanceof Date) {
        const year = value.getFullYear();
        const month = String(value.getMonth() + 1).padStart(2, '0');
        const day = String(value.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    } else if (typeof value === "string") {
        return uppercase ? value.toUpperCase() : value;
    }
    return String(value);
}

// 2. Combine function overloads
function combine(a: number, b: number): number;
function combine(a: string, b: string): string;
function combine(a: number[], b: number[]): number[];
function combine(a: any, b: any): any {
    if (typeof a === "number" && typeof b === "number") {
        return a + b;
    } else if (typeof a === "string" && typeof b === "string") {
        return a + b;
    } else if (Array.isArray(a) && Array.isArray(b)) {
        return [...a, ...b];
    }
    throw new Error("Unsupported types for combine");
}

console.log("=== FUNCTION OVERLOADS ===\n");

console.log("format overloads:");
console.log(`  format(42) → ${format(42)}`);
console.log(`  format(new Date()) → ${format(new Date())}`);
console.log(`  format("hello") → ${format("hello")}`);
console.log(`  format("hello", true) → ${format("hello", true)}`);

console.log("\ncombine overloads:");
console.log(`  combine(5, 3) → ${combine(5, 3)}`);
console.log(`  combine("Hello", "World") → ${combine("Hello", "World")}`);
console.log(`  combine([1,2], [3,4]) → [${combine([1,2], [3,4])}]`);

// Additional example: Search function overloads
interface User {
    id: number;
    name: string;
    email: string;
}

const users: User[] = [
    { id: 1, name: "Alice", email: "alice@email.com" },
    { id: 2, name: "Bob", email: "bob@email.com" },
    { id: 3, name: "Charlie", email: "charlie@email.com" }
];

function findUser(id: number): User | undefined;
function findUser(email: string): User | undefined;
function findUser(name: string, byName: true): User | undefined;
function findUser(value: string | number, byName?: boolean): User | undefined {
    if (typeof value === "number") {
        return users.find(u => u.id === value);
    } else if (byName) {
        return users.find(u => u.name.toLowerCase() === value.toLowerCase());
    } else {
        return users.find(u => u.email.toLowerCase() === value.toLowerCase());
    }
}

console.log("\n=== SEARCH OVERLOADS ===");
console.log("findUser(2):", findUser(2));
console.log("findUser('bob@email.com'):", findUser("bob@email.com")?.name);
console.log("findUser('Charlie', true):", findUser("Charlie", true)?.email);

// Practical example: Calculator with overloads
class Calculator {
    add(a: number, b: number): number;
    add(a: string, b: string): string;
    add(a: number[], b: number[]): number[];
    add(a: any, b: any): any {
        if (typeof a === "number" && typeof b === "number") {
            return a + b;
        } else if (typeof a === "string" && typeof b === "string") {
            return a.concat(b);
        } else if (Array.isArray(a) && Array.isArray(b)) {
            return a.map((val, idx) => val + (b[idx] || 0));
        }
        throw new Error("Invalid arguments");
    }
}

const calc = new Calculator();
console.log("\n=== CALCULATOR OVERLOADS ===");
console.log(`  add(10, 20) = ${calc.add(10, 20)}`);
console.log(`  add("Hello ", "World") = ${calc.add("Hello ", "World")}`);
console.log(`  add([1,2,3], [4,5,6]) = [${calc.add([1,2,3], [4,5,6])}]`);
```

## Solution 14: Practical Calculator

```typescript

// Define enum for operations
enum Operation {
    Add = "+",
    Subtract = "-",
    Multiply = "×",
    Divide = "÷"
}

// Define type for calculation
type Calculation = {
    operation: Operation;
    a: number;
    b: number;
    result?: number;
    error?: string;
    timestamp: Date;
};

// Type for valid number inputs
type NumberInput = number | string;

// Calculator class
class TypeScriptCalculator {
    private history: Calculation[] = [];

    // Parse input to number
    private parseNumber(input: NumberInput): number {
        if (typeof input === "number") {
            return input;
        }
        const parsed = parseFloat(input);
        if (isNaN(parsed)) {
            throw new Error(`Invalid number: ${input}`);
        }
        return parsed;
    }

    // Perform calculation
    calculate(operation: Operation, a: NumberInput, b: NumberInput): number {
        const numA = this.parseNumber(a);
        const numB = this.parseNumber(b);
        
        let result: number;
        let error: string | undefined;

        try {
            switch (operation) {
                case Operation.Add:
                    result = numA + numB;
                    break;
                case Operation.Subtract:
                    result = numA - numB;
                    break;
                case Operation.Multiply:
                    result = numA * numB;
                    break;
                case Operation.Divide:
                    if (numB === 0) {
                        throw new Error("Cannot divide by zero!");
                    }
                    result = numA / numB;
                    break;
                default:
                    throw new Error(`Unknown operation: ${operation}`);
            }

            // Record successful calculation
            this.history.push({
                operation,
                a: numA,
                b: numB,
                result,
                timestamp: new Date()
            });

            return result;
        } catch (err) {
            // Record failed calculation
            this.history.push({
                operation,
                a: numA,
                b: numB,
                error: (err as Error).message,
                timestamp: new Date()
            });
            throw err;
        }
    }

    // Get calculation history
    getHistory(): Calculation[] {
        return [...this.history];
    }

    // Get formatted history
    formatHistory(): string {
        if (this.history.length === 0) {
            return "No calculations yet.";
        }

        return this.history
            .map((calc, index) => {
                const op = calc.operation;
                if (calc.error) {
                    return `${index + 1}. ${calc.a} ${op} ${calc.b} = Error: ${calc.error}`;
                }
                return `${index + 1}. ${calc.a} ${op} ${calc.b} = ${calc.result}`;
            })
            .join("\n");
    }

    // Clear history
    clearHistory(): void {
        this.history = [];
    }

    // Get statistics
    getStatistics(): object {
        if (this.history.length === 0) {
            return { message: "No calculations yet" };
        }

        const successful = this.history.filter(h => !h.error);
        const failed = this.history.filter(h => h.error);

        return {
            totalCalculations: this.history.length,
            successful: successful.length,
            failed: failed.length,
            averageResult: successful.reduce((sum, h) => sum + (h.result || 0), 0) / successful.length,
            mostUsedOperation: this.getMostUsedOperation()
        };
    }

    private getMostUsedOperation(): string {
        const counts = this.history.reduce((acc, calc) => {
            acc[calc.operation] = (acc[calc.operation] || 0) + 1;
            return acc;
        }, {} as Record<Operation, number>);

        let maxOp = Operation.Add;
        let maxCount = 0;

        for (const [op, count] of Object.entries(counts)) {
            if (count > maxCount) {
                maxCount = count;
                maxOp = op as Operation;
            }
        }

        return `${maxOp} (${maxCount} times)`;
    }
}

// Test the calculator
console.log("=== TYPESCRIPT CALCULATOR ===\n");

const calculator = new TypeScriptCalculator();

function performCalculation(op: Operation, a: NumberInput, b: NumberInput): void {
    try {
        const result = calculator.calculate(op, a, b);
        console.log(`> ${op} ${a} ${op === Operation.Add ? '+' : op === Operation.Subtract ? '-' : op === Operation.Multiply ? '×' : '÷'} ${b} = ${result}`);
    } catch (err) {
        console.log(`> Error: ${(err as Error).message}`);
    }
}

// Test calculations
console.log("Performing calculations:\n");
performCalculation(Operation.Add, 5, 3);
performCalculation(Operation.Subtract, 10, 4);
performCalculation(Operation.Multiply, 6, 7);
performCalculation(Operation.Divide, 15, 3);
performCalculation(Operation.Divide, 10, 0);
performCalculation(Operation.Add, "20", "30");
performCalculation(Operation.Multiply, "4.5", "2");

console.log("\n=== CALCULATION HISTORY ===");
console.log(calculator.formatHistory());

console.log("\n=== STATISTICS ===");
console.log(calculator.getStatistics());

// Interactive simulation
console.log("\n=== INTERACTIVE SIMULATION ===");
function simulateUserInput(expression: string): void {
    console.log(`\nUser entered: ${expression}`);
    const parts = expression.split(' ');
    if (parts.length === 3) {
        const [a, opSymbol, b] = parts;
        let op: Operation;
        switch (opSymbol) {
            case '+': op = Operation.Add; break;
            case '-': op = Operation.Subtract; break;
            case '*': op = Operation.Multiply; break;
            case '/': op = Operation.Divide; break;
            default: console.log(`Unknown operator: ${opSymbol}`); return;
        }
        try {
            const result = calculator.calculate(op, a, b);
            console.log(`Result: ${result}`);
        } catch (err) {
            console.log(`Error: ${(err as Error).message}`);
        }
    }
}

simulateUserInput("15 + 25");
simulateUserInput("100 / 4");
simulateUserInput("8 * 0");
```

## Solution 15: Student Grade System

```typescript

// Enums
enum GradeLevel {
    Freshman = "Freshman",
    Sophomore = "Sophomore",
    Junior = "Junior",
    Senior = "Senior"
}

enum Semester {
    Fall = "Fall",
    Spring = "Spring",
    Summer = "Summer"
}

enum LetterGrade {
    A = "A",
    AMinus = "A-",
    BPlus = "B+",
    B = "B",
    BMinus = "B-",
    CPlus = "C+",
    C = "C",
    CMinus = "C-",
    DPlus = "D+",
    D = "D",
    F = "F"
}

// Types
type GradePoint = [LetterGrade, number]; // letter grade and numeric value

type Grade = {
    subject: string;
    courseCode: string;
    credits: number;
    semester: Semester;
    year: number;
    grade: LetterGrade;
};

type Course = {
    code: string;
    name: string;
    credits: number;
    department: string;
};

type Student = {
    id: number;
    name: string;
    age: number;
    level: GradeLevel;
    email: string;
    grades: Grade[];
    enrolledCourses: Course[];
};

// Grade point values mapping
const gradePoints: Record<LetterGrade, number> = {
    [LetterGrade.A]: 4.0,
    [LetterGrade.AMinus]: 3.7,
    [LetterGrade.BPlus]: 3.3,
    [LetterGrade.B]: 3.0,
    [LetterGrade.BMinus]: 2.7,
    [LetterGrade.CPlus]: 2.3,
    [LetterGrade.C]: 2.0,
    [LetterGrade.CMinus]: 1.7,
    [LetterGrade.DPlus]: 1.3,
    [LetterGrade.D]: 1.0,
    [LetterGrade.F]: 0.0
};

// Grade System Class
class GradeSystem {
    private students: Map<number, Student> = new Map();
    private courses: Map<string, Course> = new Map();

    // Add a course
    addCourse(course: Course): void {
        this.courses.set(course.code, course);
    }

    // Add a student
    addStudent(student: Student): void {
        this.students.set(student.id, student);
    }

    // Add grade for student
    addGrade(studentId: number, grade: Grade): void {
        const student = this.students.get(studentId);
        if (!student) {
            throw new Error(`Student with ID ${studentId} not found`);
        }
        student.grades.push(grade);
    }

    // Enroll student in course
    enrollStudent(studentId: number, courseCode: string): void {
        const student = this.students.get(studentId);
        const course = this.courses.get(courseCode);

        if (!student) throw new Error(`Student ${studentId} not found`);
        if (!course) throw new Error(`Course ${courseCode} not found`);

        if (!student.enrolledCourses.some(c => c.code === courseCode)) {
            student.enrolledCourses.push(course);
        }
    }

    // Calculate GPA for a student
    calculateGPA(studentId: number): number {
        const student = this.students.get(studentId);
        if (!student) throw new Error(`Student ${studentId} not found`);

        if (student.grades.length === 0) return 0;

        let totalPoints = 0;
        let totalCredits = 0;

        for (const grade of student.grades) {
            const points = gradePoints[grade.grade];
            totalPoints += points * grade.credits;
            totalCredits += grade.credits;
        }

        return totalCredits > 0 ? Number((totalPoints / totalCredits).toFixed(2)) : 0;
    }

    // Generate transcript for a student
    generateTranscript(studentId: number): string {
        const student = this.students.get(studentId);
        if (!student) throw new Error(`Student ${studentId} not found`);

        const gpa = this.calculateGPA(studentId);
        const status = gpa >= 2.0 ? "Good Standing" : "Academic Probation";

        let transcript = `\n=== ACADEMIC TRANSCRIPT ===\n`;
        transcript += `Student: ${student.name} (ID: ${student.id})\n`;
        transcript += `Level: ${student.level}\n`;
        transcript += `Email: ${student.email}\n`;
        transcript += `GPA: ${gpa.toFixed(2)}\n`;
        transcript += `Status: ${status}\n\n`;
        transcript += `GRADES:\n`;
        transcript += `-`.repeat(70) + "\n";
        transcript += `${"Course",-10} ${"Subject",-15} ${"Grade",-6} ${"Credits",-8} ${"Semester",-12}\n`;
        transcript += `-`.repeat(70) + "\n";

        // Sort grades by year and semester
        const sortedGrades = [...student.grades].sort((a, b) => {
            if (a.year !== b.year) return a.year - b.year;
            const semesterOrder = { [Semester.Fall]: 0, [Semester.Spring]: 1, [Semester.Summer]: 2 };
            return semesterOrder[a.semester] - semesterOrder[b.semester];
        });

        for (const grade of sortedGrades) {
            transcript += `${grade.courseCode,-10} ${grade.subject,-15} ${grade.grade,-6} ${grade.credits,-8} ${grade.semester} ${grade.year}\n`;
        }

        transcript += `-`.repeat(70) + "\n";
        transcript += `Total Credits: ${student.grades.reduce((sum, g) => sum + g.credits, 0)}\n`;

        return transcript;
    }

    // Get top students
    getTopStudents(limit: number = 5): { name: string; gpa: number }[] {
        const studentGPAs: { name: string; gpa: number }[] = [];

        for (const [id, student] of this.students) {
            const gpa = this.calculateGPA(id);
            studentGPAs.push({ name: student.name, gpa });
        }

        return studentGPAs
            .sort((a, b) => b.gpa - a.gpa)
            .slice(0, limit);
    }

    // Check graduation requirements
    checkGraduationRequirements(studentId: number): { eligible: boolean; missing: string[] } {
        const student = this.students.get(studentId);
        if (!student) throw new Error(`Student ${studentId} not found`);

        const missing: string[] = [];
        const totalCredits = student.grades.reduce((sum, g) => sum + g.credits, 0);
        const gpa = this.calculateGPA(studentId);

        if (totalCredits < 120) {
            missing.push(`Need ${120 - totalCredits} more credits (currently ${totalCredits})`);
        }

        if (gpa < 2.0) {
            missing.push(`GPA too low: ${gpa.toFixed(2)} (minimum 2.0 required)`);
        }

        // Check major requirements (simplified)
        const mathCourses = student.grades.filter(g => g.subject.includes("MATH")).length;
        if (mathCourses < 4) {
            missing.push(`Need ${4 - mathCourses} more MATH courses`);
        }

        return {
            eligible: missing.length === 0,
            missing
        };
    }
}

// Test the grade system
console.log("=== STUDENT GRADE SYSTEM ===\n");

const gradeSystem = new GradeSystem();

// Add courses
gradeSystem.addCourse({ code: "MATH101", name: "Calculus I", credits: 3, department: "Mathematics" });
gradeSystem.addCourse({ code: "MATH201", name: "Calculus II", credits: 3, department: "Mathematics" });
gradeSystem.addCourse({ code: "CS101", name: "Programming Fundamentals", credits: 4, department: "Computer Science" });
gradeSystem.addCourse({ code: "CS201", name: "Data Structures", credits: 4, department: "Computer Science" });
gradeSystem.addCourse({ code: "PHYS101", name: "Physics I", credits: 4, department: "Physics" });

// Add students
const alice: Student = {
    id: 1001,
    name: "Alice Johnson",
    age: 20,
    level: GradeLevel.Sophomore,
    email: "alice@university.edu",
    grades: [],
    enrolledCourses: []
};

const bob: Student = {
    id: 1002,
    name: "Bob Smith",
    age: 21,
    level: GradeLevel.Junior,
    email: "bob@university.edu",
    grades: [],
    enrolledCourses: []
};

const charlie: Student = {
    id: 1003,
    name: "Charlie Brown",
    age: 19,
    level: GradeLevel.Freshman,
    email: "charlie@university.edu",
    grades: [],
    enrolledCourses: []
};

gradeSystem.addStudent(alice);
gradeSystem.addStudent(bob);
gradeSystem.addStudent(charlie);

// Add grades for Alice
gradeSystem.addGrade(1001, {
    subject: "Calculus I",
    courseCode: "MATH101",
    credits: 3,
    semester: Semester.Fall,
    year: 2023,
    grade: LetterGrade.A
});

gradeSystem.addGrade(1001, {
    subject: "Programming Fundamentals",
    courseCode: "CS101",
    credits: 4,
    semester: Semester.Fall,
    year: 2023,
    grade: LetterGrade.AMinus
});

gradeSystem.addGrade(1001, {
    subject: "Physics I",
    courseCode: "PHYS101",
    credits: 4,
    semester: Semester.Spring,
    year: 2024,
    grade: LetterGrade.BPlus
});

// Add grades for Bob
gradeSystem.addGrade(1002, {
    subject: "Calculus I",
    courseCode: "MATH101",
    credits: 3,
    semester: Semester.Fall,
    year: 2022,
    grade: LetterGrade.B
});

gradeSystem.addGrade(1002, {
    subject: "Data Structures",
    courseCode: "CS201",
    credits: 4,
    semester: Semester.Spring,
    year: 2023,
    grade: LetterGrade.BPlus
});

// Add grades for Charlie
gradeSystem.addGrade(1003, {
    subject: "Programming Fundamentals",
    courseCode: "CS101",
    credits: 4,
    semester: Semester.Fall,
    year: 2023,
    grade: LetterGrade.CPlus
});

// Display transcripts
console.log(gradeSystem.generateTranscript(1001));
console.log(gradeSystem.generateTranscript(1002));
console.log(gradeSystem.generateTranscript(1003));

// Show top students
console.log("\n=== TOP STUDENTS ===");
const topStudents = gradeSystem.getTopStudents();
topStudents.forEach((student, index) => {
    console.log(`${index + 1}. ${student.name} (GPA: ${student.gpa.toFixed(2)})`);
});

// Check graduation requirements
console.log("\n=== GRADUATION CHECK ===");
const gradCheck = gradeSystem.checkGraduationRequirements(1001);
console.log(`Alice eligible: ${gradCheck.eligible}`);
if (!gradCheck.eligible) {
    console.log("Missing:", gradCheck.missing);
}

// GPA distribution
console.log("\n=== GPA DISTRIBUTION ===");
const gpas = [1001, 1002, 1003].map(id => gradeSystem.calculateGPA(id));
console.log(`Average GPA: ${(gpas.reduce((a, b) => a + b, 0) / gpas.length).toFixed(2)}`);
console.log(`Highest GPA: ${Math.max(...gpas).toFixed(2)}`);
console.log(`Lowest GPA: ${Math.min(...gpas).toFixed(2)}`);
```