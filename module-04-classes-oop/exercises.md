# Module 04: Classes and OOP - Exercises

## Exercise 1: Basic Class Creation 👤
**Difficulty:** ⭐☆☆☆☆

Create a basic Person class with properties and methods.

**Requirements:**
1. Create a class `Person` with:
   - Properties: `name` (string), `age` (number)
   - Constructor to initialize properties
   - Method `introduce()` that returns a greeting
2. Create 3 person objects
3. Display their introductions

**Example Output:**
```
Person 1: Hi, I'm Alice and I'm 25 years old
Person 2: Hi, I'm Bob and I'm 30 years old
Person 3: Hi, I'm Charlie and I'm 22 years old
```

## Exercise 2: Access Modifiers 🔒
**Difficulty:** ⭐⭐☆☆☆

Create a BankAccount class demonstrating access modifiers.

**Requirements:**
1. Private property `_balance`
2. Public methods `deposit()`, `withdraw()`, `getBalance()`
3. Protected property `accountNumber`
4. Public readonly `owner`
5. Validate deposits/withdrawals (positive amounts, sufficient funds)

**Example Output:```
Creating account for Alice with $1000
Depositing $500: New balance $1500
Withdrawing $200: New balance $1300
Withdrawing $2000: Error: Insufficient funds!
Balance: $1300
```

## Exercise 3: Getters and Setters 🔄
**Difficulty:** ⭐⭐☆☆☆

Create a Temperature class with getters and setters.

**Requirements:**
1. Private property `_celsius`
2. Getter/setter for `celsius` (with validation: > -273.15)
3. Getter for `fahrenheit` (computed)
4. Getter for `kelvin` (computed)
5. Setter for `fahrenheit` (converts to celsius)

**Example Output:```
Temperature in Celsius: 25°C
In Fahrenheit: 77°F
In Kelvin: 298.15K

Setting to 100°F
Now in Celsius: 37.78°C

Error: Cannot set below absolute zero!
```

## Exercise 4: Inheritance 🧬
**Difficulty:** ⭐⭐☆☆☆

Create a vehicle hierarchy using inheritance.

**Requirements:**
1. Base class `Vehicle` with: brand, model, year, start()
2. Derived class `Car` with: doors, isElectric, honk()
3. Derived class `Motorcycle` with: hasSidecar, engineSize, wheelie()
4. Override start() in each derived class
5. Demonstrate polymorphism

**Example Output:```
Car: 2024 Tesla Model 3 starting... (electric whir)
Car honks: Beep beep!
Motorcycle: 2023 Harley Sportster starting... (vroom!)
Motorcycle doing wheelie!
```

## Exercise 5: Abstract Classes 🎭
**Difficulty:** ⭐⭐⭐☆☆

Create an abstract Shape hierarchy.

**Requirements:**
1. Abstract class `Shape` with:
   - color property
   - abstract method `getArea(): number`
   - concrete method `display()`
2. Derived classes: `Circle`, `Rectangle`, `Triangle`
3. Each implements getArea()
4. Create array of shapes and calculate total area

**Example Output:```
Shapes:
  Red circle (radius 5): area = 78.54
  Blue rectangle (4x6): area = 24
  Green triangle (base 3, height 4): area = 6
Total area: 108.54
```

## Exercise 6: Interfaces with Classes 📄
**Difficulty:** ⭐⭐⭐☆☆

Implement multiple interfaces in classes.

**Requirements:**
1. Interfaces: `Drawable`, `Movable`, `Resizable`
2. Class `Circle` implements all three
3. Class `Rectangle` implements Drawable and Movable
4. Class `Text` implements Drawable only
5. Demonstrate polymorphism with interface arrays

**Example Output:```
Drawing circle at (10,20) radius 5
Moving circle to (15,25)
Resizing circle to radius 7.5

Drawing rectangle at (0,0) 10x20
Moving rectangle to (5,5)

Drawing text: Hello World
```

## Exercise 7: Static Members ⚡
**Difficulty:** ⭐⭐☆☆☆

Create a utility class with static members.

**Requirements:**
1. Static class `MathHelper` with:
   - Static properties: `PI`, `E`
   - Static methods: `add()`, `subtract()`, `multiply()`, `divide()`
   - Static counter for operations
2. Static class `StringHelper` with:
   - Static methods: `capitalize()`, `reverse()`, `countWords()`
3. Demonstrate usage without instantiation

**Example Output:```
MathHelper.PI = 3.14159
add(5,3) = 8
multiply(6,7) = 42
divide(10,2) = 5
Operations performed: 3

StringHelper.capitalize("hello") = Hello
StringHelper.reverse("world") = dlrow
StringHelper.countWords("Hello TypeScript") = 2
```

## Exercise 8: Parameter Properties 📝
**Difficulty:** ⭐⭐☆☆☆

Create classes using parameter properties shorthand.

**Requirements:**
1. Class `User` with constructor parameters:
   - public name
   - private age
   - protected id
   - readonly email
2. Class `Product` with:
   - public id, name, price
   - private discount
   - readonly createdAt
3. Demonstrate access levels

**Example Output:```
User: Alice (ID: 1) - Age: 25, Email: alice@email.com
Product: [2] Laptop - $999.99 (discount: 10%)
Created at: 2024-01-15
```

## Exercise 9: Polymorphism 🔄
**Difficulty:** ⭐⭐⭐☆☆

Create a payment system demonstrating polymorphism.

**Requirements:**
1. Abstract class `Payment` with:
   - amount property
   - abstract method `process(): string`
2. Derived classes: `CreditCardPayment`, `PayPalPayment`, `CashPayment`
3. Each implements process() differently
4. Process array of payments polymorphically

**Example Output:```
Processing payments:
  Credit Card: Processing $100.00 - Authorizing...
  PayPal: Processing $50.00 - Redirecting to PayPal...
  Cash: Processing $75.00 - Please pay at counter

Total payments: $225.00
```

## Exercise 10: Method Overloading 🔢
**Difficulty:** ⭐⭐⭐☆☆

Create a class with overloaded methods.

**Requirements:**
1. Class `Calculator` with overloaded `calculate`:
   - calculate(a: number, b: number): number (add)
   - calculate(a: string, b: string): string (concatenate)
   - calculate(a: number[]): number (sum array)
   - calculate(a: number, b: number, c: number): number (multiply three)
2. Class `Formatter` with overloaded `format`:
   - format(value: number): string (currency)
   - format(value: Date): string (ISO date)
   - format(value: string, uppercase?: boolean): string

**Example Output:```
Calculator:
  calculate(5,3) = 8
  calculate("Hello", "World") = HelloWorld
  calculate([1,2,3,4]) = 10
  calculate(2,3,4) = 24

Formatter:
  format(42.5) = $42.50
  format(new Date()) = 2024-01-15
  format("hello", true) = HELLO
```

## Exercise 11: Singleton Pattern 🎯
**Difficulty:** ⭐⭐⭐☆☆

Implement the Singleton pattern for a configuration manager.

**Requirements:**
1. Class `ConfigurationManager` with private constructor
2. Static method `getInstance()` returning single instance
3. Methods: `get(key)`, `set(key, value)`, `has(key)`
4. Demonstrate that multiple references point to same instance

**Example Output:```
Getting config instance...
Setting apiUrl = https://api.example.com
Getting another instance...
apiUrl = https://api.example.com
Same instance? true
```

## Exercise 12: Composition over Inheritance 🧩
**Difficulty:** ⭐⭐⭐☆☆

Demonstrate composition by building a computer system.

**Requirements:**
1. Classes: `CPU`, `RAM`, `HardDrive`, `Computer`
2. Computer contains instances of other classes
3. Methods: `start()`, `getSpecs()`, `upgrade(component)`
4. Show how composition provides flexibility

**Example Output:```
Computer Specifications:
  CPU: Intel i7 (8 cores @ 3.5GHz)
  RAM: 16GB DDR4
  Hard Drive: 512GB SSD

Starting computer...
  CPU initializing...
  RAM checking...
  Hard drive spinning up...
Computer ready!

Upgrading RAM to 32GB...
New specs: RAM: 32GB DDR4
```

## Exercise 13: Generic Classes 📦
**Difficulty:** ⭐⭐⭐⭐☆

Create generic classes for reusable data structures.

**Requirements:**
1. Generic class `Box<T>` storing one value
2. Generic class `Pair<T, U>` storing two values
3. Generic class `Stack<T>` with push, pop, peek
4. Generic class `Queue<T>` with enqueue, dequeue
5. Use with different types

**Example Output:```
Box<number>: 42
Box<string>: hello
Pair<number,string>: [1, "one"]
Stack: pushed 1,2,3, popped 3
Queue: enqueued a,b,c, dequeued a
```

## Exercise 14: Mixins 🌀
**Difficulty:** ⭐⭐⭐⭐⭐

Implement mixins to combine behaviors.

**Requirements:**
1. Classes: `CanFly`, `CanSwim`, `CanWalk`
2. Create mixin function to combine classes
3. Create `Duck` that can fly, swim, walk
4. Create `Frog` that can swim and walk
5. Demonstrate combined behaviors

**Example Output:```
Duck can: fly, swim, walk
Frog can: swim, walk

Duck flying...
Duck swimming...
Duck walking...

Frog swimming...
Frog walking...
```

## Exercise 15: Complete Bank System 🏦
**Difficulty:** ⭐⭐⭐⭐⭐

Create a complete banking system using all OOP concepts.

**Requirements:**
1. Abstract class `BankAccount` with common properties
2. Derived classes: `SavingsAccount`, `CheckingAccount`
3. Interface `ITransaction` with deposit/withdraw methods
4. Class `Customer` with accounts
5. Class `Bank` managing customers and accounts
6. Use proper access modifiers, getters/setters
7. Implement transaction validation
8. Calculate interest for savings
9. Generate account statements

**Example Output:```
=== Bank of TypeScript ===
Customer: Alice (ID: CUST-001)
Accounts:
  SAV-001: $5,000.00 (Savings)
  CHK-001: $1,200.00 (Checking)

Transaction History (SAV-001):
  2024-01-15: Deposit +$5,000.00
  2024-02-01: Interest +$8.33

Transfer $500 from SAV-001 to CHK-001...
  New savings balance: $4,500.00
  New checking balance: $1,700.00
```

## Self-Assessment Checklist ✅

After completing all exercises, check your understanding:

- [ ] Can I create classes with properties and methods?
- [ ] Do I understand public, private, protected?
- [ ] Can I use getters and setters?
- [ ] Do I know how to implement inheritance?
- [ ] Can I create and extend abstract classes?
- [ ] Do I understand interface implementation?
- [ ] Can I use static members?
- [ ] Do I know how to use parameter properties?
- [ ] Can I implement polymorphism?
- [ ] Do I understand method overloading?
- [ ] Can I implement design patterns like Singleton?
- [ ] Do I know when to use composition vs inheritance?

## Reflection Questions 🤔

1. When would you use private vs protected?
2. How do abstract classes differ from interfaces?
3. Why use getters/setters instead of public properties?
4. What's the advantage of composition over inheritance?
5. How does polymorphism make code more flexible?
6. When should you implement a singleton?
7. How do mixins solve the limitations of single inheritance?