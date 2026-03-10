# Module 07: Advanced Types - Exercises

## Exercise 1: Union and Intersection Types 🔀
**Difficulty:** ⭐☆☆☆☆

Practice using union and intersection types.

**Requirements:**
1. Create union type `ID` that can be number or string
2. Create union type `Status` that can be "pending" | "processing" | "completed" | "failed"
3. Create intersection type `Person & Address`
4. Create union type `Shape` for circle, rectangle, triangle
5. Write functions that work with these types

**Example Output:```
ID 123 is a number
ID "abc123" is a string

Status: pending
Processing status: completed

Person & Address: { name: "Alice", age: 25, street: "123 Main St", city: "NYC" }

Circle area: 78.54
Rectangle area: 24
Triangle area: 6
```

## Exercise 2: Discriminated Unions 🎯
**Difficulty:** ⭐⭐☆☆☆

Create discriminated unions for different scenarios.

**Requirements:**
1. Create union `ApiResponse` with discriminators:
   - `{ status: "success", data: T }`
   - `{ status: "error", error: string }`
   - `{ status: "loading" }`
2. Create union `UserAction` for different user actions
3. Create union `FormField` for different field types
4. Write exhaustive checking functions

**Example Output:```
API Response:
  Success: { id: 1, name: "Alice" }
  Error: Not found
  Loading...

User Action:
  Click: { x: 100, y: 200 }
  Keypress: { key: "Enter" }
  Scroll: { deltaY: 50 }

Form Field:
  TextInput: value = "hello"
  Checkbox: checked = true
  Select: options = ["a","b","c"], selected = "b"
```

## Exercise 3: Type Guards 🔒
**Difficulty:** ⭐⭐☆☆☆

Implement various type guards.

**Requirements:**
1. `isString` type guard
2. `isNumber` type guard
3. `isArray` type guard
4. `isDate` type guard
5. Custom type guard for `Cat` and `Dog` interfaces
6. `in` operator type guard

**Example Output:```
isString("hello") → true
isString(42) → false

isNumber(42) → true
isNumber("42") → false

isArray([1,2,3]) → true
isArray("hello") → false

isDate(new Date()) → true
isDate("2024-01-01") → false

Dog says: Woof!
Cat says: Meow!
```

## Exercise 4: Mapped Types 🗺️
**Difficulty:** ⭐⭐⭐☆☆

Create custom mapped types.

**Requirements:**
1. `Nullable<T>` - makes all properties nullable
2. `Stringify<T>` - converts all properties to string
3. `Clone<T>` - removes readonly modifiers
4. `Getters<T>` - creates getter methods for each property
5. `Setters<T>` - creates setter methods for each property
6. `DeepReadonly<T>` - makes nested properties readonly

**Example Output:```
Nullable<Point> → { x: number | null, y: number | null }
Stringify<Point> → { x: string, y: string }
Clone<ReadonlyPoint> → { x: number, y: number } (mutable)

Getters<Person> → { getName(): string, getAge(): number }
Setters<Person> → { setName(value: string): void, setAge(value: number): void }

DeepReadonly<Nested> → all nested properties readonly
```

## Exercise 5: Conditional Types 🔄
**Difficulty:** ⭐⭐⭐☆☆

Create conditional types for different scenarios.

**Requirements:**
1. `IsArray<T>` - returns true if T is array
2. `ElementType<T>` - extracts array element type
3. `NonNullableKeys<T>` - keys of non-nullable properties
4. `FunctionPropertyNames<T>` - names of function properties
5. `ReturnTypeOf<T>` - return type of a function
6. `NestedType<T, Path>` - type at nested path

**Example Output:```
IsArray<number[]> → true
IsArray<number> → false

ElementType<string[]> → string
ElementType<number[]> → number

NonNullableKeys<{a?:string, b:number}> → "b"
FunctionPropertyNames<{add(a,b):number, name:string}> → "add"
ReturnTypeOf<() => string> → string
NestedType<{a:{b:{c:string}}}, "a.b.c"> → string
```

## Exercise 6: Template Literal Types 📝
**Difficulty:** ⭐⭐⭐☆☆

Create template literal types for string patterns.

**Requirements:**
1. `CSSUnit` type for px, em, rem, %
2. `Alignment` type for top-left, top-center, etc.
3. `EventListener` type for "click", "mouseover", etc.
4. `EventName<T>` type for "onClick", "onChange", etc.
5. `Route` type with dynamic parameters like "/users/:id"
6. `ObjectPath<T>` type for dot notation paths

**Example Output:```
CSSUnit: "10px" | "2em" | "50%" | "1.5rem"
Alignment: "top-left" | "top-center" | "top-right" | "middle-left" | ...
EventListener: "click" | "mouseover" | "mouseout" | "keydown" | "keyup"
EventName<"click"> → "onClick"

Route: "/users/:id" matches { id: string }
ObjectPath<Person> → "name" | "age" | "address.street" | "address.city"
```

## Exercise 7: Utility Types Practice 🛠️
**Difficulty:** ⭐⭐☆☆☆

Practice using built-in utility types.

**Requirements:**
1. Use `Partial<T>` for optional updates
2. Use `Required<T>` for complete objects
3. Use `Readonly<T>` for immutable objects
4. Use `Pick<T, K>` for selecting properties
5. Use `Omit<T, K>` for excluding properties
6. Use `Record<K, T>` for dictionaries
7. Use `Exclude<T, U>` and `Extract<T, U>`

**Example Output:```
Partial<User> → any subset of properties allowed
Required<Config> → all properties must be provided
Readonly<Point> → cannot modify properties
Pick<User, "name" | "email"> → only name and email
Omit<User, "password"> → all except password
Record<"a"|"b", number> → { a: number, b: number }
Exclude<"a"|"b"|"c", "a"> → "b" | "c"
```

## Exercise 8: Indexed Access Types 🔍
**Difficulty:** ⭐⭐☆☆☆

Practice using indexed access types.

**Requirements:**
1. Access nested property types
2. Access array element types
3. Access union property types
4. Create type-safe property getter
5. Create type-safe property setter
6. Create deep property access type

**Example Output:```
Person["name"] → string
Person["address"]["city"] → string
Person["hobbies"][0] → string
getProperty(person, "name") → "Alice"
setProperty(person, "age", 30)

DeepType<Person, "address.city"> → string
DeepType<Person, "hobbies.0"> → string
```

## Exercise 9: Keyof and Typeof 🔑
**Difficulty:** ⭐⭐☆☆☆

Practice using keyof and typeof operators.

**Requirements:**
1. Get keys of an interface with keyof
2. Get type of a value with typeof
3. Create type-safe getter using keyof
4. Create type-safe setter using keyof
5. Create object from type using typeof

**Example Output:```
keyof Person → "name" | "age" | "email"
typeof person → { name: string; age: number; email: string }

getProperty(person, "name") → "Alice"
setProperty(person, "age", 30)

createFromType<Person>() → returns object with Person type
```

## Exercise 10: Deep Readonly and Required 🔒
**Difficulty:** ⭐⭐⭐☆☆

Create deep versions of utility types.

**Requirements:**
1. `DeepReadonly<T>` - makes all nested properties readonly
2. `DeepRequired<T>` - makes all nested properties required
3. `DeepPartial<T>` - makes all nested properties optional
4. `DeepNonNullable<T>` - removes null/undefined from nested properties
5. `DeepMutable<T>` - removes readonly from nested properties

**Example Output:```
DeepReadonly<Nested> → all properties readonly recursively
DeepRequired<Nested> → all properties required recursively
DeepPartial<Nested> → all properties optional recursively
DeepNonNullable<Nested> → no null/undefined types
DeepMutable<ReadonlyNested> → all properties mutable
```

## Exercise 11: Function Types with Advanced Generics 🔧
**Difficulty:** ⭐⭐⭐⭐☆

Create advanced generic function types.

**Requirements:**
1. `Compose<F, G>` - compose two functions
2. `Curry<F>` - convert function to curried version
3. `Memoize<F>` - add caching to function
4. `Debounce<F>` - add debouncing to function
5. `Throttle<F>` - add throttling to function
6. `Retry<F>` - add retry logic to async function

**Example Output:```
Compose<string, number, boolean>(f, g)(x) → f(g(x))
Curry<(a:number,b:number,c:number) => number> → (a) => (b) => (c) => number
Memoize<typeof fib> → caches results
Debounce<typeof search> → waits 300ms before executing
Throttle<typeof scroll> → at most once per 100ms
Retry<typeof fetch> → retries 3 times on failure
```

## Exercise 12: Type-safe Event System 📢
**Difficulty:** ⭐⭐⭐⭐☆

Build a type-safe event system using advanced types.

**Requirements:**
1. Define `EventMap` type for event names and payloads
2. Create `EventEmitter` with type-safe on/emit methods
3. Add `EventListener` type that infers payload type
4. Add `EventHistory` that tracks all events
5. Add wildcard listener support
6. Add once listener support

**Example Output:```
emitter.on("user:created", (user) => { ... }) // user is typed
emitter.emit("user:created", { id: 1, name: "Alice" })

emitter.on("product:updated", (product) => { ... }) // product is typed
emitter.emit("product:updated", { id: 101, price: 29.99 })

emitter.onAny((event, data) => { ... }) // catches all events
emitter.once("system:error", (error) => { ... }) // fires once
```

## Exercise 13: Type-safe API Client 🌐
**Difficulty:** ⭐⭐⭐⭐⭐

Create a type-safe API client with advanced types.

**Requirements:**
1. Define API endpoints with request/response types
2. Create `ApiClient` with typed methods
3. Add path parameters inference
4. Add query parameters validation
5. Add request/response interceptors with types
6. Add caching with typed cache keys

**Example Output:```
const api = createApiClient<Endpoints>();

api.get("/users") → Promise<User[]>
api.get("/users/:id", { params: { id: 1 } }) → Promise<User>
api.post("/users", { body: { name: "Alice" } }) → Promise<User>

api.interceptors.request.use((config) => {
  // config is typed based on endpoint
  return config;
});
```

## Exercise 14: Type-safe State Machine ⚙️
**Difficulty:** ⭐⭐⭐⭐⭐

Build a type-safe state machine using advanced types.

**Requirements:**
1. Define states and transitions
2. Ensure all transitions are valid
3. Guard conditions for transitions
4. Actions on enter/exit
5. Context data per state
6. History of state changes

**Example Output:```
type States = {
  idle: {};
  loading: {};
  success: { data: string[] };
  error: { error: Error };
};

type Transitions = {
  idle: { FETCH: "loading" };
  loading: { SUCCESS: "success"; ERROR: "error" };
  success: { RESET: "idle" };
  error: { RETRY: "loading"; RESET: "idle" };
};

const machine = createStateMachine<States, Transitions>({
  initial: "idle"
});

machine.send("FETCH"); // goes to loading
machine.send("SUCCESS", { data: ["Alice"] }); // goes to success with data
console.log(machine.context); // { data: ["Alice"] }
```

## Exercise 15: Complete Type-safe Library 📚
**Difficulty:** ⭐⭐⭐⭐⭐

Create a comprehensive library using all advanced types.

**Requirements:**
1. `Result<T, E>` type for error handling
2. `Option<T>` type for optional values
3. `Either<L, R>` type for two possibilities
4. `Async<T>` type for async operations
5. `Validation<T>` type with multiple errors
6. `StateMachine<S, C>` with generics

**Example Output:```
const result: Result<number, string> = success(42);
const result = failure("error");

const option: Option<string> = some("value");
const option = none();

const either: Either<Error, User> = right(user);
const either = left(error);

const validation: Validation<User> = validate(user);
validation.isValid ? validation.value : validation.errors;

const machine = createMachine<State, Context>({
  initial: "idle",
  states: {
    idle: { on: { START: "loading" } },
    loading: { on: { SUCCESS: "success", ERROR: "error" } }
  }
});
```

## Self-Assessment Checklist ✅

After completing all exercises, check your understanding:

- [ ] Can I create and use union and intersection types?
- [ ] Do I understand discriminated unions?
- [ ] Can I implement custom type guards?
- [ ] Do I know how to create mapped types?
- [ ] Can I use conditional types with infer?
- [ ] Do I understand template literal types?
- [ ] Can I use built-in utility types effectively?
- [ ] Do I know how to use indexed access types?
- [ ] Can I use keyof and typeof operators?
- [ ] Do I understand deep type transformations?
- [ ] Can I create type-safe event systems?
- [ ] Do I know how to build type-safe APIs?

## Reflection Questions 🤔

1. How do advanced types improve code safety?
2. When would you use conditional vs mapped types?
3. What's the difference between `Exclude` and `Omit`?
4. How do template literal types enable new patterns?
5. What are the limitations of TypeScript's type system?
6. How do you debug complex type definitions?
7. When should you use `as const` assertions?