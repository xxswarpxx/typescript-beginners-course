# Module 03: Functions - Exercises

## Exercise 1: Basic Functions 📝
**Difficulty:** ⭐☆☆☆☆

Create basic functions with different parameter and return types.

**Requirements:**
1. Create function `add` that takes two numbers and returns their sum
2. Create function `greet` that takes a name and returns a greeting
3. Create function `isEven` that takes a number and returns boolean
4. Create function `logMessage` that takes a string and returns void
5. Test all functions with different inputs

**Example Output:**
```
add(5, 3) = 8
greet("Alice") = Hello, Alice!
isEven(4) = true
isEven(7) = false
logMessage("Test") = [LOG] Test
```

## Exercise 2: Optional and Default Parameters 🎯
**Difficulty:** ⭐⭐☆☆☆

Create functions with optional and default parameters.

**Requirements:**
1. Function `createUser` with:
   - Required: name
   - Optional: age, email
   - Default: isActive = true
2. Function `formatDate` with:
   - Required: date
   - Default: format = "YYYY-MM-DD"
3. Function `calculatePrice` with:
   - Required: base price
   - Default: tax = 0.08
   - Optional: discount
4. Demonstrate all possible call patterns

**Example Output:**
```
createUser("Alice") → { name: "Alice", isActive: true }
createUser("Bob", 25) → { name: "Bob", age: 25, isActive: true }
createUser("Charlie", 30, "charlie@email.com") → { name: "Charlie", age: 30, email: "charlie@email.com", isActive: true }

formatDate(new Date()) → 2024-01-15
formatDate(new Date(), "MM/DD/YYYY") → 01/15/2024

calculatePrice(100) → $108.00
calculatePrice(100, 0.1) → $110.00
calculatePrice(100, 0.1, 20) → $90.00
```

## Exercise 3: Rest Parameters 🔄
**Difficulty:** ⭐⭐☆☆☆

Create functions using rest parameters.

**Requirements:**
1. Function `sum` that adds any number of numbers
2. Function `average` that calculates average of any numbers
3. Function `max` that finds maximum in any numbers
4. Function `mergeStrings` that joins strings with separator
5. Function `createProduct` that takes required fields and optional tags

**Example Output:**
```
sum(1,2,3,4) = 10
average(10,20,30) = 20
max(5,2,8,1,9) = 9
mergeStrings("-", "a", "b", "c") = a-b-c
createProduct("Laptop", 999, "electronics", "gaming", "portable") → Product with tags: gaming, portable
```

## Exercise 4: Function Overloads 🔀
**Difficulty:** ⭐⭐⭐☆☆

Create overloaded functions for different parameter types.

**Requirements:**
1. Overload `format` function to handle:
   - number → returns currency format ($42.00)
   - string → returns uppercase
   - Date → returns ISO date
   - boolean → returns "YES"/"NO"
2. Overload `convert` function to handle:
   - number to string
   - string to number
   - boolean to string
3. Overload `getDisplayValue` for different input types

**Example Output:**
```
format(42) → $42.00
format("hello") → HELLO
format(new Date()) → 2024-01-15
format(true) → YES

convert(123) → "123"
convert("456") → 456
convert(true) → "true"
```

## Exercise 5: Generic Functions 🔧
**Difficulty:** ⭐⭐⭐☆☆

Create generic functions that work with multiple types.

**Requirements:**
1. Generic `identity` function
2. Generic `reverse` function for arrays
3. Generic `first` function that returns first element
4. Generic `last` function that returns last element
5. Generic `zip` function that combines two arrays

**Example Output:**
```
identity(42) → 42
identity("hello") → hello
reverse([1,2,3]) → [3,2,1]
reverse(["a","b","c"]) → ["c","b","a"]
first([1,2,3]) → 1
last([1,2,3]) → 3
zip([1,2], ["a","b"]) → [[1,"a"], [2,"b"]]
```

## Exercise 6: Generic Constraints 🔗
**Difficulty:** ⭐⭐⭐☆☆

Create generic functions with constraints.

**Requirements:**
1. Function `logLength` that works with any type having `length`
2. Function `getProperty` that safely accesses object properties
3. Function `merge` that combines two objects with type safety
4. Function `pluck` that extracts array of property values
5. Function `groupBy` that groups array by key

**Example Output:**
```
logLength("hello") → Length: 5
logLength([1,2,3]) → Length: 3

getProperty({ name: "Alice" }, "name") → "Alice"
merge({ name: "Alice" }, { age: 25 }) → { name: "Alice", age: 25 }
pluck([{id:1},{id:2}], "id") → [1,2]
groupBy([{type:"A"},{type:"B"},{type:"A"}], "type") → { A: 2, B: 1 }
```

## Exercise 7: Function Types 📋
**Difficulty:** ⭐⭐⭐☆☆

Create and use function type aliases.

**Requirements:**
1. Define type `BinaryOperation` for two-number operations
2. Define type `UnaryOperation` for single-number operations
3. Define type `StringTransformer` for string transformations
4. Define type `Predicate<T>` for boolean tests
5. Define type `Comparator<T>` for sorting comparisons

**Example Output:**
```
Binary Operations:
  add(5,3) = 8
  multiply(5,3) = 15
  power(2,3) = 8

Unary Operations:
  square(4) = 16
  cube(3) = 27

String Transformers:
  uppercase("hello") = HELLO
  reverse("hello") = olleh

Predicates:
  isEven(4) = true
  isEven(5) = false

Sort with comparator: [1,2,3,4,5] → [5,4,3,2,1]
```

## Exercise 8: Higher-Order Functions 🔄
**Difficulty:** ⭐⭐⭐⭐☆

Create functions that return functions.

**Requirements:**
1. `multiplyBy` that returns a multiplier function
2. `createValidator` that returns validation function
3. `createFormatter` that returns string formatter
4. `compose` that combines two functions
5. `memoize` that caches function results

**Example Output:**
```
const double = multiplyBy(2)
double(5) = 10

const isAdult = createValidator(18)
isAdult(25) = true
isAdult(15) = false

const exclaim = createFormatter((s) => s + "!")
exclaim("Hello") = Hello!

const addOne = (x) => x + 1
const square = (x) => x * x
const addOneThenSquare = compose(square, addOne)
addOneThenSquare(5) = 36

memoized fibonacci: 
  fib(10) = 55 (calculated)
  fib(10) = 55 (cached)
```

## Exercise 9: Callback Functions 📞
**Difficulty:** ⭐⭐⭐⭐☆

Work with callback functions and error handling.

**Requirements:**
1. Function `fetchData` that takes success and error callbacks
2. Function `processArray` that processes items with callback
3. Function `retry` that retries operation with callback
4. Function `debounce` that limits callback frequency
5. Function `throttle` that ensures minimum time between calls

**Example Output:**
```
fetchData("users") → Success: got 3 users
fetchData("invalid") → Error: Not found

processArray([1,2,3], double) → [2,4,6]

retry(flakyFunction, 3) → Attempt 1 failed, retrying...
Attempt 2 succeeded!

Debounced input: typing... waiting... "search query"
Throttled scroll: handling scroll (at most once per 100ms)
```

## Exercise 10: Async Functions ⏱️
**Difficulty:** ⭐⭐⭐⭐☆

Work with async/await and Promises.

**Requirements:**
1. Async function `delay` that waits for specified time
2. Async function `fetchUser` that simulates API call
3. Async function `fetchMultiple` that fetches in parallel
4. Async function `retryWithDelay` that retries with backoff
5. Async function `timeout` that rejects after timeout

**Example Output:**
```
await delay(1000) → Waited 1 second
await fetchUser(1) → User: Alice
await fetchMultiple([1,2,3]) → [Alice, Bob, Charlie]
await retryWithDelay(flakyFunction, 3) → Succeeded after 2 retries
await timeout(fetchUser(1), 500) → Timeout after 500ms
```

## Exercise 11: Function Composition 🧩
**Difficulty:** ⭐⭐⭐⭐⭐

Create function composition utilities.

**Requirements:**
1. `compose` that applies functions right-to-left
2. `pipe` that applies functions left-to-right
3. `curry` that converts function to curried version
4. `partial` that partially applies arguments
5. `flip` that swaps argument order

**Example Output:**
```
const add1 = (x) => x + 1
const double = (x) => x * 2
const square = (x) => x * x

compose(square, double, add1)(5) → square(double(add1(5))) = square(double(6)) = square(12) = 144
pipe(add1, double, square)(5) → square(double(add1(5))) = same as compose

const add = (a,b,c) => a + b + c
const curriedAdd = curry(add)
curriedAdd(1)(2)(3) = 6

const greet = (greeting, name) => `${greeting}, ${name}`
const greetHello = partial(greet, "Hello")
greetHello("Alice") = "Hello, Alice"
```

## Exercise 12: Predicate Functions ✅
**Difficulty:** ⭐⭐⭐☆☆

Create and combine predicate functions.

**Requirements:**
1. Create predicates: `isEven`, `isPositive`, `isString`, `isNumber`
2. Function `and` that combines predicates with logical AND
3. Function `or` that combines predicates with logical OR
4. Function `not` that negates a predicate
5. Function `filter` that uses predicates

**Example Output:**
```
const isEven = (x) => x % 2 === 0
const isPositive = (x) => x > 0

and(isEven, isPositive)(4) = true
and(isEven, isPositive)(-4) = false
or(isEven, isPositive)(-3) = true

not(isEven)(3) = true

filter([-2,-1,0,1,2,3], and(isEven, isPositive)) → [2]
```

## Exercise 13: Error Handling Functions 🚨
**Difficulty:** ⭐⭐⭐⭐☆

Create functions that handle errors safely.

**Requirements:**
1. Function `tryCatch` that wraps risky operation
2. Function `result` that returns Result type (success/failure)
3. Function `withDefault` that provides fallback value
4. Function `validate` that throws typed errors
5. Function `assert` that checks conditions

**Example Output:**
```
const safeParse = tryCatch(JSON.parse)
safeParse('{"name":"Alice"}') → { success: true, data: { name: "Alice" } }
safeParse('invalid json') → { success: false, error: "SyntaxError..." }

const port = withDefault(process.env.PORT, 3000) → 3000 if not set

validate(user, isAdult) → throws ValidationError if not adult
assert(user !== null, "User required") → throws if null
```

## Exercise 14: Memoization and Caching 💾
**Difficulty:** ⭐⭐⭐⭐⭐

Create memoization utilities for performance.

**Requirements:**
1. Simple memoize for one-argument functions
2. Deep memoize for multiple arguments
3. Memoize with TTL (time to live)
4. Memoize with LRU (least recently used) cache
5. Function to clear cache

**Example Output:**
```
const fib = memoize((n) => n <= 1 ? n : fib(n-1) + fib(n-1))
fib(40) → 102334155 (fast!)
fib(40) → 102334155 (cached, immediate)

const heavy = memoizeWithTTL(expensiveOperation, 5000)
heavy(10) → computed
heavy(10) → cached (within 5s)
// after 5s
heavy(10) → recomputed

const lru = memoizeWithLRU(expensive, 3) // keep last 3 results
```

## Exercise 15: Complete Function Library 📚
**Difficulty:** ⭐⭐⭐⭐⭐

Create a comprehensive utility library using all concepts.

**Requirements:**
1. Array utilities (map, filter, reduce with types)
2. String utilities (format, truncate, pad)
3. Math utilities (sum, product, factorial)
4. Object utilities (pick, omit, merge)
5. Function utilities (compose, pipe, curry, memoize)

**Example Output:**
```
ArrayUtils:
  map([1,2,3], double) → [2,4,6]
  filter([1,2,3,4], isEven) → [2,4]

StringUtils:
  truncate("Hello World", 5) → "Hello..."
  pad("42", 5) → "   42"

MathUtils:
  factorial(5) → 120
  fibonacci(10) → 55

ObjectUtils:
  pick({a:1,b:2,c:3}, ["a","c"]) → {a:1,c:3}
  merge({a:1}, {b:2}) → {a:1,b:2}

FunctionUtils:
  compose(square, double)(5) → 100
  curry(add)(1)(2)(3) → 6
```

## Self-Assessment Checklist ✅

After completing all exercises, check your understanding:

- [ ] Can I create functions with different parameter types?
- [ ] Do I understand optional and default parameters?
- [ ] Can I use rest parameters correctly?
- [ ] Do I know how to create function overloads?
- [ ] Can I write generic functions with constraints?
- [ ] Do I understand function types and type aliases?
- [ ] Can I create higher-order functions?
- [ ] Do I know how to handle callbacks?
- [ ] Can I work with async functions?
- [ ] Do I understand function composition?
- [ ] Can I create memoization utilities?
- [ ] Do I know how to handle errors in functions?

## Reflection Questions 🤔

1. When would you use function overloads vs union types?
2. How do generic constraints improve type safety?
3. What's the advantage of higher-order functions?
4. When should you use memoization?
5. How do you choose between async/await and Promises?
6. What's the difference between compose and pipe?
7. How do you design a type-safe function API?