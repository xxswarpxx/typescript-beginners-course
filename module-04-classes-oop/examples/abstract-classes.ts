/**
 * Module 04: Classes and OOP
 * Example 3: Abstract Classes
 */

// ==============================================
// 1. BASIC ABSTRACT CLASS
// ==============================================

console.log("=".repeat(60));
console.log("BASIC ABSTRACT CLASS");
console.log("=".repeat(60));

abstract class Shape {
    constructor(public color: string) {}

    // Abstract method - must be implemented by derived classes
    abstract getArea(): number;

    // Abstract method with no implementation
    abstract getPerimeter(): number;

    // Concrete method - can have implementation
    displayInfo(): void {
        console.log(`  ${this.color} ${this.constructor.name}`);
        console.log(`    Area: ${this.getArea().toFixed(2)}`);
        console.log(`    Perimeter: ${this.getPerimeter().toFixed(2)}`);
    }

    // Concrete method with implementation
    describe(): string {
        return `A ${this.color} shape with area ${this.getArea().toFixed(2)}`;
    }
}

// Cannot instantiate abstract class
// const shape = new Shape("red"); // Error: Cannot create an instance of an abstract class

// ==============================================
// 2. CONCRETE CLASSES IMPLEMENTING ABSTRACT CLASS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("IMPLEMENTING ABSTRACT CLASSES");
console.log("=".repeat(60));

class Circle extends Shape {
    constructor(color: string, public radius: number) {
        super(color);
    }

    // Must implement abstract methods
    getArea(): number {
        return Math.PI * this.radius ** 2;
    }

    getPerimeter(): number {
        return 2 * Math.PI * this.radius;
    }

    // Can add own methods
    getDiameter(): number {
        return 2 * this.radius;
    }
}

class Rectangle extends Shape {
    constructor(
        color: string,
        public width: number,
        public height: number
    ) {
        super(color);
    }

    getArea(): number {
        return this.width * this.height;
    }

    getPerimeter(): number {
        return 2 * (this.width + this.height);
    }

    get isSquare(): boolean {
        return this.width === this.height;
    }
}

class Triangle extends Shape {
    constructor(
        color: string,
        public sideA: number,
        public sideB: number,
        public sideC: number
    ) {
        super(color);
        this.validateTriangle();
    }

    private validateTriangle(): void {
        if (this.sideA + this.sideB <= this.sideC ||
            this.sideA + this.sideC <= this.sideB ||
            this.sideB + this.sideC <= this.sideA) {
            throw new Error("Invalid triangle sides");
        }
    }

    getArea(): number {
        // Heron's formula
        const s = (this.sideA + this.sideB + this.sideC) / 2;
        return Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
    }

    getPerimeter(): number {
        return this.sideA + this.sideB + this.sideC;
    }
}

// Create instances
const circle = new Circle("red", 5);
const rectangle = new Rectangle("blue", 4, 6);
const triangle = new Triangle("green", 3, 4, 5);

// Use abstract class methods
circle.displayInfo();
rectangle.displayInfo();
triangle.displayInfo();

console.log(`\n${circle.describe()}`);
console.log(`Circle diameter: ${circle.getDiameter()}`);
console.log(`Rectangle is square? ${rectangle.isSquare}`);

// ==============================================
// 3. ABSTRACT CLASS WITH COMPLEX METHODS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("ABSTRACT CLASS WITH COMPLEX METHODS");
console.log("=".repeat(60));

abstract class Vehicle {
    constructor(
        public make: string,
        public model: string,
        public year: number
    ) {}

    // Abstract methods
    abstract start(): string;
    abstract getMaxSpeed(): number;

    // Concrete methods
    getInfo(): string {
        return `${this.year} ${this.make} ${this.model}`;
    }

    stop(): string {
        return `${this.getInfo()} is stopping`;
    }

    // Template method pattern
    travel(distance: number): string {
        const maxSpeed = this.getMaxSpeed();
        const time = distance / maxSpeed;
        const hours = Math.floor(time);
        const minutes = Math.round((time - hours) * 60);
        
        return `${this.start()} Traveling ${distance}km at max speed ${maxSpeed}km/h. ` +
               `Estimated time: ${hours}h ${minutes}m. ${this.stop()}`;
    }
}

class Car extends Vehicle {
    constructor(
        make: string,
        model: string,
        year: number,
        private doors: number,
        private isElectric: boolean
    ) {
        super(make, model, year);
    }

    start(): string {
        const sound = this.isElectric ? "silently whirrs to life" : "engine roars";
        return `The ${this.getInfo()} ${sound}`;
    }

    getMaxSpeed(): number {
        return this.isElectric ? 200 : 220;
    }

    getDoors(): number {
        return this.doors;
    }

    getCarType(): string {
        return this.isElectric ? "Electric" : "Gasoline";
    }

    honk(): string {
        return "Beep beep!";
    }

    displayCarInfo(): void {
        console.log(`  Car: ${this.getInfo()}`);
        console.log(`  Type: ${this.getCarType()}`);
        console.log(`  Doors: ${this.getDoors()}`);
        console.log(`  Max Speed: ${this.getMaxSpeed()} km/h`);
    }
}

class Motorcycle extends Vehicle {
    constructor(
        make: string,
        model: string,
        year: number,
        private engineSize: number
    ) {
        super(make, model, year);
    }

    start(): string {
        return `The ${this.getInfo()} with ${this.engineSize}cc engine rumbles to life`;
    }

    getMaxSpeed(): number {
        return this.engineSize > 600 ? 250 : 180;
    }

    getEngineSize(): number {
        return this.engineSize;
    }

    wheelie(): string {
        if (this.engineSize > 600) {
            return "Popping a wheelie!";
        }
        return "Engine too small for wheelie";
    }

    displayBikeInfo(): void {
        console.log(`  Motorcycle: ${this.getInfo()}`);
        console.log(`  Engine: ${this.getEngineSize()}cc`);
        console.log(`  Max Speed: ${this.getMaxSpeed()} km/h`);
    }
}

const car = new Car("Tesla", "Model 3", 2024, 4, true);
const bike = new Motorcycle("Harley", "Sportster", 2023, 883);

console.log(car.travel(300));
console.log(bike.travel(150));

console.log("\nCar details:");
car.displayCarInfo();
console.log(`  Car honks: ${car.honk()}`);

console.log("\nMotorcycle details:");
bike.displayBikeInfo();
console.log(`  Bike wheelie: ${bike.wheelie()}`);

// ==============================================
// 4. ABSTRACT CLASS WITH PROTECTED MEMBERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("ABSTRACT CLASS WITH PROTECTED MEMBERS");
console.log("=".repeat(60));

abstract class Employee {
    protected abstract baseSalary: number;
    protected abstract bonus: number;

    constructor(
        public name: string,
        public id: number
    ) {}

    // Protected method
    protected calculateBasePay(): number {
        return this.baseSalary;
    }

    protected calculateBonus(): number {
        return this.bonus;
    }

    // Public template method
    calculateTotalCompensation(): number {
        return this.calculateBasePay() + this.calculateBonus();
    }

    // Abstract methods
    abstract getRole(): string;
    abstract getResponsibilities(): string[];

    // Concrete method using abstract methods
    getJobDescription(): string {
        return `${this.name} (${this.getRole()}) - ` +
               `Responsibilities: ${this.getResponsibilities().join(", ")}`;
    }
}

class Developer extends Employee {
    protected baseSalary = 80000;
    protected bonus = 10000;
    private skills: string[];

    constructor(name: string, id: number, skills: string[]) {
        super(name, id);
        this.skills = skills;
    }

    getRole(): string {
        return "Developer";
    }

    getResponsibilities(): string[] {
        return ["Write code", "Fix bugs", "Code reviews", ...this.skills.map(s => `Expert in ${s}`)];
    }

    getSkills(): string[] {
        return [...this.skills];
    }
}

class Manager extends Employee {
    protected baseSalary = 100000;
    protected bonus = 20000;
    private teamSize: number;

    constructor(name: string, id: number, teamSize: number) {
        super(name, id);
        this.teamSize = teamSize;
    }

    getRole(): string {
        return "Manager";
    }

    getResponsibilities(): string[] {
        return [
            "Lead team",
            "Project planning",
            "Performance reviews",
            `Manage ${this.teamSize} people`
        ];
    }

    getTeamSize(): number {
        return this.teamSize;
    }
}

const dev = new Developer("Alice", 1, ["TypeScript", "React"]);
const mgr = new Manager("Bob", 2, 5);

console.log(dev.getJobDescription());
console.log(`  Total comp: $${dev.calculateTotalCompensation()}`);
console.log(`  Skills: ${dev.getSkills().join(", ")}`);

console.log(`\n${mgr.getJobDescription()}`);
console.log(`  Total comp: $${mgr.calculateTotalCompensation()}`);
console.log(`  Team size: ${mgr.getTeamSize()}`);

// ==============================================
// 5. ABSTRACT CLASS VS INTERFACE
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("ABSTRACT CLASS VS INTERFACE");
console.log("=".repeat(60));

// Interface (only defines shape, no implementation)
interface Flyable {
    fly(): string;
    land(): string;
}

// Abstract class (can have implementation)
abstract class Bird {
    constructor(public name: string) {}

    abstract makeSound(): string;

    eat(): string {
        return `${this.name} is eating`;
    }

    sleep(): string {
        return `${this.name} is sleeping`;
    }
}

// Combining abstract class and interface
class Eagle extends Bird implements Flyable {
    fly(): string {
        return `${this.name} soars through the sky`;
    }

    land(): string {
        return `${this.name} lands gracefully`;
    }

    makeSound(): string {
        return "Screech!";
    }

    hunt(): string {
        return `${this.name} is hunting`;
    }
}

class Penguin extends Bird {
    makeSound(): string {
        return "Honk!";
    }

    // Penguins can't fly, so don't implement Flyable
    swim(): string {
        return `${this.name} is swimming`;
    }
}

const eagle = new Eagle("Eddie");
const penguin = new Penguin("Penny");

console.log(eagle.fly());
console.log(eagle.makeSound());
console.log(eagle.hunt());

console.log(`\n${penguin.eat()}`);
console.log(penguin.swim());
console.log(penguin.makeSound());

export {};