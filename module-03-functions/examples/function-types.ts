/**
 * Module 03: Functions
 * Example 1: Function Types
 */

// ==============================================
// 1. FUNCTION TYPE ALIASES
// ==============================================

console.log("=".repeat(60));
console.log("FUNCTION TYPE ALIASES");
console.log("=".repeat(60));

// Basic function type
type MathOperation = (a: number, b: number) => number;

// Using the type
const add: MathOperation = (x, y) => x + y;
const subtract: MathOperation = (x, y) => x - y;
const multiply: MathOperation = (x, y) => x * y;
const divide: MathOperation = (x, y) => {
    if (y === 0) throw new Error("Division by zero");
    return x / y;
};

console.log(`add(10, 5): ${add(10, 5)}`);
console.log(`subtract(10, 5): ${subtract(10, 5)}`);
console.log(`multiply(10, 5): ${multiply(10, 5)}`);
console.log(`divide(10, 5): ${divide(10, 5)}`);

// ==============================================
// 2. FUNCTION TYPE WITH MULTIPLE PARAMETERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FUNCTION TYPE WITH MULTIPLE PARAMETERS");
console.log("=".repeat(60));

type StringFormatter = (str: string, uppercase: boolean, trim: boolean) => string;

const formatString: StringFormatter = (str, uppercase, trim) => {
    let result = trim ? str.trim() : str;
    return uppercase ? result.toUpperCase() : result.toLowerCase();
};

console.log(`formatString("  Hello  ", true, true): "${formatString("  Hello  ", true, true)}"`);
console.log(`formatString("  WORLD  ", false, true): "${formatString("  WORLD  ", false, true)}"`);

// ==============================================
// 3. FUNCTION TYPE WITH OPTIONAL PARAMETERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FUNCTION TYPE WITH OPTIONAL PARAMETERS");
console.log("=".repeat(60));

type GreetingFunction = (name: string, greeting?: string) => string;

const greetPerson: GreetingFunction = (name, greeting = "Hello") => {
    return `${greeting}, ${name}!`;
};

console.log(greetPerson("Alice"));
console.log(greetPerson("Bob", "Hi"));
console.log(greetPerson("Charlie", "Good morning"));

// ==============================================
// 4. FUNCTION TYPE WITH REST PARAMETERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FUNCTION TYPE WITH REST PARAMETERS");
console.log("=".repeat(60));

type Aggregator = (...numbers: number[]) => number;

const sumNumbers: Aggregator = (...nums) => nums.reduce((acc, n) => acc + n, 0);
const multiplyNumbers: Aggregator = (...nums) => nums.reduce((acc, n) => acc * n, 1);
const averageNumbers: Aggregator = (...nums) => {
    if (nums.length === 0) return 0;
    return nums.reduce((acc, n) => acc + n, 0) / nums.length;
};

console.log(`sumNumbers(1,2,3,4,5): ${sumNumbers(1, 2, 3, 4, 5)}`);
console.log(`multiplyNumbers(1,2,3,4): ${multiplyNumbers(1, 2, 3, 4)}`);
console.log(`averageNumbers(10,20,30,40): ${averageNumbers(10, 20, 30, 40)}`);

// ==============================================
// 5. FUNCTION TYPE IN INTERFACES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FUNCTION TYPE IN INTERFACES");
console.log("=".repeat(60));

interface Calculator {
    add: (a: number, b: number) => number;
    subtract: (a: number, b: number) => number;
    multiply: (a: number, b: number) => number;
    divide: (a: number, b: number) => number;
    description?: string;
}

const simpleCalc: Calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => a / b,
    description: "Simple calculator"
};

console.log("Calculator interface:");
console.log(`  add(15, 5): ${simpleCalc.add(15, 5)}`);
console.log(`  subtract(15, 5): ${simpleCalc.subtract(15, 5)}`);
console.log(`  description: ${simpleCalc.description}`);

// ==============================================
// 6. CALL SIGNATURE SYNTAX
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CALL SIGNATURE SYNTAX");
console.log("=".repeat(60));

// Call signature in interface
interface Comparator {
    (a: number, b: number): number;
    name?: string;
}

const ascending: Comparator = (a, b) => a - b;
ascending.name = "ascending";

const descending: Comparator = (a, b) => b - a;
descending.name = "descending";

console.log(`ascending(5, 3): ${ascending(5, 3)} (${ascending.name})`);
console.log(`descending(5, 3): ${descending(5, 3)} (${descending.name})`);

// ==============================================
// 7. FUNCTION TYPE WITH GENERICS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FUNCTION TYPE WITH GENERICS");
console.log("=".repeat(60));

type Transformer<T, U> = (input: T) => U;
type Predicate<T> = (value: T) => boolean;

const numberToString: Transformer<number, string> = (n) => `Number: ${n}`;
const stringToNumber: Transformer<string, number> = (s) => s.length;
const isEven: Predicate<number> = (n) => n % 2 === 0;
const isLongWord: Predicate<string> = (s) => s.length > 5;

console.log(`numberToString(42): ${numberToString(42)}`);
console.log(`stringToNumber("hello"): ${stringToNumber("hello")}`);
console.log(`isEven(7): ${isEven(7)}`);
console.log(`isLongWord("TypeScript"): ${isLongWord("TypeScript")}`);

// ==============================================
// 8. MULTIPLE FUNCTION TYPE ALIASES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE FUNCTION TYPE ALIASES");
console.log("=".repeat(60));

type UnaryOperation = (x: number) => number;
type BinaryOperation = (x: number, y: number) => number;
type TernaryOperation = (x: number, y: number, z: number) => number;

const square: UnaryOperation = (x) => x * x;
const cube: UnaryOperation = (x) => x * x * x;
const power: BinaryOperation = (x, y) => Math.pow(x, y);
const sumThree: TernaryOperation = (x, y, z) => x + y + z;

console.log(`square(5): ${square(5)}`);
console.log(`cube(3): ${cube(3)}`);
console.log(`power(2, 8): ${power(2, 8)}`);
console.log(`sumThree(1, 2, 3): ${sumThree(1, 2, 3)}`);

// ==============================================
// 9. FUNCTION TYPE AS PARAMETER
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FUNCTION TYPE AS PARAMETER");
console.log("=".repeat(60));

function processNumbers(
    numbers: number[],
    operation: BinaryOperation
): number[] {
    const result: number[] = [];
    for (let i = 0; i < numbers.length - 1; i++) {
        result.push(operation(numbers[i], numbers[i + 1]));
    }
    return result;
}

const nums = [1, 2, 3, 4, 5];
console.log(`processNumbers([1,2,3,4,5], add): [${processNumbers(nums, add)}]`);
console.log(`processNumbers([1,2,3,4,5], multiply): [${processNumbers(nums, multiply)}]`);

// ==============================================
// 10. FUNCTION TYPE RETURNING FUNCTION
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FUNCTION TYPE RETURNING FUNCTION");
console.log("=".repeat(60));

type OperationFactory = (operation: string) => BinaryOperation;

const createOperation: OperationFactory = (op) => {
    switch (op) {
        case "add": return (a, b) => a + b;
        case "subtract": return (a, b) => a - b;
        case "multiply": return (a, b) => a * b;
        case "divide": return (a, b) => a / b;
        default: throw new Error(`Unknown operation: ${op}`);
    }
};

const adder = createOperation("add");
const multiplier = createOperation("multiply");

console.log(`adder(15, 5): ${adder(15, 5)}`);
console.log(`multiplier(15, 5): ${multiplier(15, 5)}`);

// ==============================================
// 11. PRACTICAL: EVENT HANDLERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL: EVENT HANDLERS");
console.log("=".repeat(60));

type EventHandler = (event: string, data?: any) => void;

class EventEmitter {
    private handlers: EventHandler[] = [];

    addHandler(handler: EventHandler): void {
        this.handlers.push(handler);
    }

    emit(event: string, data?: any): void {
        this.handlers.forEach(h => h(event, data));
    }
}

const logger: EventHandler = (event, data) => {
    console.log(`  [LOG] Event: ${event}, Data:`, data);
};

const notifier: EventHandler = (event, data) => {
    if (event === "user:created") {
        console.log(`  [NOTIFY] Welcome, ${data.name}!`);
    }
};

const emitter = new EventEmitter();
emitter.addHandler(logger);
emitter.addHandler(notifier);

emitter.emit("user:created", { id: 1, name: "Alice" });
emitter.emit("data:updated", { count: 42 });

// ==============================================
// 12. TYPE PREDICATE FUNCTIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("TYPE PREDICATE FUNCTIONS");
console.log("=".repeat(60));

type TypeGuard<T> = (value: any) => value is T;

const isString: TypeGuard<string> = (value): value is string => {
    return typeof value === "string";
};

const isNumber: TypeGuard<number> = (value): value is number => {
    return typeof value === "number" && !isNaN(value);
};

const isArray: TypeGuard<any[]> = (value): value is any[] => {
    return Array.isArray(value);
};

function processValue(value: any): string {
    if (isString(value)) {
        return `String: "${value}" (length: ${value.length})`;
    } else if (isNumber(value)) {
        return `Number: ${value} (squared: ${value * value})`;
    } else if (isArray(value)) {
        return `Array: [${value}] (length: ${value.length})`;
    }
    return `Unknown type: ${typeof value}`;
}

console.log(processValue("hello"));
console.log(processValue(42));
console.log(processValue([1, 2, 3]));
console.log(processValue(true));

export {};