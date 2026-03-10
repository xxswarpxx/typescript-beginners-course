# Module 02: Interfaces and Types - Exercises

## Exercise 1: Basic Interface Creation 📝
**Difficulty:** ⭐☆☆☆☆

Create interfaces for common objects.

**Requirements:**
1. Create interface `Book` with: title, author, year, ISBN
2. Create interface `Movie` with: title, director, year, rating
3. Create interface `Song` with: title, artist, duration, album
4. Create objects for each interface
5. Display the objects

**Example Output:**
```
Book: "The Hobbit" by J.R.R. Tolkien (1937) - ISBN: 978-0547928227
Movie: "Inception" directed by Christopher Nolan (2010) - Rating: 8.8/10
Song: "Bohemian Rhapsody" by Queen (5:55) - Album: "A Night at the Opera"
```

## Exercise 2: Optional and Readonly Properties 🔒
**Difficulty:** ⭐☆☆☆☆

Create interfaces with optional and readonly properties.

**Requirements:**
1. Interface `User` with: 
   - readonly id: number
   - name: string
   - email: string
   - phone?: string (optional)
   - address?: string (optional)
2. Create users with and without optional fields
3. Try to modify readonly property (should fail)

**Example Output:```
User 1: ID(1) - Alice, alice@email.com, 555-1234
User 2: ID(2) - Bob, bob@email.com (no phone)
Trying to modify ID... Error: Cannot assign to 'id' because it is a read-only property
```

## Exercise 3: Extending Interfaces 🧬
**Difficulty:** ⭐⭐☆☆☆

Create a hierarchy of interfaces using extension.

**Requirements:**
1. Base interface `Vehicle` with: make, model, year
2. Interface `Car` extends Vehicle with: doors, isElectric
3. Interface `Motorcycle` extends Vehicle with: hasSidecar, engineSize
4. Interface `Truck` extends Vehicle with: capacity, axles
5. Create objects for each type

**Example Output:```
Car: 2024 Tesla Model 3 (4 doors, Electric)
Motorcycle: 2023 Harley-Davidson Sportster (883cc, No sidecar)
Truck: 2022 Ford F-150 (Capacity: 1500kg, 2 axles)
```

## Exercise 4: Union Types 🔀
**Difficulty:** ⭐⭐☆☆☆

Create union types for different scenarios.

**Requirements:**
1. Type `ID` = number | string
2. Type `Status` = "pending" | "processing" | "completed" | "failed"
3. Type `PaymentMethod` = "credit" | "debit" | "paypal" | "cash"
4. Create function `processOrder` that uses these types
5. Demonstrate type safety

**Example Output:```
Order #123 processed: Status = completed, Payment = credit
Order #ABC456 processed: Status = pending, Payment = paypal
Order #789 failed: Invalid payment method
```

## Exercise 5: Intersection Types 🔀
**Difficulty:** ⭐⭐☆☆☆

Combine multiple types using intersection.

**Requirements:**
1. Type `Person` with: name, age
2. Type `Address` with: street, city, zipCode
3. Type `Contact` with: email, phone
4. Create type `Customer` = Person & Address & Contact
5. Create and display a customer object

**Example Output:```
Customer:
  Name: Alice Johnson
  Age: 28
  Street: 123 Main St
  City: New York
  ZIP: 10001
  Email: alice@email.com
  Phone: 555-1234
```

## Exercise 6: Discriminated Unions 🎯
**Difficulty:** ⭐⭐⭐☆☆

Create discriminated unions for different shapes.

**Requirements:**
1. Interface `Circle` with: kind="circle", radius
2. Interface `Rectangle` with: kind="rectangle", width, height
3. Interface `Triangle` with: kind="triangle", base, height
4. Type `Shape` = Circle | Rectangle | Triangle
5. Function `calculateArea` that handles all shapes
6. Function `describeShape` that returns description

**Example Output:```
Circle (radius 5): Area = 78.54
Rectangle (4x6): Area = 24
Triangle (base 3, height 4): Area = 6
```

## Exercise 7: Type Guards 🔒
**Difficulty:** ⭐⭐⭐☆☆

Implement different type guards.

**Requirements:**
1. Create union type `StringOrNumber = string | number`
2. Create function `process` with typeof guard
3. Create classes `Dog` and `Cat` with instanceof guard
4. Create interfaces `Car` and `Boat` with in operator guard
5. Create custom type guard for complex types

**Example Output:```
process(42): Number doubled = 84
process("hello"): Uppercase = HELLO

Dog says: Woof!
Cat says: Meow!

Car drives at 100 mph
Boat sails at 30 knots

Is Fish? Yes, it can swim
```

## Exercise 8: Index Signatures 🔢
**Difficulty:** ⭐⭐⭐☆☆

Create interfaces with index signatures for dynamic objects.

**Requirements:**
1. Interface `Dictionary` with string keys and string values
2. Interface `NumberMap` with string keys and number values
3. Interface `GradeBook` with:
   - student names as keys
   - array of numbers as values
   - readonly property `teacher`
4. Implement and test all interfaces

**Example Output:```
Dictionary:
  red → #FF0000
  green → #00FF00
  blue → #0000FF

NumberMap:
  apples → 5
  oranges → 3
  bananas → 7

GradeBook (Teacher: Mr. Smith):
  Alice → [85, 92, 78]
  Bob → [88, 76, 95]
  Charlie → [90, 87, 91]
```

## Exercise 9: Function Interfaces 📞
**Difficulty:** ⭐⭐⭐☆☆

Create interfaces for function types.

**Requirements:**
1. Interface `BinaryOperation` for two-number operations
2. Interface `StringFormatter` for string transformations
3. Interface `Logger` with method signatures
4. Interface `EventHandler` with optional properties
5. Implement and test all interfaces

**Example Output:```
Binary Operations:
  5 + 3 = 8
  5 × 3 = 15
  5² = 25

String Formatter:
  "hello" → "HELLO"
  "hello" → "Hello"
  "hello" → "olleh"

Logger:
  [INFO] Application started
  [ERROR] Database connection failed
  [DEBUG] User logged in: alice

Event Handlers:
  Click handled by 2 handlers
  Keypress handled by 1 handler
```

## Exercise 10: Generic Interfaces 📦
**Difficulty:** ⭐⭐⭐⭐☆

Create generic interfaces for reusable components.

**Requirements:**
1. Generic interface `Box<T>` for storing any value
2. Generic interface `Pair<T, U>` for two related values
3. Generic interface `Result<T>` for success/error handling
4. Generic interface `Repository<T>` with CRUD operations
5. Implement and test with different types

**Example Output:```
Box<number>: 42
Box<string>: hello
Box<boolean>: true

Pair<string, number>: Alice → 25
Pair<number, boolean>: 1 → true

Result<number>: Success: 42
Result<string>: Error: Not found

Repository<User>:
  Added: Alice
  Added: Bob
  Found: Alice
  Removed: Bob
  All users: [Alice]
```

## Exercise 11: Interface vs Type Alias ⚔️
**Difficulty:** ⭐⭐⭐☆☆

Compare and contrast interfaces and type aliases.

**Requirements:**
1. Create same shape using interface and type
2. Extend both (interface extends, type intersection)
3. Add computed property to type
4. Try to merge interfaces (declaration merging)
5. Compare the results

**Example Output:```
Interface Point: { x: number, y: number }
Type Point: { x: number, y: number }

Extended Interface Point3D extends Point: { z: number }
Extended Type Point3D = Point & { z: number }

Computed property in type: { [key in "red"|"green"]: string }
Interface cannot have computed properties

Declaration merging:
  interface User { name: string }
  interface User { age: number }
  // Results in { name: string, age: number }
```

## Exercise 12: Complex API Response 📡
**Difficulty:** ⭐⭐⭐⭐☆

Model a complete API response system.

**Requirements:**
1. Generic interface `ApiResponse<T>` with:
   - status: "success" | "error" | "loading"
   - data?: T (for success)
   - error?: { code: number; message: string } (for error)
   - metadata?: { timestamp: Date; version: string }
2. Create specific response types for:
   - User list
   - Single product
   - Order confirmation
3. Implement type guards for each status

**Example Output:```
Loading: Fetching users...
Success: Found 3 users
  - Alice (alice@email.com)
  - Bob (bob@email.com)
  - Charlie (charlie@email.com)

Error: Failed to load product
  Code: 404
  Message: Product not found

Order confirmed:
  ID: ORD-12345
  Total: $299.99
  Status: processing
```

## Exercise 13: Configuration System ⚙️
**Difficulty:** ⭐⭐⭐⭐☆

Create a type-safe configuration system.

**Requirements:**
1. Interface `DatabaseConfig` with: host, port, username, password, database
2. Interface `ServerConfig` with: port, ssl, staticPath
3. Interface `LoggingConfig` with: level, file, format
4. Interface `AppConfig` combining all with:
   - environment: "dev" | "test" | "prod"
   - features: Record<string, boolean>
   - readonly version: string
5. Function to validate config

**Example Output:```
App Configuration:
Environment: development
Version: 1.0.0

Database:
  host: localhost:5432
  username: admin
  database: myapp

Server:
  port: 3000
  SSL: enabled
  Static path: ./public

Logging:
  level: debug
  file: ./logs/app.log
  format: json

Features:
  authentication: true
  caching: true
  analytics: false
```

## Exercise 14: Event System 📢
**Difficulty:** ⭐⭐⭐⭐⭐

Create a type-safe event system using interfaces.

**Requirements:**
1. Base interface `Event` with: type, timestamp
2. Specific event interfaces:
   - `ClickEvent`: x, y, button
   - `KeyEvent`: key, ctrlKey, shiftKey
   - `ScrollEvent`: deltaX, deltaY
   - `ResizeEvent`: width, height
3. Type `EventMap` mapping event types to interfaces
4. Generic `EventEmitter<T>` interface
5. Implement type-safe event handlers

**Example Output:```
Click Event: Mouse clicked at (100, 200) with button 0
Key Event: Key 'A' pressed (Ctrl: false, Shift: false)
Scroll Event: Scrolled (dx: 0, dy: 50)
Resize Event: Window resized to 1024x768

Event Statistics:
  Total events: 4
  Clicks: 1
  Keys: 1
  Scrolls: 1
  Resizes: 1
```

## Exercise 15: Type-Safe Redux-like Store 🔄
**Difficulty:** ⭐⭐⭐⭐⭐

Create a type-safe state management system.

**Requirements:**
1. Define state interfaces for a todo app
2. Define action interfaces (discriminated union)
3. Create reducer function with type guards
4. Create Store interface with dispatch and subscribe
5. Implement type-safe selectors

**Example Output:```
Initial State: { todos: [], filter: "all" }

Dispatch: ADD_TODO
  → Added: "Learn TypeScript"

Dispatch: ADD_TODO
  → Added: "Build a project"

Dispatch: TOGGLE_TODO(0)
  → Toggled: "Learn TypeScript"

Dispatch: SET_FILTER("completed")
  → Filter: completed

Current State:
  Filter: completed
  Todos:
    ✓ Learn TypeScript
    ☐ Build a project

Selectors:
  Completed count: 1
  Pending count: 1
  Total count: 2
```

## Self-Assessment Checklist ✅

After completing all exercises, check your understanding:

- [ ] Can I create and use basic interfaces?
- [ ] Do I understand optional and readonly properties?
- [ ] Can I extend interfaces?
- [ ] Do I know the difference between interface and type?
- [ ] Can I use union and intersection types?
- [ ] Do I understand discriminated unions?
- [ ] Can I implement type guards (typeof, instanceof, in, custom)?
- [ ] Do I know how to use index signatures?
- [ ] Can I create function interfaces?
- [ ] Do I understand generic interfaces?
- [ ] Can I model complex APIs with interfaces?
- [ ] Do I know when to use interface vs type alias?

## Reflection Questions 🤔

1. How do interfaces improve code maintainability?
2. When would you choose a type alias over an interface?
3. How do discriminated unions make code safer?
4. What's the advantage of generic interfaces?
5. How do type guards work with union types?
6. Why are index signatures useful for dynamic data?
7. How would you model a complex API response?