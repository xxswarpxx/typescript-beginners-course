# Module 02: Interfaces and Types - Theory

## 1. What are Interfaces? 📋

An **interface** in TypeScript defines the **shape** of an object - what properties and methods it should have. Think of it as a **contract** that an object must follow.

### Real-World Analogy
```
Driver's License (Interface)
┌─────────────────────┐
│ name: string        │
│ age: number         │
│ hasPicture: boolean │
│ drive(): void       │
└─────────────────────┘
           │
           ▼
    Any valid driver's license
    must have these properties
```

### Basic Interface Syntax
```typescript
interface Person {
    name: string;
    age: number;
    email: string;
}

// Using the interface
let alice: Person = {
    name: "Alice",
    age: 25,
    email: "alice@email.com"
};

// This would cause an error:
// let bob: Person = {
//     name: "Bob",
//     age: 30
//     // Error: Property 'email' is missing
// };
```

## 2. Interfaces vs Type Aliases ⚔️

Both can define object shapes, but they have differences:

### Type Alias
```typescript
type Person = {
    name: string;
    age: number;
};
```

### Interface
```typescript
interface Person {
    name: string;
    age: number;
}
```

### Key Differences

| Feature | Interface | Type Alias |
|---------|-----------|------------|
| Extending | `extends` | `&` (intersection) |
| Merging | ✅ Can be merged | ❌ Cannot be merged |
| Computed properties | ❌ | ✅ |
| Unions/Intersections | ❌ | ✅ |
| Primitive types | ❌ | ✅ |
| Tuples | ❌ | ✅ |

### When to use which?
- **Interface** - When defining object shapes that might be extended
- **Type** - When you need unions, intersections, or primitive types

## 3. Optional Properties ❓

Properties that may or may not exist:

```typescript
interface User {
    id: number;
    name: string;
    email?: string;  // Optional
    phone?: string;  // Optional
}

let user1: User = { id: 1, name: "Alice" };  // OK
let user2: User = { id: 2, name: "Bob", email: "bob@email.com" };  // OK
```

## 4. Readonly Properties 🔒

Properties that cannot be changed after initialization:

```typescript
interface Config {
    readonly id: number;
    readonly apiKey: string;
    name: string;  // Not readonly
}

let config: Config = { id: 1, apiKey: "abc123", name: "My App" };
// config.id = 2;  // Error: Cannot assign to 'id' because it is a read-only property
config.name = "New Name";  // OK
```

### Readonly Array
```typescript
let numbers: readonly number[] = [1, 2, 3];
// numbers.push(4);  // Error: Property 'push' does not exist on type 'readonly number[]'
```

## 5. Extending Interfaces 🧬

Interfaces can extend other interfaces (inheritance):

```typescript
interface Animal {
    name: string;
    age: number;
}

interface Dog extends Animal {
    breed: string;
    bark(): void;
}

interface Cat extends Animal {
    isIndoor: boolean;
    meow(): void;
}

let myDog: Dog = {
    name: "Rex",
    age: 3,
    breed: "German Shepherd",
    bark: () => console.log("Woof!")
};
```

### Multiple Inheritance
```typescript
interface Flyable {
    fly(): void;
}

interface Swimmable {
    swim(): void;
}

interface Duck extends Flyable, Swimmable {
    name: string;
    quack(): void;
}
```

## 6. Intersection Types (&) 🔀

Combine multiple types into one:

```typescript
type Person = {
    name: string;
    age: number;
};

type Employee = {
    company: string;
    salary: number;
};

type WorkingPerson = Person & Employee;

let worker: WorkingPerson = {
    name: "Alice",
    age: 30,
    company: "Tech Corp",
    salary: 75000
};
```

### Interface vs Intersection
```typescript
// Using interface extension
interface A { x: number }
interface B extends A { y: number }

// Using intersection
type C = { x: number } & { y: number };
```

## 7. Union Types (|) 🔀

A value can be one of several types:

```typescript
type ID = number | string;
type Status = "active" | "inactive" | "pending";

let userId: ID = 123;
userId = "abc123";
// userId = true;  // Error

let userStatus: Status = "active";
userStatus = "inactive";
// userStatus = "deleted";  // Error
```

### Union of Objects
```typescript
type Circle = {
    kind: "circle";
    radius: number;
};

type Square = {
    kind: "square";
    side: number;
};

type Shape = Circle | Square;

function getArea(shape: Shape): number {
    if (shape.kind === "circle") {
        return Math.PI * shape.radius ** 2;
    } else {
        return shape.side ** 2;
    }
}
```

## 8. Discriminated Unions 🎯

A pattern where each type in a union has a common property (discriminant):

```typescript
interface Success {
    status: "success";
    data: string[];
}

interface Error {
    status: "error";
    error: string;
}

interface Loading {
    status: "loading";
}

type ApiResponse = Success | Error | Loading;

function handleResponse(response: ApiResponse) {
    switch (response.status) {
        case "success":
            console.log("Data:", response.data);
            break;
        case "error":
            console.log("Error:", response.error);
            break;
        case "loading":
            console.log("Loading...");
            break;
    }
}
```

## 9. Type Guards 🔒

Functions that tell TypeScript what type a variable is:

### typeof Type Guard
```typescript
function process(value: string | number) {
    if (typeof value === "string") {
        return value.toUpperCase();  // TypeScript knows it's string
    }
    return value * 2;  // TypeScript knows it's number
}
```

### instanceof Type Guard
```typescript
class Dog {
    bark() { console.log("Woof!"); }
}

class Cat {
    meow() { console.log("Meow!"); }
}

function makeSound(animal: Dog | Cat) {
    if (animal instanceof Dog) {
        animal.bark();  // TypeScript knows it's Dog
    } else {
        animal.meow();  // TypeScript knows it's Cat
    }
}
```

### in Operator Type Guard
```typescript
interface Car {
    drive(): void;
}

interface Boat {
    sail(): void;
}

function operate(vehicle: Car | Boat) {
    if ("drive" in vehicle) {
        vehicle.drive();  // TypeScript knows it's Car
    } else {
        vehicle.sail();  // TypeScript knows it's Boat
    }
}
```

### Custom Type Guards
```typescript
interface Fish {
    swim(): void;
    layEggs(): void;
}

interface Bird {
    fly(): void;
    layEggs(): void;
}

function isFish(pet: Fish | Bird): pet is Fish {
    return (pet as Fish).swim !== undefined;
}

function move(pet: Fish | Bird) {
    if (isFish(pet)) {
        pet.swim();  // TypeScript knows it's Fish
    } else {
        pet.fly();   // TypeScript knows it's Bird
    }
}
```

## 10. Index Signatures 🔢

For objects with dynamic property names:

```typescript
interface Dictionary {
    [key: string]: string;  // Any string key maps to string value
}

let colors: Dictionary = {
    "red": "#FF0000",
    "green": "#00FF00",
    "blue": "#0000FF"
};

interface NumberDictionary {
    [key: string]: number;
    length: number;    // OK
    // name: string;   // Error: Type 'string' is not assignable to type 'number'
}
```

## 11. Function Interfaces 📞

Interfaces can also describe function types:

```typescript
interface MathOperation {
    (a: number, b: number): number;
}

const add: MathOperation = (x, y) => x + y;
const multiply: MathOperation = (x, y) => x * y;

console.log(add(5, 3));      // 8
console.log(multiply(5, 3)); // 15
```

### With Properties
```typescript
interface Counter {
    (start: number): string;
    interval: number;
    reset(): void;
}

function getCounter(): Counter {
    let counter = function(start: number) {
        return `Started at ${start}`;
    } as Counter;
    
    counter.interval = 1000;
    counter.reset = () => console.log("Reset");
    
    return counter;
}
```

## 12. Class Interfaces 🏫

Interfaces can define the shape of a class:

```typescript
interface ClockInterface {
    currentTime: Date;
    setTime(d: Date): void;
}

class Clock implements ClockInterface {
    currentTime: Date = new Date();
    
    setTime(d: Date): void {
        this.currentTime = d;
    }
    
    constructor(h: number, m: number) {
        // constructor implementation
    }
}
```

### Interface for Constructor (Static Side)
```typescript
interface ClockConstructor {
    new (hour: number, minute: number): ClockInterface;
}

interface ClockInterface {
    tick(): void;
}

function createClock(
    ctor: ClockConstructor,
    hour: number,
    minute: number
): ClockInterface {
    return new ctor(hour, minute);
}

class DigitalClock implements ClockInterface {
    constructor(h: number, m: number) { }
    tick() {
        console.log("beep beep");
    }
}
```

## 13. Generic Interfaces 📦

Interfaces can work with any type:

```typescript
interface Box<T> {
    value: T;
    getValue(): T;
    setValue(value: T): void;
}

let numberBox: Box<number> = {
    value: 42,
    getValue() { return this.value; },
    setValue(v) { this.value = v; }
};

let stringBox: Box<string> = {
    value: "hello",
    getValue() { return this.value; },
    setValue(v) { this.value = v; }
};
```

## 14. Best Practices 🌟

### 1. Use Interfaces for Objects
```typescript
// Good
interface User {
    id: number;
    name: string;
}

// Also good (if you need unions)
type ID = number | string;
```

### 2. Be Descriptive
```typescript
// Bad
interface Data {
    a: string;
    b: number;
}

// Good
interface UserProfile {
    username: string;
    age: number;
}
```

### 3. Use Optional Properties Wisely
```typescript
interface Config {
    required: string;
    optional?: string;  // Clearly marked as optional
}
```

### 4. Prefer Interfaces for Public APIs
```typescript
// Interfaces can be extended by users
export interface PublicAPI {
    method(): void;
}
```

### 5. Use Readonly for Immutable Properties
```typescript
interface Point {
    readonly x: number;
    readonly y: number;
}
```

## Key Takeaways 🎯

After this module, you should understand:
- ✅ What interfaces are and how to use them
- ✅ Interface vs type alias differences
- ✅ Optional and readonly properties
- ✅ Extending interfaces
- ✅ Intersection and union types
- ✅ Discriminated unions
- ✅ Type guards (typeof, instanceof, in, custom)
- ✅ Index signatures
- ✅ Function interfaces
- ✅ Class interfaces
- ✅ Generic interfaces
- ✅ Best practices

## Practice Questions 🤔

1. When would you use an interface instead of a type alias?
2. How do discriminated unions make code safer?
3. What's the difference between `extends` and `&`?
4. When would you use a custom type guard?
5. How do index signatures help with dynamic objects?
6. What's the purpose of readonly properties?
7. How do generic interfaces improve code reusability?