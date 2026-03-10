/**
 * Module 05: Generics
 * Example 2: Generic Interfaces
 */

// ==============================================
// 1. BASIC GENERIC INTERFACE
// ==============================================

console.log("=".repeat(60));
console.log("BASIC GENERIC INTERFACE");
console.log("=".repeat(60));

interface Box<T> {
    value: T;
    getValue(): T;
    setValue(value: T): void;
}

// Implementation for number
class NumberBox implements Box<number> {
    private content: number;

    constructor(value: number) {
        this.content = value;
    }

    get value(): number {
        return this.content;
    }

    set value(value: number) {
        this.content = value;
    }

    getValue(): number {
        return this.content;
    }

    setValue(value: number): void {
        this.content = value;
    }
}

// Implementation for string
class StringBox implements Box<string> {
    private content: string;

    constructor(value: string) {
        this.content = value;
    }

    get value(): string {
        return this.content;
    }

    set value(value: string) {
        this.content = value;
    }

    getValue(): string {
        return this.content;
    }

    setValue(value: string): void {
        this.content = value;
    }
}

const numBox = new NumberBox(42);
const strBox = new StringBox("hello");

console.log(`NumberBox: ${numBox.getValue()}`);
console.log(`StringBox: ${strBox.getValue()}`);

numBox.setValue(100);
console.log(`NumberBox after set: ${numBox.getValue()}`);


// ==============================================
// 2. GENERIC INTERFACE WITH MULTIPLE PARAMETERS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE TYPE PARAMETERS");
console.log("=".repeat(60));

interface Pair<T, U> {
    first: T;
    second: U;
    getFirst(): T;
    getSecond(): U;
    setFirst(value: T): void;
    setSecond(value: U): void;
    swap(): Pair<U, T>;
}

class SimplePair<T, U> implements Pair<T, U> {
    constructor(
        public first: T,
        public second: U
    ) {}

    getFirst(): T {
        return this.first;
    }

    getSecond(): U {
        return this.second;
    }

    setFirst(value: T): void {
        this.first = value;
    }

    setSecond(value: U): void {
        this.second = value;
    }

    swap(): Pair<U, T> {
        return new SimplePair(this.second, this.first);
    }
}

const pair1 = new SimplePair<number, string>(1, "one");
console.log(`Pair: (${pair1.first}, ${pair1.second})`);

const pair2 = pair1.swap();
console.log(`Swapped: (${pair2.first}, ${pair2.second})`);


// ==============================================
// 3. GENERIC INTERFACE WITH METHODS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC INTERFACE WITH METHODS");
console.log("=".repeat(60));

interface Repository<T> {
    find(id: number): T | undefined;
    findAll(): T[];
    create(item: T): T;
    update(id: number, item: T): boolean;
    delete(id: number): boolean;
    count(): number;
}

interface User {
    id: number;
    name: string;
    email: string;
}

class UserRepository implements Repository<User> {
    private users: Map<number, User> = new Map();

    find(id: number): User | undefined {
        return this.users.get(id);
    }

    findAll(): User[] {
        return Array.from(this.users.values());
    }

    create(item: User): User {
        this.users.set(item.id, item);
        return item;
    }

    update(id: number, item: User): boolean {
        if (!this.users.has(id)) return false;
        this.users.set(id, item);
        return true;
    }

    delete(id: number): boolean {
        return this.users.delete(id);
    }

    count(): number {
        return this.users.size;
    }
}

const userRepo = new UserRepository();

userRepo.create({ id: 1, name: "Alice", email: "alice@email.com" });
userRepo.create({ id: 2, name: "Bob", email: "bob@email.com" });

console.log(`All users:`, userRepo.findAll());
console.log(`Find user 1:`, userRepo.find(1));
console.log(`Total users: ${userRepo.count()}`);


// ==============================================
// 4. GENERIC INTERFACE WITH CONSTRAINTS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC INTERFACE WITH CONSTRAINTS");
console.log("=".repeat(60));

interface Identifiable {
    id: number;
}

interface Repository2<T extends Identifiable> {
    find(id: number): T | undefined;
    save(item: T): T;
    delete(id: number): boolean;
}

class InMemoryRepository<T extends Identifiable> implements Repository2<T> {

    private items: Map<number, T> = new Map();

    find(id: number): T | undefined {
        return this.items.get(id);
    }

    save(item: T): T {
        this.items.set(item.id, item);
        return item;
    }

    delete(id: number): boolean {
        return this.items.delete(id);
    }

    getAll(): T[] {
        return Array.from(this.items.values());
    }
}

interface Product extends Identifiable {
    name: string;
    price: number;
}

const productRepo = new InMemoryRepository<Product>();

productRepo.save({ id: 1, name: "Laptop", price: 999.99 });
productRepo.save({ id: 2, name: "Mouse", price: 29.99 });

console.log(`Product 1:`, productRepo.find(1));
console.log(`All products:`, productRepo.getAll());


// ==============================================
// 5. GENERIC INTERFACE WITH INDEX SIGNATURE
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC INTERFACE WITH INDEX SIGNATURE");
console.log("=".repeat(60));

interface Dictionary<T> {
    getKeys(): string[];
    getValues(): T[];
    size(): number;
}

class MapDictionary<T> implements Dictionary<T> {

    private data: Map<string, T> = new Map();

    constructor() {
        return new Proxy(this, {

            get: (target, prop: string) => {
                if (prop in target) {
                    return (target as any)[prop];
                }
                return target.data.get(prop);
            },

            set: (target, prop: string, value: T) => {
                if (prop in target) {
                    (target as any)[prop] = value;
                } else {
                    target.data.set(prop, value);
                }
                return true;
            }

        }) as any;
    }

    getKeys(): string[] {
        return Array.from(this.data.keys());
    }

    getValues(): T[] {
        return Array.from(this.data.values());
    }

    size(): number {
        return this.data.size;
    }
}

const dict = new MapDictionary<number>() as any;

dict["age"] = 25;
dict["score"] = 100;
dict["count"] = 42;

console.log(`dict["age"]: ${dict["age"]}`);
console.log(`Keys:`, dict.getKeys());
console.log(`Values:`, dict.getValues());
console.log(`Size: ${dict.size()}`);


// ==============================================
// 6. GENERIC INTERFACE EXTENDING
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC INTERFACE EXTENDING");
console.log("=".repeat(60));

interface Comparable<T> {
    compareTo(other: T): number;
}

interface Serializable<T> {
    serialize(): string;
    deserialize(data: string): T;
}

interface DataModel<T> extends Comparable<T>, Serializable<T> {
    id: number;
    createdAt: Date;
}

class Person implements DataModel<Person> {

    constructor(
        public id: number,
        public name: string,
        public age: number,
        public createdAt: Date = new Date()
    ) {}

    compareTo(other: Person): number {
        return this.age - other.age;
    }

    serialize(): string {
        return JSON.stringify({
            id: this.id,
            name: this.name,
            age: this.age,
            createdAt: this.createdAt
        });
    }

    deserialize(data: string): Person {
        const obj = JSON.parse(data);
        return new Person(
            obj.id,
            obj.name,
            obj.age,
            new Date(obj.createdAt)
        );
    }
}

const person1 = new Person(1, "Alice", 25);
const person2 = new Person(2, "Bob", 30);

console.log(`person1 < person2: ${person1.compareTo(person2) < 0}`);
console.log(`Serialized: ${person1.serialize()}`);


// ==============================================
// 7. GENERIC INTERFACE FOR FUNCTIONS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC INTERFACE FOR FUNCTIONS");
console.log("=".repeat(60));

interface Mapper<T, U> {
    (item: T): U;
    description?: string;
}

const doubleMapper: Mapper<number, number> = (x) => x * 2;
doubleMapper.description = "Doubles a number";

const toStringMapper: Mapper<number, string> = (x) => `Value: ${x}`;
toStringMapper.description = "Converts number to string";

console.log(`doubleMapper(5): ${doubleMapper(5)} (${doubleMapper.description})`);
console.log(`toStringMapper(42): ${toStringMapper(42)} (${toStringMapper.description})`);

export {};