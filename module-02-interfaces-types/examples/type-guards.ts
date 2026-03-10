/**
 * Module 02: Interfaces and Types
 * Example 4: Type Guards
 */

// ==============================================
// 1. TYPEOF TYPE GUARD
// ==============================================

console.log("=".repeat(60));
console.log("TYPEOF TYPE GUARD");
console.log("=".repeat(60));

function processValue(value: string | number | boolean): string {
    // typeof type guard
    if (typeof value === "string") {
        return `String (length ${value.length}): ${value.toUpperCase()}`;
    } else if (typeof value === "number") {
        return `Number (squared): ${value * value}`;
    } else if (typeof value === "boolean") {
        return `Boolean: ${value ? "true" : "false"}`;
    }
    return "Unknown type";
}

console.log(processValue("hello"));
console.log(processValue(42));
console.log(processValue(true));

// ==============================================
// 2. INSTANCEOF TYPE GUARD
// ==============================================

class Dog {
    constructor(public name: string, public breed: string) {}
    
    bark(): string {
        return "Woof! Woof!";
    }
    
    wagTail(): string {
        return `${this.name} is wagging tail`;
    }
}

class Cat {
    constructor(public name: string, public color: string) {}
    
    meow(): string {
        return "Meow!";
    }
    
    purr(): string {
        return `${this.name} is purring`;
    }
}

class Bird {
    constructor(public name: string, public canFly: boolean) {}
    
    chirp(): string {
        return "Chirp!";
    }
    
    fly(): string {
        return this.canFly ? `${this.name} is flying` : `${this.name} cannot fly`;
    }
}

console.log("\n" + "=".repeat(60));
console.log("INSTANCEOF TYPE GUARD");
console.log("=".repeat(60));

const dog = new Dog("Rex", "German Shepherd");
const cat = new Cat("Whiskers", "orange");
const bird = new Bird("Tweety", true);

function handleAnimal(animal: Dog | Cat | Bird): string {
    // instanceof type guard
    if (animal instanceof Dog) {
        return `Dog ${animal.name} (${animal.breed}): ${animal.bark()} ${animal.wagTail()}`;
    } else if (animal instanceof Cat) {
        return `Cat ${animal.name} (${animal.color}): ${animal.meow()} ${animal.purr()}`;
    } else if (animal instanceof Bird) {
        return `Bird ${animal.name}: ${animal.chirp()} ${animal.fly()}`;
    }
    return "Unknown animal";
}

console.log(handleAnimal(dog));
console.log(handleAnimal(cat));
console.log(handleAnimal(bird));

// ==============================================
// 3. IN OPERATOR TYPE GUARD
// ==============================================

interface Car {
    brand: string;
    model: string;
    drive(): string;
    honk(): string;
}

interface Boat {
    brand: string;
    model: string;
    sail(): string;
    anchor(): string;
}

interface Plane {
    brand: string;
    model: string;
    fly(): string;
    land(): string;
}

console.log("\n" + "=".repeat(60));
console.log("IN OPERATOR TYPE GUARD");
console.log("=".repeat(60));

const car: Car = {
    brand: "Toyota",
    model: "Corolla",
    drive() { return "Driving on road"; },
    honk() { return "Beep beep!"; }
};

const boat: Boat = {
    brand: "Bayliner",
    model: "Element",
    sail() { return "Sailing on water"; },
    anchor() { return "Dropping anchor"; }
};

const plane: Plane = {
    brand: "Boeing",
    model: "747",
    fly() { return "Flying in air"; },
    land() { return "Landing..."; }
};

function operateVehicle(vehicle: Car | Boat | Plane): string {
    // in operator type guard
    if ("drive" in vehicle) {
        return `${vehicle.brand} ${vehicle.model}: ${vehicle.drive()} - ${vehicle.honk()}`;
    } else if ("sail" in vehicle) {
        return `${vehicle.brand} ${vehicle.model}: ${vehicle.sail()} - ${vehicle.anchor()}`;
    } else if ("fly" in vehicle) {
        return `${vehicle.brand} ${vehicle.model}: ${vehicle.fly()} - ${vehicle.land()}`;
    }
    return "Unknown vehicle";
}

console.log(operateVehicle(car));
console.log(operateVehicle(boat));
console.log(operateVehicle(plane));

// ==============================================
// 4. CUSTOM TYPE GUARDS
// ==============================================

interface Fish {
    swim(): string;
    layEggs(): boolean;
}

interface Bird2 {
    fly(): string;
    layEggs(): boolean;
}

function isFish(pet: Fish | Bird2): pet is Fish {
    return (pet as Fish).swim !== undefined;
}

function isBird2(pet: Fish | Bird2): pet is Bird2 {  // Renamed from isBird to isBird2
    return (pet as Bird2).fly !== undefined;
}

console.log("\n" + "=".repeat(60));
console.log("CUSTOM TYPE GUARDS");
console.log("=".repeat(60));

const fish: Fish = {
    swim() { return "Fish is swimming"; },
    layEggs() { return true; }
};

const bird2: Bird2 = {
    fly() { return "Bird is flying"; },
    layEggs() { return true; }
};

function move(pet: Fish | Bird2): string {
    if (isFish(pet)) {
        return pet.swim();
    } else if (isBird2(pet)) {  // Usamos isBird2 aquí
        return pet.fly();
    }
    return "Unknown pet";
}

console.log(move(fish));
console.log(move(bird2));

// Demostramos ambas funciones type guard
console.log("\nType guard demonstration:");
console.log(`isFish(fish): ${isFish(fish)}`);
console.log(`isBird2(bird2): ${isBird2(bird2)}`);

// ==============================================
// 5. DISCRIMINATED UNION WITH TYPE GUARDS
// ==============================================

type Circle2 = {
    kind: "circle";
    radius: number;
};

type Rectangle2 = {
    kind: "rectangle";
    width: number;
    height: number;
};

type Shape2 = Circle2 | Rectangle2;

function isCircle(shape: Shape2): shape is Circle2 {
    return shape.kind === "circle";
}

function isRectangle2(shape: Shape2): shape is Rectangle2 {  // Renamed from isRectangle to isRectangle2
    return shape.kind === "rectangle";
}

console.log("\n" + "=".repeat(60));
console.log("DISCRIMINATED UNION WITH TYPE GUARDS");
console.log("=".repeat(60));

const shapes2: Shape2[] = [
    { kind: "circle", radius: 5 },
    { kind: "rectangle", width: 4, height: 6 }
];

shapes2.forEach(shape => {
    if (isCircle(shape)) {
        console.log(`Circle area: ${(Math.PI * shape.radius ** 2).toFixed(2)}`);
    } else if (isRectangle2(shape)) {  // Usamos isRectangle2 aquí
        console.log(`Rectangle area: ${shape.width * shape.height}`);
    }
});

// Demostramos ambas funciones type guard
console.log("\nShape type guards:");
console.log(`isCircle(circle): ${isCircle(shapes2[0])}`);
console.log(`isRectangle2(rectangle): ${isRectangle2(shapes2[1])}`);

// ==============================================
// 6. NULL AND UNDEFINED GUARDS
// ==============================================

function processInput(input: string | null | undefined): string {
    // Null and undefined guards
    if (input === null) {
        return "Input is null";
    }
    
    if (input === undefined) {
        return "Input is undefined";
    }
    
    // TypeScript knows input is string here
    return `Input length: ${input.length}, value: ${input}`;
}

console.log("\n" + "=".repeat(60));
console.log("NULL AND UNDEFINED GUARDS");
console.log("=".repeat(60));

console.log(processInput("hello"));
console.log(processInput(null));
console.log(processInput(undefined));

// ==============================================
// 7. ARRAY TYPE GUARDS
// ==============================================

function processCollection(items: number[] | string[] | boolean[]): string {
    if (items.length === 0) {
        return "Empty collection";
    }
    
    // Check first element to determine type
    if (typeof items[0] === "number") {
        const numbers = items as number[];
        return `Numbers: ${numbers.join(", ")} - sum: ${numbers.reduce((a, b) => a + b, 0)}`;
    } else if (typeof items[0] === "string") {
        const strings = items as string[];
        return `Strings: ${strings.join(", ")} - concatenated: ${strings.join("")}`;
    } else {
        const bools = items as boolean[];
        const trueCount = bools.filter(b => b).length;
        return `Booleans: ${bools.join(", ")} - true: ${trueCount}, false: ${bools.length - trueCount}`;
    }
}

console.log("\n" + "=".repeat(60));
console.log("ARRAY TYPE GUARDS");
console.log("=".repeat(60));

console.log(processCollection([1, 2, 3, 4]));
console.log(processCollection(["a", "b", "c"]));
console.log(processCollection([true, false, true]));

// ==============================================
// 8. COMPLEX TYPE GUARDS
// ==============================================

interface AdminUser {
    type: "admin";
    name: string;
    permissions: string[];
    role: "admin";
}

interface RegularUser {
    type: "user";
    name: string;
    department: string;
    role: "user";
}

interface GuestUser {
    type: "guest";
    name: string;
    expiresAt: Date;
    role: "guest";
}

type User2 = AdminUser | RegularUser | GuestUser;

function isAdminUser(user: User2): user is AdminUser {
    return user.role === "admin";
}

function canDelete(user: User2): boolean {
    if (isAdminUser(user)) {
        return user.permissions.includes("delete");
    }
    return false;
}

function getUserDescription(user: User2): string {
    if (isAdminUser(user)) {
        return `Admin ${user.name} with permissions: ${user.permissions.join(", ")}`;
    } else if (user.role === "user") {
        return `User ${user.name} in ${user.department} department`;
    } else if (user.role === "guest") {
        return `Guest ${user.name} expires on ${user.expiresAt.toLocaleDateString()}`;
    }
    return "Unknown user type";
}

console.log("\n" + "=".repeat(60));
console.log("COMPLEX TYPE GUARDS");
console.log("=".repeat(60));

const adminUser: AdminUser = {
    type: "admin",
    name: "Alice",
    permissions: ["read", "write", "delete"],
    role: "admin"
};

const regularUser: RegularUser = {
    type: "user",
    name: "Bob",
    department: "Engineering",
    role: "user"
};

const guestUser: GuestUser = {
    type: "guest",
    name: "Charlie",
    expiresAt: new Date(Date.now() + 86400000),
    role: "guest"
};

console.log(getUserDescription(adminUser));
console.log(getUserDescription(regularUser));
console.log(getUserDescription(guestUser));

console.log(`\nCan admin delete? ${canDelete(adminUser)}`);
console.log(`Can regular user delete? ${canDelete(regularUser)}`);

// ==============================================
// 9. TYPE PREDICATE FUNCTIONS
// ==============================================

interface ErrorResponse {
    success: false;
    error: {
        code: number;
        message: string;
    };
}

interface SuccessResponse<T> {
    success: true;
    data: T;
}

type ApiResponse3<T> = SuccessResponse<T> | ErrorResponse;

function isSuccess<T>(response: ApiResponse3<T>): response is SuccessResponse<T> {
    return response.success === true;
}

function isError2<T>(response: ApiResponse3<T>): response is ErrorResponse {  // Renamed from isError to isError2
    return response.success === false;
}

console.log("\n" + "=".repeat(60));
console.log("TYPE PREDICATE FUNCTIONS");
console.log("=".repeat(60));

const successResp: ApiResponse3<string[]> = {
    success: true,
    data: ["item1", "item2"]
};

const errorResp: ApiResponse3<null> = {
    success: false,
    error: {
        code: 404,
        message: "Not found"
    }
};

function handleResponse<T>(response: ApiResponse3<T>): string {
    if (isSuccess(response)) {
        return `✅ Success: ${JSON.stringify(response.data)}`;
    } else if (isError2(response)) {  // Usamos isError2 aquí
        return `❌ Error ${response.error.code}: ${response.error.message}`;
    }
    return "Unknown response";
}

console.log(handleResponse(successResp));
console.log(handleResponse(errorResp));

// Demostramos ambas funciones type predicate
console.log("\nType predicate demonstration:");
console.log(`isSuccess(successResp): ${isSuccess(successResp)}`);
console.log(`isError2(errorResp): ${isError2(errorResp)}`);

// ==============================================
// 10. MULTIPLE TYPE GUARDS
// ==============================================

type ComplexType = 
    | { type: "A"; value: string; }
    | { type: "B"; value: number; }
    | { type: "C"; value: boolean; }
    | { type: "D"; value: Date; }
    | null
    | undefined;

function processComplex(input: ComplexType): string {
    // Multiple guards in sequence
    if (input === null) {
        return "Input is null";
    }
    
    if (input === undefined) {
        return "Input is undefined";
    }
    
    // Now TypeScript knows input is one of the object types
    switch (input.type) {
        case "A":
            return `Type A: ${input.value.toUpperCase()}`;
        case "B":
            return `Type B: ${input.value * 2}`;
        case "C":
            return `Type C: ${input.value ? "true" : "false"}`;
        case "D":
            return `Type D: ${input.value.toISOString()}`;
        default:
            return "Unknown type";
    }
}

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE TYPE GUARDS");
console.log("=".repeat(60));

console.log(processComplex({ type: "A", value: "hello" }));
console.log(processComplex({ type: "B", value: 42 }));
console.log(processComplex({ type: "C", value: true }));
console.log(processComplex({ type: "D", value: new Date() }));
console.log(processComplex(null));
console.log(processComplex(undefined));

export {};