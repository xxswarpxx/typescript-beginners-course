# Module 01: TypeScript Basics - Exercises

## Exercise 1: Basic Types 🎯
**Difficulty:** ⭐☆☆☆☆

Create variables with the following types and assign appropriate values:

1. `age`: number
2. `name`: string
3. `isStudent`: boolean
4. `hobbies`: array of strings
5. `scores`: array of numbers
6. `person`: tuple with [string, number, boolean]
7. `direction`: enum with Up, Down, Left, Right

**Example Output:**
```
Age: 25 (number)
Name: Alice (string)
Is Student: true (boolean)
Hobbies: reading, gaming, coding
Scores: 85, 92, 78
Person: ["Alice", 25, true]
Direction: Up (value: 0)
```

## Exercise 2: Type Inference 🔍
**Difficulty:** ⭐☆☆☆☆

Let TypeScript infer types and see what happens when you try to assign wrong values.

```typescript
// TODO: Create these variables without type annotations
let age = 25;
let name = "John";
let isActive = true;
let numbers = [1, 2, 3, 4, 5];
let mixedArray = [1, "two", 3, "four"];

// Then try to:
// 1. Assign a string to age
// 2. Assign a number to name
// 3. Add a boolean to numbers array
// 4. Add a boolean to mixedArray
```

**Questions to answer:**
- What errors do you get?
- What types does TypeScript infer for each variable?
- Why can you add a boolean to mixedArray but not to numbers?

## Exercise 3: Functions with Types 📝
**Difficulty:** ⭐⭐☆☆☆

Create the following functions with proper typing:

1. `add(a, b)` - returns sum of two numbers
2. `greet(name, greeting?)` - returns greeting message (optional greeting)
3. `multiply(a, b, c?)` - multiply all numbers (c is optional)
4. `concat(strings)` - takes array of strings and returns concatenated string
5. `getFirst(arr)` - returns first element of any array

**Example Output:**
```
add(5, 3) = 8
greet("Alice") = "Hello, Alice!"
greet("Bob", "Hi") = "Hi, Bob!"
multiply(2, 3, 4) = 24
multiply(2, 3) = 6
concat(["Hello", " ", "World"]) = "Hello World"
getFirst([1,2,3]) = 1
getFirst(["a","b","c"]) = "a"
```

## Exercise 4: Enums and Constants 🏷️
**Difficulty:** ⭐⭐☆☆☆

Create an enum for HTTP status codes and use them in a function.

**Requirements:**
1. Create enum `HttpStatus` with:
   - OK = 200
   - NotFound = 404
   - InternalServerError = 500
   - BadRequest = 400
2. Create function `getStatusMessage(status: HttpStatus): string`
3. Return appropriate message for each status

**Bonus:** Create string enum for user roles: Admin, User, Guest

**Example Output:**
```
Status 200: OK - Request successful
Status 404: Not Found - Resource not found
Status 500: Internal Server Error - Something went wrong
Status 400: Bad Request - Invalid input

User roles: Admin, User, Guest
```

## Exercise 5: Union and Intersection Types 🔀
**Difficulty:** ⭐⭐☆☆☆

Create types for different shapes and combine them.

**Requirements:**
1. Create type `Circle` with: radius (number)
2. Create type `Rectangle` with: width, height (number)
3. Create type `Colored` with: color (string)
4. Create union type `Shape` that can be either Circle or Rectangle
5. Create intersection type `ColoredCircle` that is Circle + Colored
6. Create function `getArea(shape)` that handles both circle and rectangle

**Example Output:**
```
Circle (radius 5): Area = 78.54
Rectangle (4x6): Area = 24
Colored Circle (radius 3, red): Area = 28.27
```

## Exercise 6: Type Assertions 🎭
**Difficulty:** ⭐⭐☆☆☆

Practice using type assertions to tell TypeScript you know more than it does.

**Requirements:**
1. Create variable `someValue: unknown = "Hello World"`
2. Use type assertion to get length
3. Create variable `input = document.getElementById("myInput")`
4. Use type assertion to treat it as HTMLInputElement
5. Create function that handles different types using assertions

**Example Output:**
```
String length: 11
Input value: (user input)
Processing: 42 is a number
Processing: Hello is a string
Processing: true is a boolean
```

## Exercise 7: Optional and Default Parameters 📦
**Difficulty:** ⭐⭐☆☆☆

Create functions that demonstrate optional and default parameters.

**Requirements:**
1. `createUser(name, age?, isAdmin = false)` - returns user object
2. `formatDate(date, format = "YYYY-MM-DD")` - formats date
3. `calculatePrice(base, tax = 0.08, discount?)` - calculates final price
4. `logMessage(message, level = "info", timestamp?)` - logs message

**Example Output:**
```
createUser("Alice") → { name: "Alice", age: undefined, isAdmin: false }
createUser("Bob", 30, true) → { name: "Bob", age: 30, isAdmin: true }
formatDate(new Date()) → "2024-01-15"
formatDate(new Date(), "MM/DD/YYYY") → "01/15/2024"
calculatePrice(100) → $108.00
calculatePrice(100, 0.1, 10) → $99.00
```

## Exercise 8: Array Methods with Types 🧮
**Difficulty:** ⭐⭐⭐☆☆

Use TypeScript with common array methods.

**Requirements:**
1. Create array of numbers: `[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`
2. Use `filter` to get even numbers
3. Use `map` to double all numbers
4. Use `reduce` to sum all numbers
5. Use `find` to get first number > 5
6. Use `some` to check if any number > 8
7. Use `every` to check if all numbers < 20

**Example Output:**
```
Original: [1,2,3,4,5,6,7,8,9,10]
Even numbers: [2,4,6,8,10]
Doubled: [2,4,6,8,10,12,14,16,18,20]
Sum: 55
First > 5: 6
Any > 8? true
All < 20? true
```

## Exercise 9: Tuple Types 📊
**Difficulty:** ⭐⭐⭐☆☆

Create and manipulate tuple types.

**Requirements:**
1. Create tuple for `Person`: [string, number, boolean, string?]
2. Create tuple for `RGBColor`: [number, number, number]
3. Create tuple for `HTTPResponse`: [number, string, any]
4. Create function `formatPerson(person)` that returns formatted string
5. Create function `getBrightness(color)` that calculates brightness

**Example Output:**
```
Person: Alice, 25, Active, alice@email.com
Person: Bob, 30, Inactive
RGB Color (255,0,0): Brightness = 0.299
HTTP 200: OK with data {...}
```

## Exercise 10: Type Aliases and Objects 📋
**Difficulty:** ⭐⭐⭐☆☆

Create complex type aliases for real-world scenarios.

**Requirements:**
1. Create type `Address` with: street, city, zipCode
2. Create type `Product` with: id, name, price, inStock
3. Create type `Order` with: id, customer, items (Product[]), total
4. Create type `APIResponse<T>` with: success, data (T), error?
5. Create functions that work with these types

**Example Output:**
```
Product: [1] Laptop - $999.99 (In Stock: true)
Address: 123 Main St, New York, 10001
Order #1001 for Alice: 3 items, total $129.97
API Response: Success with 5 products
```

## Exercise 11: Readonly and Const 🚫
**Difficulty:** ⭐⭐☆☆☆

Practice using readonly modifier and const assertions.

**Requirements:**
1. Create interface with readonly properties
2. Create readonly array
3. Use `as const` assertion for literal types
4. Try to modify readonly values and see errors

**Example Output:**
```
Readonly Person: { name: "Alice", age: 25 }
Trying to modify age... Error: Cannot assign to 'age' because it is a read-only property

Readonly Colors: ["red", "green", "blue"]
Trying to add "yellow"... Error: Property 'push' does not exist on type 'readonly...'

Config using as const: { server: "localhost", port: 3000 } as const
port is literal type 3000 (not number)
```

## Exercise 12: Type Guards 🔒
**Difficulty:** ⭐⭐⭐⭐☆

Create type guards to safely work with union types.

**Requirements:**
1. Create union type `StringOrNumber = string | number`
2. Create function `processValue` that handles both types differently
3. Create union type `Dog | Cat` with different properties
4. Create function `makeSound` that uses type guards
5. Use `typeof`, `instanceof`, and custom type guards

**Example Output:**
```
processValue(42): Number * 2 = 84
processValue("hello"): UPPERCASE: HELLO

Dog (Rex) says: Woof!
Cat (Whiskers) says: Meow!
Unknown animal type
```

## Exercise 13: Function Overloads 🔄
**Difficulty:** ⭐⭐⭐⭐☆

Create function overloads for different parameter combinations.

**Requirements:**
1. Overload `format` function to handle:
   - format(value: number): string (adds $ sign)
   - format(value: Date): string (formats date)
   - format(value: string, uppercase?: boolean): string
2. Overload `combine` function for:
   - combine(a: number, b: number): number
   - combine(a: string, b: string): string
   - combine(a: number[], b: number[]): number[]

**Example Output:**
```
format(42) → "$42"
format(new Date()) → "2024-01-15"
format("hello", true) → "HELLO"
combine(5, 3) → 8
combine("Hello", "World") → "HelloWorld"
combine([1,2], [3,4]) → [1,2,3,4]
```

## Exercise 14: Practical Calculator 🧮
**Difficulty:** ⭐⭐⭐⭐☆

Build a calculator using everything learned.

**Requirements:**
1. Define enum `Operation` with: Add, Subtract, Multiply, Divide
2. Define type `Calculation` with: operation, a, b, result?
3. Create function `calculate` that takes operation and numbers
4. Use union types for input validation
5. Add error handling for division by zero
6. Keep history of calculations

**Example Output:```
=== TypeScript Calculator ===
Operations: Add, Subtract, Multiply, Divide

> Add 5 and 3 = 8
> Subtract 10 and 4 = 6
> Multiply 6 and 7 = 42
> Divide 15 and 3 = 5
> Divide 10 and 0 = Error: Cannot divide by zero!

Calculation History:
1. 5 + 3 = 8
2. 10 - 4 = 6
3. 6 × 7 = 42
4. 15 ÷ 3 = 5
```

## Exercise 15: Student Grade System 📊
**Difficulty:** ⭐⭐⭐⭐⭐

Create a complete grade management system using TypeScript.

**Requirements:**
1. Define types/interfaces for:
   - `Student` (id, name, grades)
   - `Grade` (subject, score, semester)
   - `Course` (code, name, credits)
2. Use enums for: GradeLevel (Freshman, Sophomore, etc.)
3. Use tuples for: grade point (letter, number)
4. Use union types for: passing status
5. Create functions to:
   - Calculate GPA
   - Get transcript
   - Check graduation requirements
   - Find top students

**Example Output:```
Student Grade System
===================

Student: Alice Johnson (ID: 1001)
Level: Sophomore

Grades:
  MATH101: A (4.0)
  PHYS101: B+ (3.3)
  CS101: A- (3.7)

GPA: 3.67
Status: Good Standing

Top Students:
1. Alice (3.67)
2. Bob (3.42)
3. Charlie (3.28)
```

## Self-Assessment Checklist ✅

After completing all exercises, check your understanding:

- [ ] Can I declare variables with basic types?
- [ ] Do I understand type inference?
- [ ] Can I create and use enums?
- [ ] Do I know the difference between `any` and `unknown`?
- [ ] Can I type functions with parameters and return values?
- [ ] Do I understand optional and default parameters?
- [ ] Can I use union and intersection types?
- [ ] Do I know how to use type assertions?
- [ ] Can I create and use type aliases?
- [ ] Do I understand tuple types?
- [ ] Can I use readonly and const assertions?
- [ ] Do I know how to create type guards?
- [ ] Can I use function overloads?

## Reflection Questions 🤔

1. How does TypeScript improve JavaScript development?
2. When would you choose `unknown` over `any`?
3. What's the benefit of using enums over constants?
4. How do union types make code more flexible?
5. When should you use type assertions?
6. Why is type inference sometimes better than explicit annotations?
7. How do tuple types differ from arrays?