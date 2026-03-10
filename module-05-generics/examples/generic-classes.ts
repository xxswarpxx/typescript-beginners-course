/**
 * Module 05: Generics
 * Example 3: Generic Classes
 */

// ==============================================
// 1. BASIC GENERIC CLASS
// ==============================================

console.log("=".repeat(60));
console.log("BASIC GENERIC CLASS");
console.log("=".repeat(60));

class Container<T> {
    private content: T;

    constructor(content: T) {
        this.content = content;
    }

    get(): T {
        return this.content;
    }

    set(content: T): void {
        this.content = content;
    }

    getType(): string {
        return typeof this.content;
    }
}

const numberContainer = new Container<number>(42);
const stringContainer = new Container<string>("hello");
const booleanContainer = new Container<boolean>(true);

console.log(`numberContainer: ${numberContainer.get()} (${numberContainer.getType()})`);
console.log(`stringContainer: ${stringContainer.get()} (${stringContainer.getType()})`);
console.log(`booleanContainer: ${booleanContainer.get()} (${booleanContainer.getType()})`);

// ==============================================
// 2. GENERIC STACK CLASS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC STACK CLASS");
console.log("=".repeat(60));

class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
        console.log(`  Pushed: ${item}`);
    }

    pop(): T | undefined {
        const item = this.items.pop();
        console.log(`  Popped: ${item}`);
        return item;
    }

    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    display(): void {
        console.log(`  Stack: [${this.items.join(", ")}]`);
    }
}

const numStack = new Stack<number>();
numStack.push(1);
numStack.push(2);
numStack.push(3);
numStack.display();
console.log(`  Peek: ${numStack.peek()}`);
numStack.pop();
numStack.display();

const strStack = new Stack<string>();
strStack.push("a");
strStack.push("b");
strStack.push("c");
strStack.display();

// ==============================================
// 3. GENERIC QUEUE CLASS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC QUEUE CLASS");
console.log("=".repeat(60));

class Queue<T> {
    private items: T[] = [];

    enqueue(item: T): void {
        this.items.push(item);
        console.log(`  Enqueued: ${item}`);
    }

    dequeue(): T | undefined {
        const item = this.items.shift();
        console.log(`  Dequeued: ${item}`);
        return item;
    }

    front(): T | undefined {
        return this.items[0];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    display(): void {
        console.log(`  Queue: [${this.items.join(" <- ")}]`);
    }
}

const numQueue = new Queue<number>();
numQueue.enqueue(1);
numQueue.enqueue(2);
numQueue.enqueue(3);
numQueue.display();
console.log(`  Front: ${numQueue.front()}`);
numQueue.dequeue();
numQueue.display();

// ==============================================
// 4. GENERIC KEY-VALUE STORE
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC KEY-VALUE STORE");
console.log("=".repeat(60));

class KeyValueStore<K, V> {
    private store: Map<K, V> = new Map();

    set(key: K, value: V): void {
        this.store.set(key, value);
        console.log(`  Stored: ${key} = ${value}`);
    }

    get(key: K): V | undefined {
        return this.store.get(key);
    }

    has(key: K): boolean {
        return this.store.has(key);
    }

    delete(key: K): boolean {
        return this.store.delete(key);
    }

    size(): number {
        return this.store.size;
    }

    keys(): K[] {
        return Array.from(this.store.keys());
    }

    values(): V[] {
        return Array.from(this.store.values());
    }

    entries(): [K, V][] {
        return Array.from(this.store.entries());
    }
}

const store = new KeyValueStore<string, number>();
store.set("age", 25);
store.set("score", 100);
store.set("count", 42);

console.log(`\nGet "age": ${store.get("age")}`);
console.log(`Has "name": ${store.has("name")}`);
console.log(`Keys:`, store.keys());
console.log(`Values:`, store.values());

// ==============================================
// 5. GENERIC REPOSITORY CLASS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC REPOSITORY CLASS");
console.log("=".repeat(60));

interface Entity {
    id: number;
}

class Repository<T extends Entity> {
    private items: Map<number, T> = new Map();

    add(item: T): void {
        this.items.set(item.id, item);
        console.log(`  Added: ${JSON.stringify(item)}`);
    }

    get(id: number): T | undefined {
        return this.items.get(id);
    }

    update(item: T): boolean {
        if (!this.items.has(item.id)) return false;
        this.items.set(item.id, item);
        return true;
    }

    delete(id: number): boolean {
        return this.items.delete(id);
    }

    getAll(): T[] {
        return Array.from(this.items.values());
    }

    find(predicate: (item: T) => boolean): T[] {
        return this.getAll().filter(predicate);
    }

    count(): number {
        return this.items.size;
    }
}

interface User extends Entity {
    name: string;
    email: string;
}

const userRepo = new Repository<User>();
userRepo.add({ id: 1, name: "Alice", email: "alice@email.com" });
userRepo.add({ id: 2, name: "Bob", email: "bob@email.com" });

console.log(`\nAll users:`, userRepo.getAll());
console.log(`Get user 1:`, userRepo.get(1));
console.log(`Update user 1:`, userRepo.update({ id: 1, name: "Alice Smith", email: "alice@email.com" }));
console.log(`After update:`, userRepo.get(1));

// ==============================================
// 6. GENERIC CACHE CLASS WITH TTL
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC CACHE CLASS WITH TTL");
console.log("=".repeat(60));

interface CacheEntry<T> {
    value: T;
    expiresAt: number;
}

class Cache<K, V> {
    private cache: Map<K, CacheEntry<V>> = new Map();

    constructor(private defaultTTL: number = 60000) {} // Default 1 minute

    set(key: K, value: V, ttl?: number): void {
        const expiresAt = Date.now() + (ttl || this.defaultTTL);
        this.cache.set(key, { value, expiresAt });
        console.log(`  Cached: ${key} = ${value}`);
    }

    get(key: K): V | undefined {
        const entry = this.cache.get(key);
        
        if (!entry) {
            console.log(`  Cache miss: ${key}`);
            return undefined;
        }

        if (Date.now() > entry.expiresAt) {
            this.cache.delete(key);
            console.log(`  Cache expired: ${key}`);
            return undefined;
        }

        console.log(`  Cache hit: ${key} = ${entry.value}`);
        return entry.value;
    }

    has(key: K): boolean {
        const entry = this.cache.get(key);
        if (!entry) return false;
        if (Date.now() > entry.expiresAt) {
            this.cache.delete(key);
            return false;
        }
        return true;
    }

    delete(key: K): boolean {
        return this.cache.delete(key);
    }

    clear(): void {
        this.cache.clear();
        console.log(`  Cache cleared`);
    }

    size(): number {
        return this.cache.size;
    }
}

const cache = new Cache<string, number>(2000); // 2 seconds TTL
cache.set("age", 25);
cache.set("score", 100);

console.log(`\nget("age"): ${cache.get("age")}`);
console.log(`get("score"): ${cache.get("score")}`);
console.log(`has("age"): ${cache.has("age")}`);

console.log(`\nWaiting 3 seconds...`);
setTimeout(() => {
    console.log(`get("age") after TTL: ${cache.get("age")}`);
    console.log(`has("age") after TTL: ${cache.has("age")}`);
}, 3000);

// ==============================================
// 7. GENERIC PRIORITY QUEUE
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("GENERIC PRIORITY QUEUE");
console.log("=".repeat(60));

class PriorityQueue<T> {
    private items: { item: T; priority: number }[] = [];

    enqueue(item: T, priority: number): void {
        this.items.push({ item, priority });
        this.items.sort((a, b) => b.priority - a.priority);
        console.log(`  Enqueued: ${item} (priority: ${priority})`);
    }

    dequeue(): T | undefined {
        const item = this.items.shift();
        return item?.item;
    }

    peek(): T | undefined {
        return this.items[0]?.item;
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    display(): void {
        console.log(`  Queue:`, this.items.map(i => `${i.item}(${i.priority})`));
    }
}

const priorityQueue = new PriorityQueue<string>();
priorityQueue.enqueue("Low", 1);
priorityQueue.enqueue("High", 3);
priorityQueue.enqueue("Medium", 2);
priorityQueue.display();
console.log(`  Dequeued: ${priorityQueue.dequeue()}`);
console.log(`  Peek: ${priorityQueue.peek()}`);

export {};