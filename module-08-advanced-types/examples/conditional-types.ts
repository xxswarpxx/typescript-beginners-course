/**
 * Module 07: Advanced Types
 * Example 1: Conditional Types
 */

// ==============================================
// 1. BASIC CONDITIONAL TYPES
// ==============================================

console.log("=".repeat(60));
console.log("BASIC CONDITIONAL TYPES");
console.log("=".repeat(60));

// Simple conditional type
type IsString<T> = T extends string ? true : false;
type IsNumber<T> = T extends number ? true : false;
type IsBoolean<T> = T extends boolean ? true : false;

type Test1 = IsString<string>;  // true
type Test2 = IsString<number>;  // false
type Test3 = IsNumber<number>;  // true
type Test4 = IsBoolean<boolean>; // true

console.log("IsString<string> = true");
console.log("IsString<number> = false");
console.log("IsNumber<number> = true");
console.log("IsBoolean<boolean> = true");

// ==============================================
// 2. NESTED CONDITIONAL TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("NESTED CONDITIONAL TYPES");
console.log("=".repeat(60));

type TypeName<T> = 
    T extends string ? "string" :
    T extends number ? "number" :
    T extends boolean ? "boolean" :
    T extends undefined ? "undefined" :
    T extends Function ? "function" :
    T extends any[] ? "array" :
    T extends Date ? "date" :
    "object";

type T0 = TypeName<string>;        // "string"
type T1 = TypeName<number>;        // "number"
type T2 = TypeName<boolean>;       // "boolean"
type T3 = TypeName<undefined>;     // "undefined"
type T4 = TypeName<() => void>;    // "function"
type T5 = TypeName<string[]>;      // "array"
type T6 = TypeName<Date>;          // "date"
type T7 = TypeName<{}>;            // "object"

console.log("TypeName<string> = string");
console.log("TypeName<number> = number");
console.log("TypeName<() => void> = function");
console.log("TypeName<string[]> = array");
console.log("TypeName<Date> = date");

// ==============================================
// 3. DISTRIBUTIVE CONDITIONAL TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("DISTRIBUTIVE CONDITIONAL TYPES");
console.log("=".repeat(60));

// Distributive conditional types automatically distribute over unions
type ToArray<T> = T extends any ? T[] : never;
type ToArray2<T> = T[]; // Without distribution

type Distributed = ToArray<string | number>; // string[] | number[]
type NonDistributed = ToArray2<string | number>; // (string | number)[]

console.log("ToArray<string | number> = string[] | number[]");
console.log("ToArray2<string | number> = (string | number)[]");

// Exclude implementation
type MyExclude<T, U> = T extends U ? never : T;
type Excluded = MyExclude<"a" | "b" | "c", "a" | "b">; // "c"

// Extract implementation
type MyExtract<T, U> = T extends U ? T : never;
type Extracted = MyExtract<"a" | "b" | "c", "a" | "c">; // "a" | "c"

console.log("MyExclude<'a'|'b'|'c', 'a'|'b'> = 'c'");
console.log("MyExtract<'a'|'b'|'c', 'a'|'c'> = 'a' | 'c'");

// ==============================================
// 4. CONDITIONAL TYPES WITH INFER
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONDITIONAL TYPES WITH INFER");
console.log("=".repeat(60));

// Extract return type
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function add(a: number, b: number): number {
    return a + b;
}

function greet(name: string): string {
    return `Hello, ${name}`;
}

type AddReturn = ReturnType<typeof add>;    // number
type GreetReturn = ReturnType<typeof greet>; // string

console.log("ReturnType<typeof add> = number");
console.log("ReturnType<typeof greet> = string");

// Extract parameter types
type Parameters<T> = T extends (...args: infer P) => any ? P : never;

type AddParams = Parameters<typeof add>;     // [number, number]
type GreetParams = Parameters<typeof greet>; // [string]

console.log("Parameters<typeof add> = [number, number]");
console.log("Parameters<typeof greet> = [string]");

// Extract array element type
type ElementType<T> = T extends (infer U)[] ? U : T;

type E1 = ElementType<string[]>;  // string
type E2 = ElementType<number[]>;  // number
type E3 = ElementType<boolean>;   // boolean

console.log("ElementType<string[]> = string");
console.log("ElementType<number[]> = number");
console.log("ElementType<boolean> = boolean");

// Extract promise type
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type P1 = UnwrapPromise<Promise<string>>;  // string
type P2 = UnwrapPromise<Promise<number>>;  // number
type P3 = UnwrapPromise<boolean>;          // boolean

console.log("UnwrapPromise<Promise<string>> = string");
console.log("UnwrapPromise<boolean> = boolean");

// ==============================================
// 5. CONDITIONAL TYPES WITH MULTIPLE INFER
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONDITIONAL TYPES WITH MULTIPLE INFER");
console.log("=".repeat(60));

type FirstAndRest<T> = T extends [infer First, ...infer Rest] 
    ? { first: First; rest: Rest }
    : never;

type TestTuple = FirstAndRest<[1, 2, 3, 4]>;
// { first: 1; rest: [2, 3, 4] }

type FirstAndSecond<T> = T extends [infer F, infer S, ...infer Rest]
    ? { first: F; second: S; rest: Rest }
    : never;

type TestTuple2 = FirstAndSecond<[1, 2, 3, 4]>;
// { first: 1; second: 2; rest: [3, 4] }

console.log("FirstAndRest<[1,2,3,4]> = { first: 1, rest: [2,3,4] }");
console.log("FirstAndSecond<[1,2,3,4]> = { first: 1, second: 2, rest: [3,4] }");

// ==============================================
// 6. CONDITIONAL TYPES WITH DEEP INFER
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONDITIONAL TYPES WITH DEEP INFER");
console.log("=".repeat(60));

type DeepPromise<T> = T extends Promise<infer U> ? DeepPromise<U> : T;

type DP1 = DeepPromise<Promise<Promise<Promise<string>>>>; // string
type DP2 = DeepPromise<Promise<number>>; // number

console.log("DeepPromise<Promise<Promise<Promise<string>>>> = string");

type NestedType<T> = T extends { data: infer D } 
    ? D extends { items: infer I } 
        ? I extends (infer U)[] 
            ? U 
            : never
        : never
    : never;

interface Data {
    data: {
        items: number[];
    };
}

type ItemType = NestedType<Data>; // number

console.log("NestedType<Data> = number");

// ==============================================
// 7. CONDITIONAL TYPES WITH TYPE CONSTRAINTS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONDITIONAL TYPES WITH CONSTRAINTS");
console.log("=".repeat(60));

type FilterString<T> = T extends string ? T : never;

type StringsOnly = FilterString<"a" | "b" | 1 | 2 | true>; // "a" | "b"

console.log("FilterString<'a'|'b'|1|2|true> = 'a' | 'b'");

type FunctionPropertyNames<T> = {
    [K in keyof T]: T[K] extends Function ? K : never;
}[keyof T];

type NonFunctionPropertyNames<T> = {
    [K in keyof T]: T[K] extends Function ? never : K;
}[keyof T];

class Example {
    name: string = "";
    age: number = 0;
    greet() {}
    calculate() {}
}

type FuncProps = FunctionPropertyNames<Example>; // "greet" | "calculate"
type NonFuncProps = NonFunctionPropertyNames<Example>; // "name" | "age"

console.log("FunctionPropertyNames<Example> = greet | calculate");
console.log("NonFunctionPropertyNames<Example> = name | age");

// ==============================================
// 8. PRACTICAL EXAMPLES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL EXAMPLES");
console.log("=".repeat(60));

// JSON Path type
type JsonPath<T, P extends string> = P extends `${infer Key}.${infer Rest}`
    ? Key extends keyof T
        ? JsonPath<T[Key], Rest>
        : never
    : P extends keyof T
        ? T[P]
        : never;

interface User {
    id: number;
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

type CityType = JsonPath<User, "address.city">; // string
type LatType = JsonPath<User, "address.coordinates.lat">; // number

console.log("JsonPath<User, 'address.city'> = string");
console.log("JsonPath<User, 'address.coordinates.lat'> = number");

// Conditional API response type
type ApiResponse<T> = T extends { error: infer E }
    ? { success: false; error: E }
    : { success: true; data: T };

function processApiResponse<T>(response: T): ApiResponse<T> {
    if ((response as any).error) {
        return { success: false, error: (response as any).error } as any;
    }
    return { success: true, data: response } as any;
}

const success = processApiResponse({ id: 1, name: "Alice" });
const failure = processApiResponse({ error: "Not found" });

console.log("Success response type: { success: true; data: T }");
console.log("Error response type: { success: false; error: E }");

// Flatten type - unwraps nested arrays/promises
type Flatten<T> = T extends any[] 
    ? T[number] 
    : T extends Promise<infer U> 
        ? Flatten<U> 
        : T;

type F1 = Flatten<string[]>; // string
type F2 = Flatten<Promise<Promise<number[]>>>; // number

console.log("Flatten<string[]> = string");
console.log("Flatten<Promise<Promise<number[]>>> = number");

export {};