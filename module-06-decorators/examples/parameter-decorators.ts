/**
 * Module 06: Decorators
 * Example 4: Parameter Decorators
 */

// ==============================================
// 1. BASIC PARAMETER DECORATOR
// ==============================================

console.log("=".repeat(60));
console.log("BASIC PARAMETER DECORATOR");
console.log("=".repeat(60));

// Simple parameter decorator usando un objeto metadata manual
const metadataStore = new Map<string, any>();

function logParameter(target: any, methodName: string, parameterIndex: number) {
    console.log(`  [PARAM] Parameter at index ${parameterIndex} in method ${methodName} is decorated`);
    
    // Store parameter metadata manualmente
    const key = `${target.constructor.name}_${methodName}`;
    const existingParams = metadataStore.get(key)?.logParams || [];
    existingParams.push(parameterIndex);
    metadataStore.set(key, { ...metadataStore.get(key), logParams: existingParams });
}

class Example {
    greet(@logParameter name: string, @logParameter age: number) {
        return `Hello ${name}, age ${age}`;
    }
}

const example = new Example();
console.log("\nCalling method with decorated parameters:");
console.log(`  ${example.greet("Alice", 25)}`);

// ==============================================
// 2. VALIDATION PARAMETER DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("VALIDATION PARAMETER DECORATOR");
console.log("=".repeat(60));

// Required parameter decorator
function required(target: any, methodName: string, parameterIndex: number) {
    console.log(`  [REQUIRED] Parameter at index ${parameterIndex} in ${methodName} is required`);
    
    const key = `${target.constructor.name}_${methodName}`;
    const existingRequired = metadataStore.get(key)?.requiredParams || [];
    existingRequired.push(parameterIndex);
    metadataStore.set(key, { ...metadataStore.get(key), requiredParams: existingRequired });
}

// Min value validation
function min(value: number) {
    return function(target: any, methodName: string, parameterIndex: number) {
        console.log(`  [MIN] Parameter at index ${parameterIndex} in ${methodName} must be >= ${value}`);
        
        const key = `${target.constructor.name}_${methodName}`;
        const constraints = metadataStore.get(key)?.constraints || {};
        constraints[parameterIndex] = { ...constraints[parameterIndex], min: value };
        metadataStore.set(key, { ...metadataStore.get(key), constraints });
    };
}

// Max value validation
function max(value: number) {
    return function(target: any, methodName: string, parameterIndex: number) {
        console.log(`  [MAX] Parameter at index ${parameterIndex} in ${methodName} must be <= ${value}`);
        
        const key = `${target.constructor.name}_${methodName}`;
        const constraints = metadataStore.get(key)?.constraints || {};
        constraints[parameterIndex] = { ...constraints[parameterIndex], max: value };
        metadataStore.set(key, { ...metadataStore.get(key), constraints });
    };
}

// Validation decorator for the method
function validate(target: any, methodName: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args: any[]) {
        const key = `${target.constructor.name}_${methodName}`;
        const metadata = metadataStore.get(key) || {};
        
        // Check required parameters
        const requiredParams = metadata.requiredParams || [];
        for (const index of requiredParams) {
            if (args[index] === undefined || args[index] === null) {
                throw new Error(`Parameter at position ${index} is required`);
            }
        }
        
        // Check constraints
        const constraints = metadata.constraints || {};
        for (const [index, constraint] of Object.entries(constraints)) {
            const i = parseInt(index);
            const value = args[i];
            
            if (value !== undefined) {
                const constraintObj = constraint as { min?: number; max?: number };
                if (constraintObj.min !== undefined && value < constraintObj.min) {
                    throw new Error(`Parameter at position ${i} must be >= ${constraintObj.min}. Got: ${value}`);
                }
                if (constraintObj.max !== undefined && value > constraintObj.max) {
                    throw new Error(`Parameter at position ${i} must be <= ${constraintObj.max}. Got: ${value}`);
                }
            }
        }
        
        return originalMethod.apply(this, args);
    };
    
    return descriptor;
}

class UserService {
    @validate
    createUser(
        @required name: string,
        @min(18) @max(120) age: number,
        @required email: string
    ) {
        return { name, age, email };
    }
    
    @validate
    updateUser(
        @required id: number,
        @required name?: string,
        @min(0) @max(150) age?: number
    ) {
        return { id, name, age };
    }
}

const userService = new UserService();
console.log("\nTesting parameter validation:");

try {
    const result = userService.createUser("Alice", 25, "alice@email.com");
    console.log(`  ✅ Valid call:`, result);
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

try {
    userService.createUser("", 25, "alice@email.com");
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

try {
    userService.createUser("Alice", 200, "alice@email.com");
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

try {
    userService.createUser("Alice", 25, "");
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

try {
    const result = userService.updateUser(1, undefined, 30);
    console.log(`  ✅ Valid update:`, result);
} catch (error) {
    console.log(`  ❌ ${(error as Error).message}`);
}

// ==============================================
// 3. LOGGING PARAMETER DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("LOGGING PARAMETER DECORATOR");
console.log("=".repeat(60));

function logParam(target: any, methodName: string, parameterIndex: number) {
    const key = `${target.constructor.name}_${methodName}`;
    const logParams = metadataStore.get(key)?.logParams || [];
    logParams.push(parameterIndex);
    metadataStore.set(key, { ...metadataStore.get(key), logParams });
}

function logMethod(target: any, methodName: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args: any[]) {
        const key = `${target.constructor.name}_${methodName}`;
        const logParams = metadataStore.get(key)?.logParams || [];
        
        const loggedArgs = args.map((arg, index) => {
            if (logParams.includes(index)) {
                return `[LOG:${index}=${JSON.stringify(arg)}]`;
            }
            return arg;
        });
        
        console.log(`  [CALL] ${methodName}(${loggedArgs.join(', ')})`);
        return originalMethod.apply(this, args);
    };
    
    return descriptor;
}

class Calculator {
    @logMethod
    calculate(
        @logParam operation: string,
        @logParam a: number,
        @logParam b: number
    ): number {
        switch (operation) {
            case 'add': return a + b;
            case 'subtract': return a - b;
            case 'multiply': return a * b;
            case 'divide': return a / b;
            default: throw new Error('Unknown operation');
        }
    }
}

const calc = new Calculator();
console.log("\nTesting parameter logging:");
calc.calculate('add', 5, 3);
calc.calculate('multiply', 4, 7);

// ==============================================
// 4. DEPENDENCY INJECTION PARAMETER DECORATOR
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("DEPENDENCY INJECTION PARAMETER DECORATOR");
console.log("=".repeat(60));

// Simple DI container
class DIContainer {
    private static services = new Map<string, any>();
    
    static register(token: string, implementation: any) {
        this.services.set(token, implementation);
    }
    
    static resolve(token: string) {
        return this.services.get(token);
    }
}

function inject(token: string) {
    return function(target: any, methodName: string, parameterIndex: number) {
        console.log(`  [INJECT] Parameter at index ${parameterIndex} in ${methodName} will be injected with ${token}`);
        
        const key = `${target.constructor.name}_${methodName}`;
        const injections = metadataStore.get(key)?.injections || [];
        injections[parameterIndex] = token;
        metadataStore.set(key, { ...metadataStore.get(key), injections });
    };
}

function autoInject(target: any, methodName: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args: any[]) {
        const key = `${target.constructor.name}_${methodName}`;
        const injections = metadataStore.get(key)?.injections || [];
        
        // Resolve and inject dependencies
        const resolvedArgs = args.map((arg, index) => {
            if (injections[index] && arg === undefined) {
                return DIContainer.resolve(injections[index]);
            }
            return arg;
        });
        
        return originalMethod.apply(this, resolvedArgs);
    };
    
    return descriptor;
}

// Register services
DIContainer.register('logger', console);
DIContainer.register('config', { apiUrl: 'https://api.example.com' });

class ApiClient {
    @autoInject
    fetchData(
        @inject('logger') logger?: any,
        @inject('config') config?: any
    ) {
        if (logger && config) {
            logger.log(`Fetching from ${config.apiUrl}`);
            return `Data from ${config.apiUrl}`;
        }
        return 'No dependencies injected';
    }
    
    @autoInject
    getUsers(
        endpoint: string,
        @inject('logger') logger?: any
    ) {
        if (logger) {
            logger.log(`Fetching users from ${endpoint}`);
        }
        return ['Alice', 'Bob'];
    }
}

const client = new ApiClient();
console.log("\nTesting dependency injection:");
console.log(`  ${client.fetchData()}`);
console.log(`  ${client.getUsers('/api/users')}`);

// ==============================================
// 5. PARAMETER METADATA - Simulado
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("PARAMETER METADATA");
console.log("=".repeat(60));

// Simulamos la metadata de tipos - usamos target para generar la clave
function showMetadata(target: any, methodName: string, _descriptor: PropertyDescriptor) {
    console.log(`  [METADATA] Method: ${methodName} from class ${target.constructor.name}`);
    console.log(`    Parameter types: [Number, String, Object] (simulado)`);
    console.log(`    Return type: Boolean (simulado)`);
    
    // Usamos target para almacenar metadata simulada
    const key = `${target.constructor.name}_${methodName}_metadata`;
    metadataStore.set(key, {
        paramTypes: [Number, String, Object],
        returnType: Boolean,
        timestamp: new Date().toISOString()
    });
}

class MetadataDemo {
    @showMetadata
    process(
        id: number,
        name: string,
        data: any
    ): boolean {
        console.log(`    Processing: id=${id}, name=${name}, data=`, data);
        return true;
    }
}

const demo = new MetadataDemo();
console.log("\nMetadata automatically collected:");
demo.process(1, "test", { value: 123 });

// Mostramos la metadata almacenada
console.log("\nStored metadata:");
const metadataKey = `MetadataDemo_process_metadata`;
const storedMetadata = metadataStore.get(metadataKey);
if (storedMetadata) {
    console.log(`  Param types:`, storedMetadata.paramTypes.map((t: any) => t.name));
    console.log(`  Return type:`, storedMetadata.returnType.name);
    console.log(`  Timestamp:`, storedMetadata.timestamp);
}

// ==============================================
// 6. MULTIPLE PARAMETER DECORATORS
// ==============================================

console.log("\n" + "=".repeat(60));
console.log("MULTIPLE PARAMETER DECORATORS");
console.log("=".repeat(60));

function first(_target: any, methodName: string, parameterIndex: number) {
    console.log(`  [FIRST] Parameter ${parameterIndex} in ${methodName}`);
}

function second(_target: any, methodName: string, parameterIndex: number) {
    console.log(`  [SECOND] Parameter ${parameterIndex} in ${methodName}`);
}

function third(_target: any, methodName: string, parameterIndex: number) {
    console.log(`  [THIRD] Parameter ${parameterIndex} in ${methodName}`);
}

class MultiDecoratorDemo {
    test(
        @first @second a: number,
        @third b: string
    ) {
        return `Result: ${a} ${b}`;
    }
}

console.log("\nParameter decorators execute in reverse order (right to left)");
const multi = new MultiDecoratorDemo();
console.log(`  ${multi.test(42, "test")}`);

export {};