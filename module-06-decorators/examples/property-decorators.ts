/**
 * Module 06: Decorators
 * Example 3: Property Decorators
 */

// Importamos reflect-metadata para usar Reflect
import 'reflect-metadata';

// ==============================================
// 1. BASIC PROPERTY DECORATOR
// ==============================================

console.log("=".repeat(60));
console.log("BASIC PROPERTY DECORATOR");
console.log("=".repeat(60));

// Simple property decorator
function logProperty(target: any, propertyKey: string) {
    console.log(`  [DECORATOR] Property ${propertyKey} is being decorated`);
    
    let value = target[propertyKey];
    
    const getter = function() {
        console.log(`  [GET] ${propertyKey} = ${value}`);
        return value;
    };
    
    const setter = function(newVal: any) {
        console.log(`  [SET] ${propertyKey} = ${newVal}`);
        value = newVal;
    };
    
    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true
    });
}

class Person {
    @logProperty
    name: string;
    
    constructor(name: string) {
        this.name = name;
    }
}

const person = new Person("Alice");
console.log("\nAccessing properties:");
person.name = "Bob";
const nameValue = person.name; // Obtenemos el valor
console.log(`  Person name after change: ${nameValue}`); // Usamos la variable

// ==============================================
// 2. DEFAULT VALUE DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("DEFAULT VALUE DECORATOR");
console.log("=".repeat(60));

function defaultValue(defaultValue: any) {
    return function(target: any, propertyKey: string) {
        console.log(`  [DEFAULT] Setting default for ${propertyKey} to`, defaultValue);
        
        let value = target[propertyKey];
        
        const getter = function() {
            return value !== undefined ? value : defaultValue;
        };
        
        const setter = function(newVal: any) {
            value = newVal;
        };
        
        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}

class Config {
    @defaultValue('localhost')
    host: string;
    
    @defaultValue(3000)
    port: number;
    
    @defaultValue(true)
    enabled: boolean;
    
    constructor(host?: string, port?: number, enabled?: boolean) {
        this.host = host!;
        this.port = port!;
        this.enabled = enabled!;
    }
}

const config1 = new Config();
console.log("\nConfig with defaults:");
console.log(`  host: ${config1.host}`);
console.log(`  port: ${config1.port}`);
console.log(`  enabled: ${config1.enabled}`);

const config2 = new Config("example.com", 8080, false);
console.log("\nConfig with custom values:");
console.log(`  host: ${config2.host}`);
console.log(`  port: ${config2.port}`);
console.log(`  enabled: ${config2.enabled}`);

// ==============================================
// 3. READONLY PROPERTY DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("READONLY PROPERTY DECORATOR");
console.log("=".repeat(60));

function readonly(target: any, propertyKey: string) {
    console.log(`  [READONLY] Making ${propertyKey} readonly`);
    
    Object.defineProperty(target, propertyKey, {
        writable: false
    });
}

class Constants {
    @readonly
    pi: number = 3.14159;
    
    @readonly
    e: number = 2.71828;
    
    constructor() {}
}

const constants = new Constants();
console.log("\nConstants:");
console.log(`  pi: ${constants.pi}`);
console.log(`  e: ${constants.e}`);

try {
    (constants as any).pi = 3.14; // Will fail silently or throw in strict mode
    console.log(`  After attempt to modify: pi = ${constants.pi}`);
} catch (error) {
    console.log(`  Cannot modify readonly property:`, (error as Error).message);
}

// ==============================================
// 4. RANGE VALIDATION DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("RANGE VALIDATION DECORATOR");
console.log("=".repeat(60));

function range(min: number, max: number) {
    return function(target: any, propertyKey: string) {
        console.log(`  [RANGE] Setting range ${min}-${max} for ${propertyKey}`);
        
        let value: number;
        
        const getter = function() {
            return value;
        };
        
        const setter = function(newVal: number) {
            if (newVal < min || newVal > max) {
                throw new Error(`${propertyKey} must be between ${min} and ${max}. Got: ${newVal}`);
            }
            value = newVal;
        };
        
        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}

class Temperature {
    @range(-273, 1000)
    celsius: number;
    
    constructor(celsius: number) {
        this.celsius = celsius;
    }
}

console.log("\nTesting range validation:");
try {
    const temp = new Temperature(25);
    console.log(`  Valid temperature: ${temp.celsius}°C`);
    
    temp.celsius = 100;
    console.log(`  Valid update: ${temp.celsius}°C`);
    
    temp.celsius = -300; // Should throw
    console.log(`  This won't print`);
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

// ==============================================
// 5. STRING FORMAT VALIDATION DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("STRING FORMAT VALIDATION DECORATOR");
console.log("=".repeat(60));

function pattern(regex: RegExp, message: string) {
    return function(target: any, propertyKey: string) {
        console.log(`  [PATTERN] Adding pattern validation to ${propertyKey}`);
        
        let value: string;
        
        const getter = function() {
            return value;
        };
        
        const setter = function(newVal: string) {
            if (!regex.test(newVal)) {
                throw new Error(`${propertyKey}: ${message}`);
            }
            value = newVal;
        };
        
        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}

function email(target: any, propertyKey: string) {
    return pattern(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Invalid email format"
    )(target, propertyKey);
}

function phone(target: any, propertyKey: string) {
    return pattern(
        /^\+?[\d\s-]{10,}$/,
        "Invalid phone number format"
    )(target, propertyKey);
}

class User {
    @email
    email: string;
    
    @phone
    phone: string;
    
    constructor(email: string, phone: string) {
        this.email = email;
        this.phone = phone;
    }
}

console.log("\nTesting format validation:");
try {
    const user = new User("test@email.com", "+1 555-123-4567");
    console.log(`  ✅ Valid user created`);
    
    console.log(`  Email: ${user.email}`);
    console.log(`  Phone: ${user.phone}`);
    
    // Usamos try-catch para manejar el error y no dejar la variable sin usar
    try {
        const invalidUser = new User("invalid-email", "123");
        console.log(`  This won't print: ${invalidUser.email}`);
    } catch (error) {
        console.log(`  ❌ Invalid user error: ${(error as Error).message}`);
    }
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

// ==============================================
// 6. DEPENDENT PROPERTIES DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("DEPENDENT PROPERTIES DECORATOR");
console.log("=".repeat(60));

function computed(getter: (obj: any) => any) {
    return function(target: any, propertyKey: string) {
        console.log(`  [COMPUTED] Setting up computed property ${propertyKey}`);
        
        Object.defineProperty(target, propertyKey, {
            get: function() {
                return getter(this);
            },
            enumerable: true
        });
    };
}

class Rectangle {
    constructor(public width: number, public height: number) {}
    
    @computed(obj => obj.width * obj.height)
    area!: number; // Usamos ! para indicar que será inicializado por el decorador
    
    @computed(obj => 2 * (obj.width + obj.height))
    perimeter!: number; // Usamos ! para indicar que será inicializado por el decorador
    
    @computed(obj => obj.width === obj.height)
    isSquare!: number; // Usamos ! para indicar que será inicializado por el decorador
}

const rect = new Rectangle(5, 3);
console.log("\nRectangle 5x3:");
console.log(`  Area: ${rect.area}`);
console.log(`  Perimeter: ${rect.perimeter}`);
console.log(`  Is square? ${rect.isSquare ? 'Yes' : 'No'}`);

rect.width = 4;
rect.height = 4;
console.log("\nAfter changing to 4x4:");
console.log(`  Area: ${rect.area}`);
console.log(`  Perimeter: ${rect.perimeter}`);
console.log(`  Is square? ${rect.isSquare ? 'Yes' : 'No'}`);

// ==============================================
// 7. SERIALIZATION DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("SERIALIZATION DECORATOR");
console.log("=".repeat(60));

// Creamos nuestro propio almacén de metadatos
const serializationMetadata = new Map<string, any>();

function exclude(target: any, propertyKey: string) {
    console.log(`  [EXCLUDE] ${propertyKey} will be excluded from serialization`);
    const key = `${target.constructor.name}_${propertyKey}`;
    serializationMetadata.set(key, { exclude: true });
}

function rename(newName: string) {
    return function(target: any, propertyKey: string) {
        console.log(`  [RENAME] ${propertyKey} → ${newName}`);
        const key = `${target.constructor.name}_${propertyKey}`;
        serializationMetadata.set(key, { rename: newName });
    };
}

function serializable() {
    return function(target: any) {
        target.prototype.toJSON = function() {
            const result: any = {};
            
            Object.keys(this).forEach(key => {
                const metaKey = `${target.name}_${key}`;
                const metadata = serializationMetadata.get(metaKey);
                
                if (!metadata?.exclude) {
                    const newKey = metadata?.rename || key;
                    result[newKey] = this[key];
                }
            });
            
            return result;
        };
    };
}

@serializable()
class Employee {
    @rename('full_name')
    name: string;
    
    @exclude
    salary: number;
    
    department: string;
    
    constructor(name: string, salary: number, department: string) {
        this.name = name;
        this.salary = salary;
        this.department = department;
    }
}

const emp = new Employee("Alice Smith", 75000, "Engineering");
console.log("\nOriginal object:", emp);
console.log("Serialized JSON:", JSON.stringify(emp, null, 2));

// ==============================================
// 8. MULTIPLE PROPERTY DECORATORS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE PROPERTY DECORATORS");
console.log("=".repeat(60));

// Creamos otro almacén para validaciones
const validationMetadata = new Map<string, any>();

function required(target: any, propertyKey: string) {
    console.log(`  [REQUIRED] ${propertyKey} is required`);
    const key = `${target.constructor.name}_${propertyKey}`;
    validationMetadata.set(key, { ...validationMetadata.get(key), required: true });
}

function minLength(length: number) {
    return function(target: any, propertyKey: string) {
        console.log(`  [MINLENGTH] ${propertyKey} min length: ${length}`);
        const key = `${target.constructor.name}_${propertyKey}`;
        validationMetadata.set(key, { ...validationMetadata.get(key), minLength: length });
    };
}

function validate(target: any, propertyKey: string) {
    const original = Object.getOwnPropertyDescriptor(target, propertyKey)?.set;
    
    Object.defineProperty(target, propertyKey, {
        set: function(value: any) {
            const key = `${target.constructor.name}_${propertyKey}`;
            const metadata = validationMetadata.get(key) || {};
            
            if (metadata.required && (value === undefined || value === null || value === '')) {
                throw new Error(`${propertyKey} is required`);
            }
            
            if (metadata.minLength && value && value.length < metadata.minLength) {
                throw new Error(`${propertyKey} must be at least ${metadata.minLength} characters`);
            }
            
            if (original) {
                original.call(this, value);
            } else {
                this[`_${propertyKey}`] = value;
            }
        },
        get() {
            return this[`_${propertyKey}`];
        }
    });
}

class Product {
    @required
    @minLength(3)
    @validate
    name!: string; // Usamos ! para indicar que será inicializado
    
    constructor(name: string) {
        this.name = name;
    }
}

console.log("\nTesting multiple validations:");
try {
    const p1 = new Product("Laptop");
    console.log(`  ✅ Valid product: ${p1.name}`);
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

try {
    const p2 = new Product(""); // Should fail
    console.log(`  This won't print: ${p2.name}`);
} catch (error) {
    console.log(`  ❌ Empty name error: ${(error as Error).message}`);
}

try {
    const p3 = new Product("AB"); // Should fail
    console.log(`  This won't print: ${p3.name}`);
} catch (error) {
    console.log(`  ❌ Too short name error: ${(error as Error).message}`);
}

export {};