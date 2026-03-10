/**
 * Module 07: Advanced Types
 * Example 3: Template Literal Types
 */

// ==============================================
// 1. BASIC TEMPLATE LITERAL TYPES
// ==============================================

console.log("=".repeat(60));
console.log("BASIC TEMPLATE LITERAL TYPES");
console.log("=".repeat(60));

type World = "world";
type Greeting = `Hello ${World}`; // "Hello world"

type Horizontal = "left" | "center" | "right";
type Vertical = "top" | "center" | "bottom";

type Position = `${Vertical}-${Horizontal}`;
// "top-left" | "top-center" | "top-right" | "center-left" | "center-center" | "center-right" | "bottom-left" | "bottom-center" | "bottom-right"

console.log("Position type includes all combinations");
console.log("Example: 'top-left', 'center-right', 'bottom-center'");

// ==============================================
// 2. TEMPLATE LITERALS WITH UNIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("TEMPLATE LITERALS WITH UNIONS");
console.log("=".repeat(60));

type Size = "small" | "medium" | "large";
type Color = "red" | "green" | "blue";

type SizeColor = `${Size}-${Color}`;
// "small-red" | "small-green" | "small-blue" | "medium-red" | ...

console.log("SizeColor creates all combinations of Size and Color");

type Spacing = "margin" | "padding";
type Side = "top" | "right" | "bottom" | "left" | "x" | "y";

type CssSpacing = `${Spacing}${Side extends 'x' | 'y' ? '' : '-'}${Side}`;
// "margin" | "padding" | "margin-top" | "padding-top" | "margin-right" | ...

console.log("CssSpacing creates CSS spacing property names");

// ==============================================
// 3. STRING MANIPULATION UTILITY TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("STRING MANIPULATION UTILITY TYPES");
console.log("=".repeat(60));

type Greeting2 = "hello, world";
type ShoutyGreeting = Uppercase<Greeting2>; // "HELLO, WORLD"
type WhisperGreeting = Lowercase<Greeting2>; // "hello, world"
type CapitalizedGreeting = Capitalize<Greeting2>; // "Hello, world"
type UncapitalizedGreeting = Uncapitalize<Greeting2>; // "hello, world"

console.log("Uppercase<Greeting2> = HELLO, WORLD");
console.log("Capitalize<Greeting2> = Hello, world");

// ==============================================
// 4. TEMPLATE LITERALS WITH INFER
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("TEMPLATE LITERALS WITH INFER");
console.log("=".repeat(60));

type ExtractRouteParams<T extends string> = 
    T extends `${infer Start}:${infer Param}/${infer Rest}`
        ? { [K in Param | keyof ExtractRouteParams<Rest>]: string }
        : T extends `${infer Start}:${infer Param}`
            ? { [K in Param]: string }
            : {};

type UserRoute = "/users/:id/posts/:postId/comments/:commentId";
type Params = ExtractRouteParams<UserRoute>;
// { id: string; postId: string; commentId: string }

console.log("ExtractRouteParams extracts parameter names from routes");
console.log("/users/:id/posts/:postId/comments/:commentId -> { id, postId, commentId }");

// Extract from CSS-like strings
type ExtractCSSUnit<T extends string> = 
    T extends `${infer Number}px` ? number :
    T extends `${infer Number}em` ? number :
    T extends `${infer Number}%` ? number :
    T extends `${infer Number}rem` ? number :
    never;

type PxValue = ExtractCSSUnit<"10px">; // number
type EmValue = ExtractCSSUnit<"2em">; // number

console.log("ExtractCSSUnit extracts numeric value from CSS units");

// ==============================================
// 5. EVENT NAME GENERATION
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("EVENT NAME GENERATION");
console.log("=".repeat(60));

type EventType = "click" | "change" | "submit" | "focus" | "blur";

// React-style event handlers
type EventHandler<T extends string> = `on${Capitalize<T>}`;
type ReactEvents = EventHandler<EventType>;
// "onClick" | "onChange" | "onSubmit" | "onFocus" | "onBlur"

console.log("ReactEvents = onClick | onChange | onSubmit | onFocus | onBlur");

// Vue-style event names
type VueEvent<T extends string> = `${T}Handler`;
type VueEvents = VueEvent<EventType>;
// "clickHandler" | "changeHandler" | "submitHandler" | "focusHandler" | "blurHandler"

console.log("VueEvents = clickHandler | changeHandler | submitHandler | focusHandler | blurHandler");

// ==============================================
// 6. CSS UNIT TYPES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CSS UNIT TYPES");
console.log("=".repeat(60));

type CSSUnit = 
    | `${number}px`
    | `${number}em`
    | `${number}rem`
    | `${number}%`
    | `${number}vh`
    | `${number}vw`
    | `${number}vmin`
    | `${number}vmax`;

function setWidth(width: CSSUnit) {
    console.log(`Setting width to ${width}`);
}

setWidth("100px");
setWidth("50%");
setWidth("2em");
// setWidth("10"); // Error

console.log("CSSUnit type ensures valid CSS units");

// ==============================================
// 7. NESTED TEMPLATE LITERALS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("NESTED TEMPLATE LITERALS");
console.log("=".repeat(60));

type ColorPalette = "primary" | "secondary" | "accent";
type Variant = "light" | "main" | "dark";

type ThemeColor<T extends ColorPalette> = `${T}-${Variant}`;
type ThemeColors = ThemeColor<ColorPalette>;
// "primary-light" | "primary-main" | "primary-dark" | "secondary-light" | ...

type WithOpacity<T extends string> = `${T}-opacity-${number}`;
type ThemeColorWithOpacity = WithOpacity<ThemeColors>;
// "primary-light-opacity-0.1" | "primary-light-opacity-0.2" | ...

console.log("Nested template literals create complex type hierarchies");

// ==============================================
// 8. PRACTICAL EXAMPLES
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRACTICAL EXAMPLES");
console.log("=".repeat(60));

// API endpoint types
type Resource = "users" | "products" | "orders";
type Action = "list" | "get" | "create" | "update" | "delete";

type ApiEndpoint<T extends Resource, A extends Action> = 
    A extends "list" ? `/${T}` :
    A extends "get" ? `/${T}/:id` :
    A extends "create" ? `/${T}` :
    A extends "update" ? `/${T}/:id` :
    A extends "delete" ? `/${T}/:id` :
    never;

type UsersList = ApiEndpoint<"users", "list">; // "/users"
type UsersGet = ApiEndpoint<"users", "get">; // "/users/:id"
type ProductsCreate = ApiEndpoint<"products", "create">; // "/products"

console.log("ApiEndpoint generates REST API endpoints");
console.log("ApiEndpoint<'users', 'list'> = /users");
console.log("ApiEndpoint<'users', 'get'> = /users/:id");

// GraphQL field selection
type GraphQLField<T extends string> = `{ ${T} }`;
type NestedField<T extends string, U extends string> = `${T} { ${U} }`;

type UserFields = "id name email";
type UserQuery = GraphQLField<UserFields>; // "{ id name email }"
type PostFields = "id title content";
type NestedQuery = NestedField<"user", PostFields>; // "user { id title content }"

console.log("GraphQLField generates GraphQL query strings");

// Database column names
type Table = "users" | "products" | "orders";
type Column = "id" | "name" | "price" | "created_at" | "updated_at";

type QualifiedColumn<T extends Table, C extends Column> = `${T}.${C}`;
type UserColumns = QualifiedColumn<"users", Column>;
// "users.id" | "users.name" | "users.price" | "users.created_at" | "users.updated_at"

console.log("QualifiedColumn generates database column references");

// Environment variables
type EnvVar<T extends string> = `REACT_APP_${Uppercase<T>}`;
type AppEnv = EnvVar<"apiUrl" | "version" | "debug">;
// "REACT_APP_APIURL" | "REACT_APP_VERSION" | "REACT_APP_DEBUG"

console.log("EnvVar generates environment variable names");

// ==============================================
// 9. ADVANCED PATTERNS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("ADVANCED PATTERNS");
console.log("=".repeat(60));

// Object path type
type ObjectPath<T> = {
    [K in keyof T]: T[K] extends object 
        ? K extends string 
            ? `${K}` | `${K}.${ObjectPath<T[K]>}` 
            : never
        : K extends string ? `${K}` : never;
}[keyof T];

interface DeepObject {
    user: {
        profile: {
            name: string;
            address: {
                city: string;
                zip: string;
            };
        };
    };
    settings: {
        theme: "light" | "dark";
    };
}

type Paths = ObjectPath<DeepObject>;
// "user" | "user.profile" | "user.profile.name" | "user.profile.address" | "user.profile.address.city" | "user.profile.address.zip" | "settings" | "settings.theme"

console.log("ObjectPath generates all possible dot notation paths");

// Join string union
type Join<T extends string[], Separator extends string = ","> = 
    T extends [infer First extends string, ...infer Rest extends string[]]
        ? Rest extends []
            ? First
            : `${First}${Separator}${Join<Rest, Separator>}`
        : "";

type Colors = Join<["red", "green", "blue"], " | ">; // "red | green | blue"
type CSV = Join<["name", "age", "email"], ",">; // "name,age,email"

console.log("Join<['red','green','blue'], ' | '> = red | green | blue");

// Split string literal
type Split<T extends string, Separator extends string> = 
    T extends `${infer First}${Separator}${infer Rest}`
        ? [First, ...Split<Rest, Separator>]
        : T extends "" ? [] : [T];

type Parts = Split<"a,b,c", ",">; // ["a", "b", "c"]
type PathParts = Split<"user.profile.name", ".">; // ["user", "profile", "name"]

console.log("Split<'a,b,c', ','> = ['a', 'b', 'c']");

export {};