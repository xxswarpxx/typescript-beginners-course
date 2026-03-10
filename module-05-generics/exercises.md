# Module 05: Generics - Exercises

## Exercise 1: Basic Generic Functions 🔧
**Difficulty:** ⭐☆☆☆☆

Create basic generic functions with different purposes.

**Requirements:**
1. Generic `identity` function that returns whatever is passed
2. Generic `firstElement` that returns first element of array
3. Generic `lastElement` that returns last element of array
4. Generic `reverseArray` that returns reversed array
5. Test with different types (number, string, boolean)

**Example Output:**
```
identity(42) = 42 (number)
identity("hello") = hello (string)

firstElement([1,2,3]) = 1
firstElement(["a","b","c"]) = a

lastElement([1,2,3]) = 3
lastElement(["a","b","c"]) = c

reverseArray([1,2,3]) = [3,2,1]
reverseArray(["a","b","c"]) = [c,b,a]
```

## Exercise 2: Generic Functions with Multiple Parameters 🔀
**Difficulty:** ⭐⭐☆☆☆

Create generic functions that work with multiple type parameters.

**Requirements:**
1. Generic `pair` function that creates a tuple of two values
2. Generic `zip` function that combines two arrays
3. Generic `merge` function that combines two objects
4. Generic `mapPair` that transforms both values of a pair

**Example Output:```
pair(42, "hello") → [42, "hello"]
pair(true, {name: "Alice"}) → [true, {name: "Alice"}]

zip([1,2,3], ["a","b","c"]) → [[1,"a"], [2,"b"], [3,"c"]]
zip([1,2], ["x","y","z"]) → [[1,"x"], [2,"y"]] (truncated)

merge({name: "Alice"}, {age: 25}) → {name: "Alice", age: 25}
mapPair([1, "hello"], (n) => n*2, (s) => s.toUpperCase()) → [2, "HELLO"]
```

## Exercise 3: Generic Constraints 🔗
**Difficulty:** ⭐⭐☆☆☆

Create generic functions with constraints.

**Requirements:**
1. Function `logLength` that works with any type having `length`
2. Function `getProperty` that safely accesses object properties
3. Function `updateProperty` that updates object properties
4. Function `pluck` that extracts array of property values
5. Function `groupBy` that groups array by property

**Example Output:```
logLength("hello") → Length: 5
logLength([1,2,3,4]) → Length: 4
logLength({length: 10, name: "test"}) → Length: 10

getProperty({name: "Alice", age: 25}, "name") → "Alice"
pluck([{id:1},{id:2},{id:3}], "id") → [1,2,3]

groupBy([{type:"A"},{type:"B"},{type:"A"}], "type") → {A: 2, B: 1}
```

## Exercise 4: Generic Interfaces 📋
**Difficulty:** ⭐⭐⭐☆☆

Create generic interfaces for different data structures.

**Requirements:**
1. Generic interface `Box<T>` with value and methods
2. Generic interface `Pair<T, U>` with two values
3. Generic interface `Result<T>` for success/failure
4. Generic interface `Repository<T>` with CRUD operations
5. Implement these interfaces in classes

**Example Output:```
Box<number>: 42
Box<string>: hello

Pair<number,string>: (1, "one")
Result<number>: Success(42)
Result<string>: Error("Not found")

Repository<User>:
  Added user: Alice
  Found user: Alice
  All users: [Alice, Bob]
```

## Exercise 5: Generic Classes 🏭
**Difficulty:** ⭐⭐⭐☆☆

Create generic collection classes.

**Requirements:**
1. Generic `Stack<T>` class with push, pop, peek
2. Generic `Queue<T>` class with enqueue, dequeue
3. Generic `PriorityQueue<T>` with priority
4. Generic `Cache<K, V>` with TTL support
5. Demonstrate with different types

**Example Output:```
Stack<number>: push 1,2,3 → pop 3
Stack<string>: push a,b,c → pop c

Queue<number>: enqueue 1,2,3 → dequeue 1
Queue<string>: enqueue a,b,c → dequeue a

PriorityQueue: add high:3, low:1, medium:2 → process by priority

Cache<string,number>: set age=25, get age → 25 (cached)
```

## Exercise 6: Generic Constraints with keyof 🔑
**Difficulty:** ⭐⭐⭐☆☆

Create functions using keyof constraints.

**Requirements:**
1. Function `pick` that selects specific properties
2. Function `omit` that removes specific properties
3. Function `rename` that renames a property
4. Function `mapValues` that transforms all values
5. Function `filterByProperty` that filters array

**Example Output:```
pick({a:1, b:2, c:3}, ["a","c"]) → {a:1, c:3}
omit({a:1, b:2, c:3}, ["b"]) → {a:1, c:3}
rename({name: "Alice"}, "name", "firstName") → {firstName: "Alice"}
mapValues({a:1, b:2}, n => n*2) → {a:2, b:4}
filterByProperty([{age:20},{age:30},{age:15}], "age", 18, (a,b) => a>=b) → [{age:20},{age:30}]
```

## Exercise 7: Default Generic Types 📦
**Difficulty:** ⭐⭐☆☆☆

Create generic types with default parameters.

**Requirements:**
1. Generic `Container<T = string>` with default type
2. Generic function `createArray<T = number>` with default
3. Generic interface `Response<T = any>` with default
4. Generic class `Store<T = object>` with default
5. Demonstrate with and without explicit types

**Example Output:```
Container with default: string container
Container<number>: number container

createArray(3, "x") → string[] (default string)
createArray<number>(3, 5) → number[] (explicit)

Response<number> → {success: true, data: 42}
Response (default) → {success: true, data: any}
```

## Exercise 8: Generic Utility Types 🛠️
**Difficulty:** ⭐⭐⭐☆☆

Use built-in generic utility types.

**Requirements:**
1. Use `Partial<T>` for optional updates
2. Use `Required<T>` for complete objects
3. Use `Readonly<T>` for immutable objects
4. Use `Record<K, T>` for dictionaries
5. Use `Pick<T, K>` for selecting properties
6. Use `Omit<T, K>` for excluding properties

**Example Output:```
Partial<User> → any subset of properties allowed
Required<Config> → all properties must be provided
Readonly<Point> → cannot modify properties
Record<string, number> → {"a":1, "b":2, "c":3}
Pick<User, "name" | "email"> → {name, email} only
Omit<User, "password"> → all except password
```

## Exercise 9: Generic Conditional Types 🔄
**Difficulty:** ⭐⭐⭐⭐☆

Create conditional generic types.

**Requirements:**
1. Type `IsString<T>` that returns true/false
2. Type `IsArray<T>` that checks if type is array
3. Type `ElementType<T>` that extracts array element type
4. Type `ReturnType<T>` that extracts function return type
5. Type `NonNullable<T>` that removes null/undefined

**Example Output:```
IsString<string> → true
IsString<number> → false
IsArray<number[]> → true
IsArray<number> → false
ElementType<string[]> → string
ElementType<number[]> → number
ReturnType<() => string> → string
NonNullable<string | null> → string
```

## Exercise 10: Generic Mapped Types 🗺️
**Difficulty:** ⭐⭐⭐⭐☆

Create mapped types for type transformations.

**Requirements:**
1. Type `Nullable<T>` makes all properties nullable
2. Type `Stringify<T>` converts all properties to string
3. Type `Clone<T>` creates a mutable copy
4. Type `DeepReadonly<T>` makes nested properties readonly
5. Type `Functional<T>` converts methods to functions

**Example Output:```
Nullable<Point> → {x: number | null, y: number | null}
Stringify<Point> → {x: string, y: string}
Clone<Point> → same as Point but mutable copy
DeepReadonly<{a: {b: number}}> → {a: {b: number}} (readonly nested)
Functional<{add(a,b): number}> → (a,b) => number
```

## Exercise 11: Generic Repository Pattern 📚
**Difficulty:** ⭐⭐⭐⭐⭐

Create a complete generic repository system.

**Requirements:**
1. Generic interface `Repository<T>` with CRUD
2. Abstract class `BaseRepository<T>` implementing common features
3. In-memory implementation `MemoryRepository<T>`
4. Type-safe query methods with constraints
5. Event handling for changes

**Example Output:```
UserRepository:
  Added: Alice (ID: 1)
  Added: Bob (ID: 2)
  Found by ID 1: Alice
  Found by name: Bob
  Updated Alice: Alice Smith
  Deleted Bob
  All users: [Alice Smith]

Events:
  User created: Alice
  User updated: Alice
  User deleted: Bob
```

## Exercise 12: Generic Event System 📢
**Difficulty:** ⭐⭐⭐⭐⭐

Create a type-safe event system using generics.

**Requirements:**
1. Generic interface `Event<T>` with type and payload
2. Generic class `EventEmitter<T>` with event map
3. Type-safe subscription and emission
4. Generic event handlers with payload types
5. Event filtering and wildcards

**Example Output:```
Event System:
  Subscribed to 'user:created'
  Subscribed to 'user:updated'

Emitting 'user:created' with payload: {id:1, name:"Alice"}
  Handler received: User created: Alice

Emitting 'user:updated' with payload: {id:1, changes: {name:"Alice Smith"}}
  Handler received: User updated: Alice Smith

Emitting 'product:created' (no subscribers) → ignored
```

## Exercise 13: Generic Validation System ✅
**Difficulty:** ⭐⭐⭐⭐⭐

Create a generic validation system.

**Requirements:**
1. Generic interface `Validator<T>` with validate method
2. Concrete validators for different types
3. Generic `ValidationResult<T>` with errors
4. Compose validators with `and`/`or`
5. Schema validation with nested objects

**Example Output:```
Validation Results:
  User {name: "Alice", age: 25} → Valid
  User {name: "", age: 15} → Invalid:
    - name: Required
    - age: Must be at least 18

Email validator: "test@email.com" → Valid
Email validator: "invalid" → Invalid: Invalid email format

Schema validation:
  {name: "Alice", address: {city: "NYC"}} → Valid
  {name: "Bob"} → Invalid: address is required
```

## Exercise 14: Generic API Client 🌐
**Difficulty:** ⭐⭐⭐⭐⭐

Create a type-safe API client with generics.

**Requirements:**
1. Generic interface `ApiResponse<T>` with data/error
2. Generic `ApiClient` with typed endpoints
3. Request/response interceptors
4. Caching with generics
5. Error handling with typed errors

**Example Output:```
API Client:
  GET /users → [Alice, Bob, Charlie]
  GET /users/1 → Alice
  POST /users → Created: {id:4, name:"Diana"}
  PUT /users/1 → Updated: Alice Smith
  DELETE /users/2 → Deleted

Caching:
  First request: GET /users → from server
  Second request: GET /users → from cache

Error handling:
  GET /users/999 → 404 Not Found
```

## Exercise 15: Complete Generic Library 📚
**Difficulty:** ⭐⭐⭐⭐⭐

Create a comprehensive utility library using all generic concepts.

**Requirements:**
1. Generic collection utilities (map, filter, reduce)
2. Generic function utilities (compose, pipe, curry)
3. Generic type utilities (Partial, Required, Pick)
4. Generic data structures (Tree, Graph, LinkedList)
5. Generic algorithm implementations (sort, search)

**Example Output:```
Collection Utilities:
  map([1,2,3], n => n*2) → [2,4,6]
  filter([1,2,3,4], n => n%2===0) → [2,4]
  reduce([1,2,3], (a,b)=>a+b, 0) → 6

Function Utilities:
  compose(f, g)(x) = f(g(x))
  pipe(f, g)(x) = g(f(x))
  curry(add)(1)(2)(3) → 6

Data Structures:
  LinkedList<number>: 1 -> 2 -> 3
  BinaryTree<number>:   2
                      /   \
                     1     3
  Graph<string>: A -> B -> C

Algorithms:
  bubbleSort([3,1,4,2]) → [1,2,3,4]
  binarySearch([1,2,3,4,5], 3) → index 2
```

## Self-Assessment Checklist ✅

After completing all exercises, check your understanding:

- [ ] Can I create generic functions with type parameters?
- [ ] Do I understand generic constraints with `extends`?
- [ ] Can I use multiple type parameters?
- [ ] Do I know how to create generic interfaces?
- [ ] Can I implement generic classes?
- [ ] Do I understand default generic types?
- [ ] Can I use built-in utility types (Partial, Pick, etc.)?
- [ ] Do I know how to create conditional types?
- [ ] Can I create mapped types?
- [ ] Do I understand the `keyof` constraint?
- [ ] Can I design type-safe APIs with generics?
- [ ] Do I know when to use generics vs `any`?

## Reflection Questions 🤔

1. How do generics improve code reusability?
2. When would you use multiple type parameters?
3. What's the difference between `extends` constraint and just using a type?
4. How do utility types like `Partial<T>` work internally?
5. Why are conditional types useful for library authors?
6. How do mapped types enable type transformations?
7. What are the performance implications of complex generic types?