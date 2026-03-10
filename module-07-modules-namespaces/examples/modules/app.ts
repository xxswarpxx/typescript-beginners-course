/**
 * Module 07: Modules and Namespaces
 * Example: Application Entry Point
 */

// ==============================================
// IMPORTS FROM MULTIPLE MODULES
// ==============================================

import { add, subtract, multiply, divide, AdvancedMath } from './math.js';
import { StringValidator, NumberValidator, StringRules, NumberRules } from './validation.js';
import { User, Product, Order, createUser, createProduct, createOrder } from './models.js';
import { Logger, logger, LogLevel } from './logger.js';

// ==============================================
// USER SERVICE CLASS
// ==============================================

class UserService {
    private users: Map<number, User> = new Map();
    private userValidator: StringValidator;
    private ageValidator: NumberValidator;

    constructor() {
        this.userValidator = new StringValidator(
            StringRules.required(),
            StringRules.minLength(3),
            StringRules.maxLength(50)
        );

        this.ageValidator = new NumberValidator(
            NumberRules.required(),
            NumberRules.min(18),
            NumberRules.max(120),
            NumberRules.integer()
        );
    }

    createUser(name: string, email: string, age: number): User {
        // Validate inputs
        const nameValidation = this.userValidator.validate(name);
        const ageValidation = this.ageValidator.validate(age);

        if (!nameValidation.isValid) {
            throw new Error(`Invalid name: ${nameValidation.errors.join(', ')}`);
        }

        if (!ageValidation.isValid) {
            throw new Error(`Invalid age: ${ageValidation.errors.join(', ')}`);
        }

        // Create user
        const user = createUser(name, email, age);
        this.users.set(user.id, user);
        
        logger.log(LogLevel.INFO, `User created: ${user.name} (ID: ${user.id})`);
        
        return user;
    }

    getUser(id: number): User | undefined {
        return this.users.get(id);
    }

    getAllUsers(): User[] {
        return Array.from(this.users.values());
    }

    deleteUser(id: number): boolean {
        const deleted = this.users.delete(id);
        if (deleted) {
            logger.log(LogLevel.INFO, `User deleted: ID ${id}`);
        }
        return deleted;
    }
}

// ==============================================
// PRODUCT SERVICE CLASS
// ==============================================

class ProductService {
    private products: Map<number, Product> = new Map();

    createProduct(name: string, price: number, category: string): Product {
        const product = createProduct(name, price, category);
        this.products.set(product.id, product);
        
        logger.log(LogLevel.INFO, `Product created: ${product.name} (ID: ${product.id})`);
        
        return product;
    }

    getProduct(id: number): Product | undefined {
        return this.products.get(id);
    }

    getAllProducts(): Product[] {
        return Array.from(this.products.values());
    }

    getProductsByCategory(category: string): Product[] {
        return this.getAllProducts().filter(p => p.category === category);
    }

    updatePrice(id: number, newPrice: number): boolean {
        const product = this.products.get(id);
        if (!product) return false;

        product.price = newPrice;
        logger.log(LogLevel.INFO, `Product price updated: ${product.name} -> $${newPrice}`);
        return true;
    }
}

// ==============================================
// ORDER SERVICE CLASS
// ==============================================

class OrderService {
    private orders: Map<number, Order> = new Map();
    private userService: UserService;
    private productService: ProductService;

    constructor(userService: UserService, productService: ProductService) {
        this.userService = userService;
        this.productService = productService;
    }

    createOrder(userId: number, productIds: number[]): Order | null {
        // Validate user
        const user = this.userService.getUser(userId);
        if (!user) {
            logger.log(LogLevel.ERROR, `User not found: ${userId}`);
            return null;
        }

        // Validate products
        const products: Product[] = [];
        for (const productId of productIds) {
            const product = this.productService.getProduct(productId);
            if (!product) {
                logger.log(LogLevel.ERROR, `Product not found: ${productId}`);
                return null;
            }
            products.push(product);
        }

        // Calculate total
        const total = products.reduce((sum, p) => sum + p.price, 0);

        // Create order
        const order = createOrder(user, products, total);
        this.orders.set(order.id, order);

        logger.log(LogLevel.INFO, `Order created: #${order.id} for user ${user.name}`);
        logger.log(LogLevel.DEBUG, `Order total: $${total}`);

        return order;
    }

    getOrder(id: number): Order | undefined {
        return this.orders.get(id);
    }

    getOrdersByUser(userId: number): Order[] {
        return this.getAllOrders().filter(o => o.user.id === userId);
    }

    getAllOrders(): Order[] {
        return Array.from(this.orders.values());
    }

    getTotalRevenue(): number {
        return this.getAllOrders().reduce((sum, o) => sum + o.total, 0);
    }
}

// ==============================================
// APPLICATION CLASS
// ==============================================

class Application {
    private userService: UserService;
    private productService: ProductService;
    private orderService: OrderService;

    constructor() {
        this.userService = new UserService();
        this.productService = new ProductService();
        this.orderService = new OrderService(this.userService, this.productService);
        
        logger.setLevel(LogLevel.DEBUG);
        logger.log(LogLevel.INFO, "Application initialized");
    }

    async run() {
        console.log("=== APPLICATION STARTED ===\n");

        try {
            // Create users
            console.log("Creating users...");
            const alice = this.userService.createUser("Alice Johnson", "alice@email.com", 25);
            const bob = this.userService.createUser("Bob Smith", "bob@email.com", 30);
            const charlie = this.userService.createUser("Charlie Brown", "charlie@email.com", 28);

            // Create products
            console.log("\nCreating products...");
            const laptop = this.productService.createProduct("Laptop", 999.99, "Electronics");
            const mouse = this.productService.createProduct("Mouse", 29.99, "Accessories");
            const keyboard = this.productService.createProduct("Keyboard", 79.99, "Accessories");
            const monitor = this.productService.createProduct("Monitor", 299.99, "Electronics");

            // Create orders
            console.log("\nCreating orders...");
            const order1 = this.orderService.createOrder(alice.id, [laptop.id, mouse.id]);
            const order2 = this.orderService.createOrder(bob.id, [monitor.id, keyboard.id]);
            const order3 = this.orderService.createOrder(charlie.id, [laptop.id, monitor.id]);

            // Display results
            console.log("\n=== APPLICATION STATE ===\n");

            console.log(`Users (${this.userService.getAllUsers().length}):`);
            this.userService.getAllUsers().forEach(u => {
                console.log(`  - ${u.name} (${u.email})`);
            });

            console.log(`\nProducts (${this.productService.getAllProducts().length}):`);
            this.productService.getAllProducts().forEach(p => {
                console.log(`  - ${p.name}: $${p.price} (${p.category})`);
            });

            console.log(`\nOrders (${this.orderService.getAllOrders().length}):`);
            this.orderService.getAllOrders().forEach(o => {
                console.log(`  - Order #${o.id}: ${o.user.name} - $${o.total} (${o.items.length} items)`);
            });

            console.log(`\nTotal Revenue: $${this.orderService.getTotalRevenue()}`);

            // Test validation
            console.log("\n=== VALIDATION TESTS ===\n");

            try {
                // This should fail (name too short)
                this.userService.createUser("Jo", "jo@email.com", 20);
            } catch (error) {
                console.log(`Expected error: ${(error as Error).message}`);
            }

            try {
                // This should fail (age under 18)
                this.userService.createUser("Young", "young@email.com", 15);
            } catch (error) {
                console.log(`Expected error: ${(error as Error).message}`);
            }

            // Test product category filter
            console.log("\n=== CATEGORY FILTER ===");
            const electronics = this.productService.getProductsByCategory("Electronics");
            console.log(`Electronics products (${electronics.length}):`);
            electronics.forEach(p => console.log(`  - ${p.name}`));

            // Test order by user
            console.log("\n=== ORDERS BY USER ===");
            const aliceOrders = this.orderService.getOrdersByUser(alice.id);
            console.log(`Alice has ${aliceOrders.length} order(s)`);

            // Log summary
            logger.log(LogLevel.INFO, "Application completed successfully");

        } catch (error) {
            logger.log(LogLevel.ERROR, `Application error: ${(error as Error).message}`);
        }

        console.log("\n=== APPLICATION FINISHED ===");
    }
}

// ==============================================
// START THE APPLICATION
// ==============================================

const app = new Application();
app.run().catch(console.error);