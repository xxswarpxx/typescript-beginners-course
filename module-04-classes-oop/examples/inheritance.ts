/**
 * Module 04: Classes and OOP
 * Example 4: Inheritance
 */

// ==============================================
// 1. BASIC INHERITANCE
// ==============================================

console.log("=".repeat(60));
console.log("BASIC INHERITANCE");
console.log("=".repeat(60));

// Base class
class Animal {
    constructor(
        public name: string,
        public age: number
    ) {}

    eat(): string {
        return `${this.name} is eating`;
    }

    sleep(): string {
        return `${this.name} is sleeping`;
    }

    move(): string {
        return `${this.name} is moving`;
    }

    makeSound(): string {
        return `${this.name} makes a sound`;
    }
}

// Derived class
class Dog extends Animal {
    constructor(name: string, age: number, public breed: string) {
        super(name, age); // Call parent constructor
    }

    // Override method
    makeSound(): string {
        return `${this.name} barks: Woof! Woof!`;
    }

    // New method
    fetch(): string {
        return `${this.name} is fetching the ball`;
    }

    // Use super to call parent method
    describe(): string {
        return `${super.toString()} - ${this.name} is a ${this.breed}`;
    }
}

const dog = new Dog("Rex", 3, "German Shepherd");
console.log(dog.eat());        // Inherited
console.log(dog.sleep());       // Inherited
console.log(dog.move());        // Inherited
console.log(dog.makeSound());   // Overridden
console.log(dog.fetch());       // New method
console.log(dog.describe());

// ==============================================
// 2. MULTI-LEVEL INHERITANCE
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTI-LEVEL INHERITANCE");
console.log("=".repeat(60));

class Mammal extends Animal {
    constructor(name: string, age: number, public hasFur: boolean) {
        super(name, age);
    }

    giveBirth(): string {
        return `${this.name} is giving birth`;
    }
}

class Dog2 extends Mammal {
    constructor(name: string, age: number, hasFur: boolean, public breed: string) {
        super(name, age, hasFur);
    }

    makeSound(): string {
        return `${this.name} barks`;
    }

    // Añadimos el método fetch también en Dog2 para mantener consistencia
    fetch(): string {
        return `${this.name} is fetching the ball`;
    }
}

class Puppy extends Dog2 {
    constructor(name: string, age: number, breed: string) {
        super(name, age, true, breed);
    }

    // Override again
    makeSound(): string {
        return `${this.name} yips softly`;
    }

    // New method
    chew(): string {
        return `${this.name} is chewing everything`;
    }

    // Override fetch para comportamiento específico de cachorro
    fetch(): string {
        return `${this.name} tries to fetch but gets distracted`;
    }
}

const puppy = new Puppy("Max", 0.5, "Labrador");
console.log(puppy.eat());        // From Animal
console.log(puppy.giveBirth());   // From Mammal
console.log(puppy.fetch());       // From Dog2 (ahora existe)
console.log(puppy.makeSound());   // Overridden in Puppy
console.log(puppy.chew());        // From Puppy

// ==============================================
// 3. CONSTRUCTOR CHAINING
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("CONSTRUCTOR CHAINING");
console.log("=".repeat(60));

class Vehicle {
    constructor(
        public make: string,
        public model: string,
        public year: number
    ) {
        console.log(`  Vehicle constructor: ${make} ${model}`);
    }

    getInfo(): string {
        return `${this.year} ${this.make} ${this.model}`;
    }
}

class Car extends Vehicle {
    constructor(
        make: string,
        model: string,
        year: number,
        public doors: number
    ) {
        super(make, model, year); // Must call super first
        console.log(`  Car constructor: ${doors} doors`);
    }

    getInfo(): string {
        return `${super.getInfo()} (${this.doors} doors)`;
    }
}

class ElectricCar extends Car {
    constructor(
        make: string,
        model: string,
        year: number,
        doors: number,
        public batteryRange: number
    ) {
        super(make, model, year, doors);
        console.log(`  ElectricCar constructor: ${batteryRange}km range`);
    }

    getInfo(): string {
        return `${super.getInfo()} - Electric, range: ${this.batteryRange}km`;
    }
}

const tesla = new ElectricCar("Tesla", "Model 3", 2024, 4, 500);
console.log(`\n${tesla.getInfo()}`);

// ==============================================
// 4. METHOD OVERRIDING AND SUPER
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("METHOD OVERRIDING AND SUPER");
console.log("=".repeat(60));

class Employee {
    constructor(
        public name: string,
        protected salary: number
    ) {}

    work(): string {
        return `${this.name} is working`;
    }

    getPaid(): string {
        return `${this.name} received $${this.salary}`;
    }

    calculateBonus(): number {
        return this.salary * 0.1;
    }
}

class Manager extends Employee {
    constructor(
        name: string,
        salary: number,
        public teamSize: number
    ) {
        super(name, salary);
    }

    // Override with super call
    work(): string {
        return `${super.work()} and managing a team of ${this.teamSize}`;
    }

    // Override with calculation
    calculateBonus(): number {
        return super.calculateBonus() + this.teamSize * 1000;
    }

    // New method
    conductMeeting(): string {
        return `${this.name} is conducting a team meeting`;
    }
}

class Director extends Manager {
    constructor(
        name: string,
        salary: number,
        teamSize: number,
        public department: string
    ) {
        super(name, salary, teamSize);
    }

    work(): string {
        return `${super.work()} and overseeing ${this.department} department`;
    }

    calculateBonus(): number {
        return super.calculateBonus() * 2;
    }
}

const emp = new Employee("Alice", 50000);
const mgr = new Manager("Bob", 70000, 5);
const dir = new Director("Charlie", 100000, 10, "Engineering");

console.log(emp.work());
console.log(`  Bonus: $${emp.calculateBonus()}`);

console.log(`\n${mgr.work()}`);
console.log(`  Bonus: $${mgr.calculateBonus()}`);
console.log(mgr.conductMeeting());

console.log(`\n${dir.work()}`);
console.log(`  Bonus: $${dir.calculateBonus()}`);

// ==============================================
// 5. PROTECTED MEMBERS IN INHERITANCE
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PROTECTED MEMBERS IN INHERITANCE");
console.log("=".repeat(60));

class Account {
    protected balance: number = 0;
    private transactionCount: number = 0;

    constructor(public owner: string, initialBalance: number) {
        this.balance = initialBalance;
        this.logTransaction("Account opened");
    }

    protected logTransaction(type: string): void {
        this.transactionCount++;
        console.log(`  [${this.transactionCount}] ${type}: $${this.balance}`);
    }

    public deposit(amount: number): void {
        this.balance += amount;
        this.logTransaction(`Deposited $${amount}`);
    }

    public getBalance(): number {
        return this.balance;
    }
}

class SavingsAccount extends Account {
    private interestRate: number = 0.02;

    constructor(owner: string, initialBalance: number) {
        super(owner, initialBalance);
    }

    public addInterest(): void {
        const interest = this.balance * this.interestRate;
        this.balance += interest; // Can access protected balance
        this.logTransaction(`Interest added $${interest.toFixed(2)}`); // Can call protected method
    }

    public withdraw(amount: number): boolean {
        if (amount > this.balance) return false;
        this.balance -= amount; // Can access protected balance
        this.logTransaction(`Withdrew $${amount}`);
        return true;
    }
}

class CheckingAccount extends Account {
    private overdraftLimit: number = 500;

    public withdraw(amount: number): boolean {
        if (amount > this.balance + this.overdraftLimit) return false;
        this.balance -= amount; // Can access protected balance
        this.logTransaction(`Withdrew $${amount}`);
        return true;
    }
}

const savings = new SavingsAccount("Alice", 1000);
savings.deposit(500);
savings.addInterest();
savings.withdraw(200);
console.log(`Savings balance: $${savings.getBalance()}`);

const checking = new CheckingAccount("Bob", 500);
checking.withdraw(800); // Uses overdraft
console.log(`Checking balance: $${checking.getBalance()}`);

// ==============================================
// 6. INSTANCEOF OPERATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("INSTANCEOF OPERATOR");
console.log("=".repeat(60));

const animals: Animal[] = [
    new Dog("Rex", 3, "Labrador"),
    new Mammal("Whale", 10, false),
    new Puppy("Max", 0.5, "Beagle")
];

animals.forEach(animal => {
    if (animal instanceof Puppy) {
        console.log(`${animal.name} is a puppy - ${animal.chew()}`);
    } else if (animal instanceof Dog) {
        console.log(`${animal.name} is a dog - ${animal.fetch()}`);
    } else if (animal instanceof Mammal) {
        console.log(`${animal.name} is a mammal - ${animal.giveBirth()}`);
    } else {
        console.log(`${animal.name} is an animal - ${animal.eat()}`);
    }
});

// ==============================================
// 7. SEALED CLASS PATTERN (using private constructor)
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("SEALED CLASS PATTERN");
console.log("=".repeat(60));

class HttpStatus {
    private constructor(
        public readonly code: number,
        public readonly message: string
    ) {}

    static readonly OK = new HttpStatus(200, "OK");
    static readonly NOT_FOUND = new HttpStatus(404, "Not Found");
    static readonly SERVER_ERROR = new HttpStatus(500, "Internal Server Error");

    toString(): string {
        return `${this.code}: ${this.message}`;
    }
}

console.log(HttpStatus.OK.toString());
console.log(HttpStatus.NOT_FOUND.toString());

// Cannot create new instances
// const custom = new HttpStatus(418, "I'm a teapot"); // Error: private constructor

export {};