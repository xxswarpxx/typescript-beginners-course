/**
 * Module 04: Classes and OOP
 * Example 2: Access Modifiers (public, private, protected)
 */

// ==============================================
// 1. PUBLIC MEMBERS (default)
// ==============================================

console.log("=".repeat(60));
console.log("PUBLIC MEMBERS");
console.log("=".repeat(60));

class PublicExample {
    // Explicitly public
    public name: string;
    
    // Implicitly public (default)
    age: number;
    
    // Public method
    public greet(): string {
        return `Hello, I'm ${this.name}`;
    }

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

const pub = new PublicExample("Alice", 25);
console.log(`Name (public): ${pub.name}`);      // OK
console.log(`Age (public): ${pub.age}`);        // OK
console.log(pub.greet());                       // OK

// ==============================================
// 2. PRIVATE MEMBERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PRIVATE MEMBERS");
console.log("=".repeat(60));

class PrivateExample {
    private ssn: string;
    private salary: number;
    public name: string;

    constructor(name: string, ssn: string, salary: number) {
        this.name = name;
        this.ssn = ssn;
        this.salary = salary;
    }

    // Public method accessing private members
    public getEmployeeInfo(): string {
        // Can access private members inside class
        const maskedSSN = "***-**-" + this.ssn.slice(-4);
        return `${this.name} - SSN: ${maskedSSN}, Salary: $${this.salary}`;
    }

    private calculateTax(): number {
        return this.salary * 0.3;
    }

    public getTaxAmount(): number {
        // Can call private method
        return this.calculateTax();
    }
}

const emp = new PrivateExample("Bob", "123-45-6789", 50000);
console.log(emp.getEmployeeInfo());  // OK
console.log(`Tax: $${emp.getTaxAmount()}`);

// These would cause errors:
// console.log(emp.ssn);      // Error: Property 'ssn' is private
// console.log(emp.salary);   // Error: Property 'salary' is private
// emp.calculateTax();        // Error: Method 'calculateTax' is private

// ==============================================
// 3. PROTECTED MEMBERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PROTECTED MEMBERS");
console.log("=".repeat(60));

class ProtectedExample {
    protected id: number;
    protected role: string;
    public name: string;

    constructor(name: string, id: number, role: string) {
        this.name = name;
        this.id = id;
        this.role = role;
    }

    protected getProtectedInfo(): string {
        return `ID: ${this.id}, Role: ${this.role}`;
    }

    public display(): string {
        return `${this.name} - ${this.getProtectedInfo()}`;
    }
}

class SubClass extends ProtectedExample {
    private department: string;

    constructor(name: string, id: number, role: string, department: string) {
        super(name, id, role);
        this.department = department;
    }

    public getFullInfo(): string {
        // Can access protected members from parent
        return `${this.name} (${this.department}) - ${this.getProtectedInfo()}`;
    }

    public updateRole(newRole: string): void {
        // Can modify protected property
        this.role = newRole;
    }
}

const parent = new ProtectedExample("Charlie", 1, "user");
console.log(parent.display());  // OK
// console.log(parent.id);      // Error: Property 'id' is protected
// console.log(parent.role);    // Error: Property 'role' is protected
// parent.getProtectedInfo();   // Error: Method 'getProtectedInfo' is protected

const child = new SubClass("Diana", 2, "editor", "IT");
console.log(child.getFullInfo());  // OK
child.updateRole("admin");
console.log(child.getFullInfo());  // Updated role

// ==============================================
// 4. READONLY MODIFIER
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("READONLY MODIFIER");
console.log("=".repeat(60));

class ReadonlyExample {
    readonly id: number;
    readonly createdAt: Date;
    public name: string;
    private readonly secret: string;

    constructor(id: number, name: string, secret: string) {
        this.id = id;
        this.name = name;
        this.secret = secret;
        this.createdAt = new Date();
    }

    public getSecret(): string {
        // Can access readonly inside class
        return `Secret: ${this.secret}`;
    }
}

const read = new ReadonlyExample(1, "Eve", "top-secret");
console.log(`ID: ${read.id}`);
console.log(`Created: ${read.createdAt}`);
console.log(read.getSecret());

// These would cause errors:
// read.id = 2;           // Error: Cannot assign to 'id' because it is read-only
// read.createdAt = new Date(); // Error: Cannot assign to 'createdAt' because it is read-only
// console.log(read.secret); // Error: Property 'secret' is private

// ==============================================
// 5. COMBINING MODIFIERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("COMBINING MODIFIERS");
console.log("=".repeat(60));

class Employee {
    // Can combine modifiers
    private readonly ssn: string;
    protected readonly employeeId: string;
    public name: string;
    private salary: number;

    constructor(name: string, ssn: string, salary: number) {
        this.name = name;
        this.ssn = ssn;
        this.employeeId = `EMP-${Math.floor(Math.random() * 1000)}`;
        this.salary = salary;
    }

    public getInfo(): string {
        return `${this.name} (${this.employeeId})`;
    }

    protected getSalaryInfo(): string {
        return `Salary: $${this.salary}`;
    }

    // Método para demostrar el uso de ssn
    public getMaskedSSN(): string {
        // Usamos ssn para crear un SSN enmascarado
        const lastFour = this.ssn.slice(-4);
        return `***-**-${lastFour}`;
    }
}

class Manager extends Employee {
    private teamSize: number;

    constructor(name: string, ssn: string, salary: number, teamSize: number) {
        super(name, ssn, salary);
        this.teamSize = teamSize;
    }

    public getFullInfo(): string {
        // Can access protected readonly
        return `${super.getInfo()} - Team: ${this.teamSize}, ${this.getSalaryInfo()}`;
    }

    public getManagerDetails(): string {
        // También podemos acceder al SSN a través del método de la clase padre
        return `${this.getInfo()} - SSN: ${this.getMaskedSSN()}`;
    }
}

const manager = new Manager("Frank", "987-65-4321", 80000, 5);
console.log(manager.getFullInfo());
console.log(manager.getManagerDetails()); // Demostramos el uso de ssn

// ==============================================
// 6. DEMONSTRATING ACCESS LEVELS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("ACCESS LEVELS DEMONSTRATION");
console.log("=".repeat(60));

class AccessDemo {
    public publicField: string = "public";
    private privateField: string = "private";
    protected protectedField: string = "protected";
    readonly readonlyField: string = "readonly";

    public demonstrateAccess(): void {
        console.log("  Inside the class:");
        console.log(`    publicField: ${this.publicField}`);       // OK
        console.log(`    privateField: ${this.privateField}`);     // OK
        console.log(`    protectedField: ${this.protectedField}`); // OK
        console.log(`    readonlyField: ${this.readonlyField}`);   // OK
        // this.readonlyField = "new"; // Error: readonly
    }
}

class SubAccessDemo extends AccessDemo {
    public demonstrateFromSubclass(): void {
        console.log("  Inside subclass:");
        console.log(`    publicField: ${this.publicField}`);       // OK
        // console.log(this.privateField); // Error: private
        console.log(`    protectedField: ${this.protectedField}`); // OK
        console.log(`    readonlyField: ${this.readonlyField}`);   // OK
    }
}

const demo = new AccessDemo();
const subDemo = new SubAccessDemo();

demo.demonstrateAccess();
console.log("\n  From outside:");
console.log(`    publicField: ${demo.publicField}`);     // OK
// console.log(demo.privateField);   // Error: private
// console.log(demo.protectedField); // Error: protected
console.log(`    readonlyField: ${demo.readonlyField}`); // OK

subDemo.demonstrateFromSubclass();

export {};