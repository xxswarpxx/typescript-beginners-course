/**
 * Module 01: TypeScript Basics
 * Example 2: Comprehensive Type Examples
 */

// ==============================================
// 1. PRIMITIVE TYPES
// ==============================================

console.log("=".repeat(60));
console.log("PRIMITIVE TYPES");
console.log("=".repeat(60));

// Number - all numbers in TypeScript are floating point
let integer: number = 42;
let decimal: number = 3.14;
let negative: number = -10;
let hex: number = 0xFF;      // 255
let octal: number = 0o744;    // 484
let binary: number = 0b1010;  // 10

console.log("NUMBER TYPES:");
console.log(`  integer: ${integer}`);
console.log(`  decimal: ${decimal}`);
console.log(`  negative: ${negative}`);
console.log(`  hex (0xFF): ${hex}`);
console.log(`  octal (0o744): ${octal}`);
console.log(`  binary (0b1010): ${binary}`);
console.log(`  MAX_SAFE_INTEGER: ${Number.MAX_SAFE_INTEGER}`);
console.log(`  MIN_SAFE_INTEGER: ${Number.MIN_SAFE_INTEGER}`);

// String - text data
let singleQuotes: string = 'Hello';
let doubleQuotes: string = "World";
let templateString: string = `Hello ${singleQuotes} ${doubleQuotes}!`;
let multiLine: string = `
This is a
multi-line
string
`;

console.log("\nSTRING TYPES:");
console.log(`  singleQuotes: ${singleQuotes}`);
console.log(`  doubleQuotes: ${doubleQuotes}`);
console.log(`  templateString: ${templateString}`);
console.log(`  multiLine: ${multiLine}`);

// String methods
let text: string = "TypeScript is awesome!";
console.log(`\n  length: ${text.length}`);
console.log(`  toUpperCase: ${text.toUpperCase()}`);
console.log(`  toLowerCase: ${text.toLowerCase()}`);
console.log(`  substring(0,10): ${text.substring(0, 10)}`);
console.log(`  includes('awesome'): ${text.includes('awesome')}`);
console.log(`  split(' '): ${text.split(' ')}`);

// Boolean - true/false
let isTrue: boolean = true;
let isFalse: boolean = false;
let isGreater: boolean = 10 > 5;
let isEqual: boolean = (5 === 5);

console.log("\nBOOLEAN TYPES:");
console.log(`  isTrue: ${isTrue}`);
console.log(`  isFalse: ${isFalse}`);
console.log(`  10 > 5: ${isGreater}`);
console.log(`  5 === 5: ${isEqual}`);

// ==============================================
// 2. ARRAY TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("ARRAY TYPES");
console.log("=".repeat(60));

// Two syntaxes for arrays
let numbers1: number[] = [1, 2, 3, 4, 5];
let numbers2: Array<number> = [6, 7, 8, 9, 10];

let strings1: string[] = ["apple", "banana", "orange"];
let strings2: Array<string> = ["red", "green", "blue"];

let mixed1: (number | string)[] = [1, "two", 3, "four"];
let mixed2: Array<number | boolean> = [1, true, 2, false];

console.log("numbers1:", numbers1);
console.log("numbers2:", numbers2);
console.log("strings1:", strings1);
console.log("strings2:", strings2);
console.log("mixed1:", mixed1);
console.log("mixed2:", mixed2);

// Array methods
console.log("\nARRAY METHODS:");
console.log(`  length: ${numbers1.length}`);
console.log(`  push(6): ${numbers1.push(6)} -> [${numbers1}]`);
console.log(`  pop(): ${numbers1.pop()} -> [${numbers1}]`);
console.log(`  indexOf(3): ${numbers1.indexOf(3)}`);
console.log(`  includes(5): ${numbers1.includes(5)}`);
console.log(`  slice(1,3): [${numbers1.slice(1, 3)}]`);
console.log(`  filter(n => n % 2 === 0): [${numbers1.filter(n => n % 2 === 0)}]`);
console.log(`  map(n => n * 2): [${numbers1.map(n => n * 2)}]`);
console.log(`  reduce((a,b) => a+b, 0): ${numbers1.reduce((a, b) => a + b, 0)}`);

// Multidimensional arrays
let matrix: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log("\nMULTIDIMENSIONAL ARRAY:");
console.log("matrix:");
matrix.forEach(row => console.log(`  [${row}]`));
console.log(`  matrix[1][2]: ${matrix[1][2]}`);

// Readonly arrays
let readonlyArray: readonly number[] = [1, 2, 3];
console.log(`\nreadonlyArray: [${readonlyArray}]`);
// readonlyArray.push(4); // Error: Property 'push' does not exist on type 'readonly number[]'

// ==============================================
// 3. TUPLE TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("TUPLE TYPES");
console.log("=".repeat(60));

// Tuple with fixed types and order
let person: [string, number, boolean] = ["Alice", 25, true];
let rgb: [number, number, number] = [255, 128, 0];
let httpResponse: [number, string] = [200, "OK"];

console.log("person tuple:", person);
console.log("  name:", person[0]);
console.log("  age:", person[1]);
console.log("  isActive:", person[2]);

console.log("rgb tuple:", rgb);
console.log("httpResponse tuple:", httpResponse);

// Tuple with optional elements
let optionalTuple: [string, number?] = ["Hello"];
console.log("optionalTuple (without optional):", optionalTuple);
optionalTuple = ["Hello", 42];
console.log("optionalTuple (with optional):", optionalTuple);

// Tuple with rest elements
let restTuple: [number, ...string[]] = [1, "a", "b", "c"];
console.log("restTuple:", restTuple);

// ==============================================
// 4. ENUM TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("ENUM TYPES");
console.log("=".repeat(60));

// Numeric enum (default)
enum Direction {
    Up,      // 0
    Down,    // 1
    Left,    // 2
    Right    // 3
}

console.log("Numeric enum (Direction):");
console.log(`  Up: ${Direction.Up}`);
console.log(`  Down: ${Direction.Down}`);
console.log(`  Left: ${Direction.Left}`);
console.log(`  Right: ${Direction.Right}`);
console.log(`  Reverse lookup: ${Direction[0]} = 0`);

// Enum with custom values
enum StatusCode {
    Success = 200,
    NotFound = 404,
    ServerError = 500,
    BadRequest = 400
}

console.log("\nCustom numeric enum (StatusCode):");
console.log(`  Success: ${StatusCode.Success}`);
console.log(`  NotFound: ${StatusCode.NotFound}`);
console.log(`  ServerError: ${StatusCode.ServerError}`);

// String enum
enum Colors {
    Red = "RED",
    Green = "GREEN",
    Blue = "BLUE",
    Yellow = "YELLOW"
}

console.log("\nString enum (Colors):");
console.log(`  Red: ${Colors.Red}`);
console.log(`  Green: ${Colors.Green}`);
console.log(`  Blue: ${Colors.Blue}`);

// Heterogeneous enum (mixed types - not recommended)
enum Mixed {
    Yes = "YES",
    No = 0
}

console.log("\nMixed enum (not recommended):");
console.log(`  Yes: ${Mixed.Yes}`);
console.log(`  No: ${Mixed.No}`);

// Using enums in functions
function move(direction: Direction): string {
    switch (direction) {
        case Direction.Up: return "Moving up";
        case Direction.Down: return "Moving down";
        case Direction.Left: return "Moving left";
        case Direction.Right: return "Moving right";
        default: return "Standing still";
    }
}

console.log("\nUsing enum in function:");
console.log(`  move(Direction.Up): ${move(Direction.Up)}`);
console.log(`  move(Direction.Left): ${move(Direction.Left)}`);

// ==============================================
// 5. ANY AND UNKNOWN TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("ANY AND UNKNOWN TYPES");
console.log("=".repeat(60));

// Any type - opt-out of type checking
let anyValue: any = 42;
console.log("anyValue (as number):", anyValue);

anyValue = "now a string";
console.log("anyValue (as string):", anyValue);

anyValue = true;
console.log("anyValue (as boolean):", anyValue);

// Comentado para evitar error en tiempo de ejecución
// anyValue.doSomething(); // No type error, but will crash at runtime!

// Unknown type - type-safe alternative to any
let unknownValue: unknown = 42;
console.log("\nunknownValue:", unknownValue);

unknownValue = "now a string";
console.log("unknownValue (as string):", unknownValue);

// Type checking required before using unknown
if (typeof unknownValue === "string") {
    console.log(`  string length: ${unknownValue.length}`); // OK
}

if (typeof unknownValue === "number") {
    console.log(`  number doubled: ${unknownValue * 2}`); // OK
}

// ==============================================
// 6. VOID, NULL, UNDEFINED
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("VOID, NULL, UNDEFINED");
console.log("=".repeat(60));

// Void - absence of type
function logMessage(message: string): void {
    console.log(`  ${message}`);
    // No return statement
}

logMessage("This function returns void");

let voidVariable: void = undefined;
console.log("voidVariable:", voidVariable);

// Null and Undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;

console.log("nullValue:", nullValue);
console.log("undefinedValue:", undefinedValue);

// With strictNullChecks on, these would cause errors:
// let num: number = null; // Error
// let str: string = undefined; // Error

// ==============================================
// 7. NEVER TYPE
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("NEVER TYPE");
console.log("=".repeat(60));

// Never represents values that never occur
function throwError(message: string): never {
    throw new Error(message);
}

// Un ejemplo más práctico del tipo never en acción
function processValue(value: string | number): string {
    if (typeof value === "string") {
        return value.toUpperCase();
    } else if (typeof value === "number") {
        return value.toFixed(2);
    } else {
        // Este código nunca se alcanza, pero TypeScript infiere 'never'
        const exhaustiveCheck: never = value;
        throw new Error(`Unexpected value: ${exhaustiveCheck}`);
    }
}

console.log("never type is used for functions that:");
console.log("  - Always throw an exception");
console.log("  - Have infinite loops");
console.log("  - Never return");

// Llamamos a throwError
try {
    console.log("\nCalling throwError (will throw an exception)...");
    throwError("This is a test error");
} catch (error) {
    console.log("  Caught error:", error instanceof Error ? error.message : error);
}

// Demostramos processValue (que usa never internamente)
console.log("\nDemonstrating never in exhaustive checking:");
console.log(`  processValue('hello'): ${processValue("hello")}`);
console.log(`  processValue(42): ${processValue(42)}`);

// ==============================================
// 8. TYPE ALIASES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("TYPE ALIASES");
console.log("=".repeat(60));

// Simple type alias
type Age = number;
type Name = string;

let userAge: Age = 30;
let userName: Name = "Alice";
console.log(`userAge (Age): ${userAge}`);
console.log(`userName (Name): ${userName}`);

// Union type alias
type ID = number | string;
let userId1: ID = 123;
let userId2: ID = "abc123";
console.log(`\nID type (number): ${userId1}`);
console.log(`ID type (string): ${userId2}`);

// Object type alias
type Person = {
    name: string;
    age: number;
    email?: string;  // Optional property
    readonly id: number;  // Readonly property
};

let alice: Person = {
    name: "Alice",
    age: 25,
    email: "alice@email.com",
    id: 1
};

console.log("\nPerson object:");
console.log("  ", alice);

// alice.id = 2; // Error: Cannot assign to 'id' because it is a read-only property

// Function type alias
type MathOperation = (x: number, y: number) => number;

const add: MathOperation = (a, b) => a + b;
const subtract: MathOperation = (a, b) => a - b;
const multiply: MathOperation = (a, b) => a * b;

console.log("\nFunction type alias:");
console.log(`  add(5,3): ${add(5, 3)}`);
console.log(`  subtract(5,3): ${subtract(5, 3)}`);
console.log(`  multiply(5,3): ${multiply(5, 3)}`);

export {};