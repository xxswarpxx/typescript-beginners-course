# Module 07: Advanced Types - Theory

## 1. Introduction to Advanced Types 🚀

TypeScript's type system goes far beyond basic types. Advanced types allow you to create complex, expressive, and safe type relationships that model real-world scenarios with precision.

### Why Advanced Types?
- ✅ **Type Safety** - Catch more errors at compile time
- ✅ **Expressiveness** - Model complex data structures
- ✅ **Reusability** - Create flexible, generic type utilities
- ✅ **Documentation** - Types serve as living documentation
- ✅ **Developer Experience** - Better IntelliSense and autocomplete

## 2. Union and Intersection Types 🔀

### Union Types (`|`)
A value can be one of several types:

```typescript
type ID = number | string;
type Status = "success" | "error" | "loading" | "idle";
type Result = string | string[] | null;

function processId(id: ID): void {
    if (typeof id === "number") {
        console.log(`Processing numeric ID: ${id}`);
    } else {
        console.log(`Processing string ID: ${id}`);
    }
}

let status: Status = "success";
status = "error";  // OK
// status = "invalid"; // Error
```

### Discriminated Unions
Using a common property to differentiate:

```typescript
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

type Shape = Circle | Rectangle | Triangle;

function getArea(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "rectangle":
            return shape.width * shape.height;
        case "triangle":
            return 0.5 * shape.base * shape.height;
        default:
            // Exhaustive check
            const _exhaustive: never = shape;
            return _exhaustive;
    }
}
```

### Intersection Types (`&`)
Combine multiple types into one:

```typescript
interface Person {
    name: string;
    age: number;
}

interface Employee {
    employeeId: number;
    department: string;
}

type Worker = Person & Employee;

const worker: Worker = {
    name: "Alice",
    age: 30,
    employeeId: 12345,
    department: "Engineering"
};
```

## 3. Type Guards and Narrowing 🔒

### typeof Type Guard
```typescript
function processValue(value: string | number | boolean): string {
    if (typeof value === "string") {
        return `String: ${value.toUpperCase()}`;
    } else if (typeof value === "number") {
        return `Number: ${value * 2}`;
    } else {
        return `Boolean: ${value}`;
    }
}
```

### instanceof Type Guard
```typescript
class Dog {
    bark() { return "Woof!"; }
}

class Cat {
    meow() { return "Meow!"; }
}

function makeSound(animal: Dog | Cat): string {
    if (animal instanceof Dog) {
        return animal.bark();
    } else {
        return animal.meow();
    }
}
```

### in Operator Type Guard
```typescript
interface Car {
    drive(): void;
    honk(): void;
}

interface Boat {
    sail(): void;
    anchor(): void;
}

function operate(vehicle: Car | Boat) {
    if ("drive" in vehicle) {
        vehicle.drive();
        vehicle.honk();
    } else {
        vehicle.sail();
        vehicle.anchor();
    }
}
```

### Custom Type Guards
```typescript
interface Fish {
    swim(): void;
    layEggs(): boolean;
}

interface Bird {
    fly(): void;
    layEggs(): boolean;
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

### Assertion Functions
```typescript
function assert(condition: any, msg: string): asserts condition {
    if (!condition) {
        throw new Error(msg);
    }
}

function assertIsNumber(val: any): asserts val is number {
    if (typeof val !== "number") {
        throw new Error("Not a number!");
    }
}

function multiply(x: any, y: any) {
    assertIsNumber(x);
    assertIsNumber(y);
    return x * y;  // TypeScript knows x and y are numbers
}
```

## 4. Mapped Types 🗺️

Mapped types allow you to create new types by transforming properties of existing types.

### Basic Mapped Type
```typescript
type Readonly<T> = {
    readonly [P in keyof T]: T[P];
};

type Partial<T> = {
    [P in keyof T]?: T[P];
};

type Nullable<T> = {
    [P in keyof T]: T[P] | null;
};

interface User {
    name: string;
    age: number;
    email: string;
}

type ReadonlyUser = Readonly<User>;
type PartialUser = Partial<User>;
type NullableUser = Nullable<User>;
```

### Mapped Type Modifiers
```typescript
// Remove readonly
type Mutable<T> = {
    -readonly [P in keyof T]: T[P];
};

// Make all properties required (remove optional)
type Required<T> = {
    [P in keyof T]-?: T[P];
};

interface Config {
    readonly id: number;
    name?: string;
    port?: number;
}

type MutableConfig = Mutable<Config>;  // id is no longer readonly
type RequiredConfig = Required<Config>; // name and port are required
```

### Key Remapping (TypeScript 4.1+)
```typescript
type Getters<T> = {
    [P in keyof T as `get${Capitalize<string & P>}`]: () => T[P];
};

type Setters<T> = {
    [P in keyof T as `set${Capitalize<string & P>}`]: (value: T[P]) => void;
};

type Person = {
    name: string;
    age: number;
};

type PersonGetters = Getters<Person>;
// {
//   getName: () => string;
//   getAge: () => number;
// }
```

## 5. Conditional Types 🔄

Conditional types select a type based on a condition.

### Basic Conditional Types
```typescript
type IsString<T> = T extends string ? true : false;
type IsNumber<T> = T extends number ? true : false;

type A = IsString<string>;  // true
type B = IsString<number>;  // false
type C = IsNumber<number>;  // true

type ElementType<T> = T extends (infer U)[] ? U : T;
type D = ElementType<string[]>;  // string
type E = ElementType<number[]>;   // number
type F = ElementType<boolean>;    // boolean
```

### Nested Conditional Types
```typescript
type TypeName<T> = 
    T extends string ? "string" :
    T extends number ? "number" :
    T extends boolean ? "boolean" :
    T extends undefined ? "undefined" :
    T extends Function ? "function" :
    "object";

type T0 = TypeName<string>;   // "string"
type T1 = TypeName<number>;   // "number"
type T2 = TypeName<true>;     // "boolean"
```

### Distributive Conditional Types
```typescript
type ToArray<T> = T extends any ? T[] : never;
type T3 = ToArray<string | number>;  // string[] | number[]

type Exclude<T, U> = T extends U ? never : T;
type T4 = Exclude<"a" | "b" | "c", "a" | "b">;  // "c"

type Extract<T, U> = T extends U ? T : never;
type T5 = Extract<"a" | "b" | "c", "a" | "c">;  // "a" | "c"
```

### The `infer` Keyword
```typescript
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
type Parameters<T> = T extends (...args: infer P) => any ? P : never;

function add(a: number, b: number): number {
    return a + b;
}

type AddReturn = ReturnType<typeof add>;  // number
type AddParams = Parameters<typeof add>;  // [number, number]
```

## 6. Template Literal Types 📝

Template literal types allow you to create string types based on patterns.

### Basic Template Literal Types
```typescript
type World = "world";
type Greeting = `hello ${World}`;  // "hello world"

type VerticalAlignment = "top" | "middle" | "bottom";
type HorizontalAlignment = "left" | "center" | "right";

type Alignment = `${VerticalAlignment}-${HorizontalAlignment}`;
// "top-left" | "top-center" | "top-right" | "middle-left" | ...
```

### String Unions with Template Literals
```typescript
type Size = "small" | "medium" | "large";
type Color = "red" | "green" | "blue";

type SizeColor = `${Size}-${Color}`;
// "small-red" | "small-green" | "small-blue" | ...

type EventName<T extends string> = `${T}Changed` | `${T}Updated` | `${T}Deleted`;
type UserEvents = EventName<"user">;  // "userChanged" | "userUpdated" | "userDeleted"
```

### Intrinsic String Manipulation Types
```typescript
type Greeting = "hello, world";
type ShoutyGreeting = Uppercase<Greeting>;  // "HELLO, WORLD"
type WhisperGreeting = Lowercase<Greeting>; // "hello, world"
type CapitalizedGreeting = Capitalize<Greeting>;  // "Hello, world"
type UncapitalizedGreeting = Uncapitalize<Greeting>;  // "hello, world"
```

## 7. Utility Types 🛠️

TypeScript provides many built-in utility types:

### Partial, Required, Readonly
```typescript
interface User {
    name: string;
    age?: number;
    email: string;
}

type PartialUser = Partial<User>;     // All properties optional
type RequiredUser = Required<User>;   // All properties required
type ReadonlyUser = Readonly<User>;   // All properties readonly
```

### Pick, Omit
```typescript
type UserPreview = Pick<User, "name" | "email">;  // Only name and email
type UserWithoutEmail = Omit<User, "email">;      // All except email
```

### Record
```typescript
type UserRoles = Record<string, string[]>;
const roles: UserRoles = {
    admin: ["create", "read", "update", "delete"],
    user: ["read"],
    guest: []
};

type PageInfo = Record<"home" | "about" | "contact", { title: string; url: string }>;
```

### Exclude, Extract, NonNullable
```typescript
type T = Exclude<"a" | "b" | "c", "a" | "b">;  // "c"
type U = Extract<"a" | "b" | "c", "a" | "c">;  // "a" | "c"
type V = NonNullable<string | number | null | undefined>;  // string | number
```

### Parameters, ReturnType, ConstructorParameters
```typescript
function f(a: number, b: string): boolean {
    return a > 0 && b.length > 0;
}

type FParams = Parameters<typeof f>;        // [number, string]
type FReturn = ReturnType<typeof f>;        // boolean

class Person {
    constructor(name: string, age: number) {}
}

type PersonParams = ConstructorParameters<typeof Person>;  // [string, number]
```

### Awaited (TypeScript 4.5+)
```typescript
type PromiseResult = Awaited<Promise<string>>;  // string
type NestedResult = Awaited<Promise<Promise<number>>>;  // number
```

## 8. Indexed Access Types 🔍

Access a property type using an index:

```typescript
interface Person {
    name: string;
    age: number;
    address: {
        street: string;
        city: string;
    };
}

type NameType = Person["name"];           // string
type AgeType = Person["age"];             // number
type AddressType = Person["address"];     // { street: string; city: string }
type StreetType = Person["address"]["street"];  // string

// With union keys
type PersonKeys = "name" | "age";
type PersonPart = Person[PersonKeys];  // string | number
```

## 9. Keyof Type Operator 🔑

The `keyof` operator produces a union of all property keys:

```typescript
interface Person {
    name: string;
    age: number;
    email: string;
}

type PersonKeys = keyof Person;  // "name" | "age" | "email"

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const person: Person = { name: "Alice", age: 30, email: "alice@email.com" };
const name = getProperty(person, "name");  // OK
// const invalid = getProperty(person, "invalid"); // Error
```

## 10. Typeof Type Operator 🔍

The `typeof` operator captures the type of a value:

```typescript
const person = {
    name: "Alice",
    age: 30,
    email: "alice@email.com"
};

type PersonType = typeof person;
// { name: string; age: number; email: string; }

function createPerson(): typeof person {
    return { name: "Bob", age: 25, email: "bob@email.com" };
}
```

## 11. ThisType and ThisParameterType 🎯

### Typing `this` in functions
```typescript
interface User {
    name: string;
    age: number;
}

function greet(this: User) {
    return `Hello, I'm ${this.name}`;
}

const user: User & { greet: typeof greet } = {
    name: "Alice",
    age: 30,
    greet
};

console.log(user.greet());  // "Hello, I'm Alice"
```

### ThisType Utility
```typescript
type ObjectDescriptor<D, M> = {
    data?: D;
    methods?: M & ThisType<D & M>;
};

function makeObject<D, M>(desc: ObjectDescriptor<D, M>): D & M {
    let data: object = desc.data || {};
    let methods: object = desc.methods || {};
    return { ...data, ...methods } as D & M;
}

const obj = makeObject({
    data: { x: 0, y: 0 },
    methods: {
        moveBy(dx: number, dy: number) {
            this.x += dx;  // TypeScript knows this has x and y
            this.y += dy;
        }
    }
});
```

## 12. Practical Examples 🛠️

### Example 1: Type-safe Event System
```typescript
type EventMap = {
    click: { x: number; y: number };
    keypress: { key: string; ctrlKey: boolean };
    resize: { width: number; height: number };
};

type EventType = keyof EventMap;

class EventEmitter {
    private listeners: Map<EventType, Function[]> = new Map();

    on<E extends EventType>(event: E, handler: (data: EventMap[E]) => void): void {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event)!.push(handler);
    }

    emit<E extends EventType>(event: E, data: EventMap[E]): void {
        const handlers = this.listeners.get(event) || [];
        handlers.forEach(handler => handler(data));
    }
}
```

### Example 2: Deep Readonly
```typescript
type DeepReadonly<T> = {
    readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

interface User {
    name: string;
    address: {
        street: string;
        city: string;
        coordinates: {
            lat: number;
            lng: number;
        };
    };
}

type ReadonlyUser = DeepReadonly<User>;
// All properties are deeply readonly
```

### Example 3: Function Property Getters/Setters
```typescript
type Getters<T> = {
    [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type Setters<T> = {
    [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void;
};

type FullAPI<T> = Getters<T> & Setters<T>;

interface Person {
    name: string;
    age: number;
}

type PersonAPI = FullAPI<Person>;
// {
//   getName: () => string;
//   setName: (value: string) => void;
//   getAge: () => number;
//   setAge: (value: number) => void;
// }
```

## 13. Best Practices 🌟

### 1. Use Discriminated Unions for State Management
```typescript
type State = 
    | { status: "loading" }
    | { status: "success"; data: string[] }
    | { status: "error"; error: Error };
```

### 2. Leverage Conditional Types for Type Safety
```typescript
type NonNullableProps<T> = {
    [P in keyof T]: null extends T[P] ? never : P;
}[keyof T];
```

### 3. Use Template Literal Types for String Patterns
```typescript
type CSSUnit = `${number}px` | `${number}em` | `${number}rem` | `${number}%`;
type Padding = `${CSSUnit} ${CSSUnit}`;
```

### 4. Create Reusable Type Utilities
```typescript
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
type WithTimestamp = { createdAt: Date; updatedAt: Date };
```

## Key Takeaways 🎯

After this module, you should understand:
- ✅ Union and intersection types
- ✅ Discriminated unions
- ✅ Type guards and narrowing
- ✅ Mapped types and modifiers
- ✅ Conditional types and `infer`
- ✅ Template literal types
- ✅ Built-in utility types
- ✅ Indexed access and keyof
- ✅ Practical applications
- ✅ Best practices

## Practice Questions 🤔

1. When would you use a discriminated union vs a union of types?
2. How do conditional types improve library APIs?
3. What's the difference between `Pick` and `Omit`?
4. How can template literal types improve string validation?
5. When should you use `infer` in conditional types?
6. How do mapped types with `as` clause help with type transformations?
7. What are the performance implications of complex type utilities?