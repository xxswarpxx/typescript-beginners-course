/**
 * Module 07: Advanced Types
 * Example 2: Mapped Types
 */

// ==============================================
// 1. BASIC MAPPED TYPES
// ==============================================

console.log("=".repeat(60));
console.log("BASIC MAPPED TYPES");
console.log("=".repeat(60));

// Make all properties readonly
type Readonly<T> = {
    readonly [P in keyof T]: T[P];
};

// Make all properties optional
type Partial<T> = {
    [P in keyof T]?: T[P];
};

// Make all properties nullable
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

console.log("ReadonlyUser - all properties readonly");
console.log("PartialUser - all properties optional");
console.log("NullableUser - all properties nullable");

// ==============================================
// 2. MAPPED TYPE MODIFIERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MAPPED TYPE MODIFIERS");
console.log("=".repeat(60));

// Remove readonly (make mutable)
type Mutable<T> = {
    -readonly [P in keyof T]: T[P];
};

// Make all properties required (remove optional)
type Required<T> = {
    [P in keyof T]-?: T[P];
};

interface ReadonlyUser2 {
    readonly id: number;
    readonly name: string;
}

interface OptionalUser {
    name?: string;
    age?: number;
    email?: string;
}

type MutableUser = Mutable<ReadonlyUser2>; // { id: number; name: string }
type RequiredUser = Required<OptionalUser>; // { name: string; age: number; email: string }

console.log("Mutable<T> removes readonly");
console.log("Required<T> removes optional");

// ==============================================
// 3. MAPPED TYPES WITH KEY REMAPPING
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MAPPED TYPES WITH KEY REMAPPING");
console.log("=".repeat(60));

// Add getters for each property
type Getters<T> = {
    [P in keyof T as `get${Capitalize<string & P>}`]: () => T[P];
};

// Add setters for each property
type Setters<T> = {
    [P in keyof T as `set${Capitalize<string & P>}`]: (value: T[P]) => void;
};

interface Person {
    name: string;
    age: number;
}

type PersonGetters = Getters<Person>;
type PersonSetters = Setters<Person>;

console.log("Getters<Person> = { getName(): string; getAge(): number }");
console.log("Setters<Person> = { setName(value: string): void; setAge(value: number): void }");

// Prefix all keys
type Prefixed<T, P extends string> = {
    [K in keyof T as `${P}${Capitalize<string & K>}`]: T[K];
};

type PrefixedPerson = Prefixed<Person, "user">;
// { userName: string; userAge: number }

console.log("Prefixed<Person, 'user'> = { userName: string; userAge: number }");

// ==============================================
// 4. FILTERED MAPPED TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("FILTERED MAPPED TYPES");
console.log("=".repeat(60));

// Keep only string properties
type StringProps<T> = {
    [P in keyof T as T[P] extends string ? P : never]: T[P];
};

// Keep only number properties
type NumberProps<T> = {
    [P in keyof T as T[P] extends number ? P : never]: T[P];
};

// Keep only function properties
type FunctionProps<T> = {
    [P in keyof T as T[P] extends Function ? P : never]: T[P];
};

interface Example {
    name: string;
    age: number;
    email: string;
    score: number;
    greet(): void;
    calculate(): number;
}

type StringsOnly = StringProps<Example>; // { name: string; email: string }
type NumbersOnly = NumberProps<Example>; // { age: number; score: number }
type FunctionsOnly = FunctionProps<Example>; // { greet: () => void; calculate: () => number }

console.log("StringProps<Example> = { name: string; email: string }");
console.log("NumberProps<Example> = { age: number; score: number }");
console.log("FunctionProps<Example> = { greet: () => void; calculate: () => number }");

// ==============================================
// 5. TRANSFORMATIVE MAPPED TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("TRANSFORMATIVE MAPPED TYPES");
console.log("=".repeat(60));

// Convert all properties to string
type Stringify<T> = {
    [P in keyof T]: string;
};

// Convert all properties to boolean
type Booleanify<T> = {
    [P in keyof T]: boolean;
};

// Convert all properties to arrays
type Arrayify<T> = {
    [P in keyof T]: T[P][];
};

interface Point {
    x: number;
    y: number;
}

type StringPoint = Stringify<Point>; // { x: string; y: string }
type BooleanPoint = Booleanify<Point>; // { x: boolean; y: boolean }
type ArrayPoint = Arrayify<Point>; // { x: number[]; y: number[] }

console.log("Stringify<Point> = { x: string; y: string }");
console.log("Arrayify<Point> = { x: number[]; y: number[] }");

// ==============================================
// 6. DEEP MAPPED TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("DEEP MAPPED TYPES");
console.log("=".repeat(60));

// Deep Readonly
type DeepReadonly<T> = {
    readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

// Deep Partial
type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Deep Required
type DeepRequired<T> = {
    [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : T[P];
};

// Deep Nullable
type DeepNullable<T> = {
    [P in keyof T]: T[P] extends object ? DeepNullable<T[P]> | null : T[P] | null;
};

interface Address {
    street: string;
    city: string;
    coordinates: {
        lat: number;
        lng: number;
    };
}

interface User2 {
    name: string;
    address: Address;
    hobbies: string[];
}

type DeepReadonlyUser = DeepReadonly<User2>;
type DeepPartialUser = DeepPartial<User2>;
type DeepRequiredUser = DeepRequired<Partial<User2>>;
type DeepNullableUser = DeepNullable<User2>;

console.log("DeepReadonly makes all nested properties readonly");
console.log("DeepPartial makes all nested properties optional");
console.log("DeepRequired makes all nested properties required");
console.log("DeepNullable makes all nested properties nullable");

// ==============================================
// 7. HOMOMORPHIC MAPPED TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("HOMOMORPHIC MAPPED TYPES");
console.log("=".repeat(60));

// These preserve the structure of the original type
type Homomorphic<T> = {
    [P in keyof T]: T[P];
};

// These are non-homomorphic
type NonHomomorphic<T> = {
    [P in string]: any;
};

// Homomorphic mapped types preserve readonly and optional modifiers
interface Example2 {
    readonly id: number;
    name?: string;
    age: number;
}

type HomomorphicExample = Homomorphic<Example2>;
// { readonly id: number; name?: string; age: number }

console.log("Homomorphic mapped types preserve readonly and optional modifiers");

// ==============================================
// 8. PRACTICAL EXAMPLES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL EXAMPLES");
console.log("=".repeat(60));

// API Response wrapper
type ApiResponse<T> = {
    data: T;
    status: number;
    message: string;
    timestamp: Date;
};

type ApiResponses<T> = {
    [P in keyof T]: ApiResponse<T[P]>;
};

interface Services {
    users: User[];
    products: Product[];
    orders: Order[];
}

interface Product {
    id: number;
    name: string;
    price: number;
}

interface Order {
    id: number;
    total: number;
}

type ApiServices = ApiResponses<Services>;
// {
//   users: ApiResponse<User[]>;
//   products: ApiResponse<Product[]>;
//   orders: ApiResponse<Order[]>;
// }

console.log("ApiResponses wraps each property with ApiResponse");

// Form state type
type FormState<T> = {
    [P in keyof T]: {
        value: T[P];
        touched: boolean;
        dirty: boolean;
        errors: string[];
    };
};

interface LoginForm {
    username: string;
    password: string;
    remember: boolean;
}

type LoginFormState = FormState<LoginForm>;

console.log("FormState creates form field state for each property");

// CSS Properties
type CSSProperties = {
    margin?: string;
    padding?: string;
    color?: string;
    backgroundColor?: string;
    fontSize?: string;
    fontWeight?: string;
};

type Responsive<T> = {
    base: T;
    sm?: T;
    md?: T;
    lg?: T;
    xl?: T;
};

type ResponsiveCSS = Responsive<CSSProperties>;

console.log("Responsive wraps CSS properties with breakpoints");

// Event handlers
type EventHandlers<T> = {
    [P in keyof T as `on${Capitalize<string & P>}`]: (event: T[P]) => void;
};

interface EventMap {
    click: MouseEvent;
    keydown: KeyboardEvent;
    resize: UIEvent;
}

type Handlers = EventHandlers<EventMap>;
// {
//   onClick: (event: MouseEvent) => void;
//   onKeydown: (event: KeyboardEvent) => void;
//   onResize: (event: UIEvent) => void;
// }

console.log("EventHandlers creates event handler props for each event");

export {};