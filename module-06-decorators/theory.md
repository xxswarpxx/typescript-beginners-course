# Module 06: Decorators - Theory

## 1. Introduction to Decorators 🎨

Decorators are a special kind of declaration that can be attached to classes, methods, properties, and parameters. They provide a way to add **metadata** and **modify behavior** at design time.

### What are Decorators?
```typescript
// A simple decorator
function logger(target: any, key: string) {
    console.log(`Method ${key} was decorated`);
}

class Example {
    @logger
    greet() {
        return "Hello!";
    }
}
```

### Enabling Decorators
In `tsconfig.json`:
```json
{
    "compilerOptions": {
        "experimentalDecorators": true,
        "emitDecoratorMetadata": true
    }
}
```

### Why Decorators?
- ✅ **Code organization** - Separate concerns
- ✅ **Reusability** - Apply same behavior to multiple classes
- ✅ **Metadata** - Add information about classes/methods
- ✅ **Framework integration** - Used in Angular, NestJS, TypeORM
- ✅ **Aspect-Oriented Programming** - Logging, validation, caching

## 2. Types of Decorators 📋

| Decorator Type | Target | Signature |
|---------------|--------|-----------|
| Class | Constructor | `(target: Function)` |
| Method | Method | `(target: any, key: string, descriptor: PropertyDescriptor)` |
| Property | Property | `(target: any, key: string)` |
| Parameter | Parameter | `(target: any, key: string, index: number)` |
| Accessor | Getter/Setter | `(target: any, key: string, descriptor: PropertyDescriptor)` |

## 3. Class Decorators 🏭

Class decorators are applied to the constructor of the class.

### Basic Class Decorator
```typescript
function sealed(constructor: Function) {
    Object.seal(constructor);
    Object.seal(constructor.prototype);
}

@sealed
class Person {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
}
```

### Class Decorator with Parameters
```typescript
function withTemplate(template: string, hookId: string) {
    return function(constructor: any) {
        const hookEl = document.getElementById(hookId);
        const p = new constructor();
        if (hookEl) {
            hookEl.innerHTML = template.replace('{{name}}', p.name);
        }
    };
}

@withTemplate('<h1>Hello {{name}}!</h1>', 'app')
class User {
    name = 'Alice';
}
```

### Class Decorator Factory
```typescript
function logClass(message: string) {
    return function(constructor: Function) {
        console.log(`${message} - ${constructor.name}`);
    };
}

@logClass('Creating class')
class Animal {
    constructor(public name: string) {}
}
```

## 4. Method Decorators 📝

Method decorators are applied to methods and can modify their behavior.

### Basic Method Decorator
```typescript
function enumerable(value: boolean) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        descriptor.enumerable = value;
    };
}

class Person {
    name: string;
    
    constructor(name: string) {
        this.name = name;
    }
    
    @enumerable(false)
    greet() {
        return `Hello, I'm ${this.name}`;
    }
}
```

### Logging Decorator
```typescript
function log(target: any, key: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args: any[]) {
        console.log(`Calling ${key} with args:`, args);
        const result = originalMethod.apply(this, args);
        console.log(`Result:`, result);
        return result;
    };
    
    return descriptor;
}

class Calculator {
    @log
    add(a: number, b: number): number {
        return a + b;
    }
}
```

### Performance Measurement
```typescript
function measure(target: any, key: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args: any[]) {
        const start = performance.now();
        const result = originalMethod.apply(this, args);
        const end = performance.now();
        console.log(`${key} took ${end - start}ms`);
        return result;
    };
    
    return descriptor;
}
```

## 5. Property Decorators 🔧

Property decorators are applied to class properties.

### Basic Property Decorator
```typescript
function defaultValue(value: any) {
    return function(target: any, propertyKey: string) {
        target[propertyKey] = value;
    };
}

class Person {
    @defaultValue('Unknown')
    name: string;
    
    @defaultValue(0)
    age: number;
}
```

### Property Validation
```typescript
function minLength(length: number) {
    return function(target: any, propertyKey: string) {
        let value: string;
        
        const getter = function() {
            return value;
        };
        
        const setter = function(newVal: string) {
            if (newVal.length < length) {
                throw new Error(`${propertyKey} must be at least ${length} characters`);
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

class User {
    @minLength(3)
    name: string;
}
```

## 6. Parameter Decorators 📦

Parameter decorators are applied to method parameters.

### Basic Parameter Decorator
```typescript
function logParameter(target: any, key: string, index: number) {
    const metadataKey = `__log_${key}_parameters`;
    if (Array.isArray(target[metadataKey])) {
        target[metadataKey].push(index);
    } else {
        target[metadataKey] = [index];
    }
}

class UserService {
    createUser(@logParameter name: string, @logParameter age: number) {
        console.log(`Creating user: ${name}, age: ${age}`);
    }
}
```

### Parameter Validation
```typescript
function required(target: any, key: string, index: number) {
    const requiredParams: number[] = Reflect.getMetadata('required', target, key) || [];
    requiredParams.push(index);
    Reflect.defineMetadata('required', requiredParams, target, key);
}

function validate(target: any, key: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args: any[]) {
        const requiredParams = Reflect.getMetadata('required', target, key) || [];
        
        for (const index of requiredParams) {
            if (args[index] === null || args[index] === undefined) {
                throw new Error(`Parameter at position ${index} is required`);
            }
        }
        
        return originalMethod.apply(this, args);
    };
}

class Api {
    @validate
    getUser(@required id: number) {
        return { id, name: 'User' };
    }
}
```

## 7. Accessor Decorators 🔐

Accessor decorators are applied to getters and setters.

```typescript
function configurable(value: boolean) {
    return function(target: any, key: string, descriptor: PropertyDescriptor) {
        descriptor.configurable = value;
    };
}

class Point {
    private _x: number;
    private _y: number;
    
    constructor(x: number, y: number) {
        this._x = x;
        this._y = y;
    }
    
    @configurable(false)
    get x() {
        return this._x;
    }
    
    @configurable(false)
    get y() {
        return this._y;
    }
}
```

## 8. Decorator Composition 🔗

Multiple decorators can be applied to the same target.

```typescript
function first() {
    console.log('first(): factory evaluated');
    return function(target: any, key: string, descriptor: PropertyDescriptor) {
        console.log('first(): called');
    };
}

function second() {
    console.log('second(): factory evaluated');
    return function(target: any, key: string, descriptor: PropertyDescriptor) {
        console.log('second(): called');
    };
}

class Example {
    @first()
    @second()
    method() {}
}
```

**Order of execution:**
1. Decorator factories are evaluated top-to-bottom
2. Decorators are called bottom-to-top

## 9. Practical Decorator Examples 🛠️

### 9.1 Logging Decorator
```typescript
function logged(target: any, key: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args: any[]) {
        console.log(`[LOG] Entering ${key}`);
        const result = originalMethod.apply(this, args);
        console.log(`[LOG] Exiting ${key}`);
        return result;
    };
    
    return descriptor;
}

class MathOperations {
    @logged
    add(a: number, b: number) {
        return a + b;
    }
}
```

### 9.2 Caching Decorator
```typescript
function cache(target: any, key: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    const cacheMap = new Map();
    
    descriptor.value = function(...args: any[]) {
        const cacheKey = JSON.stringify(args);
        
        if (cacheMap.has(cacheKey)) {
            console.log(`[CACHE] Returning cached result for ${key}`);
            return cacheMap.get(cacheKey);
        }
        
        const result = originalMethod.apply(this, args);
        cacheMap.set(cacheKey, result);
        return result;
    };
    
    return descriptor;
}

class Fibonacci {
    @cache
    calculate(n: number): number {
        if (n <= 1) return n;
        return this.calculate(n - 1) + this.calculate(n - 2);
    }
}
```

### 9.3 Retry Decorator
```typescript
function retry(maxAttempts: number = 3, delay: number = 1000) {
    return function(target: any, key: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        
        descriptor.value = async function(...args: any[]) {
            let lastError: Error;
            
            for (let attempt = 1; attempt <= maxAttempts; attempt++) {
                try {
                    console.log(`[RETRY] Attempt ${attempt}/${maxAttempts}`);
                    return await originalMethod.apply(this, args);
                } catch (error) {
                    lastError = error;
                    if (attempt < maxAttempts) {
                        console.log(`[RETRY] Failed, retrying in ${delay}ms...`);
                        await new Promise(resolve => setTimeout(resolve, delay));
                    }
                }
            }
            
            throw lastError;
        };
        
        return descriptor;
    };
}

class ApiService {
    @retry(3, 1000)
    async fetchData(url: string) {
        const response = await fetch(url);
        return response.json();
    }
}
```

### 9.4 Deprecated Decorator
```typescript
function deprecated(message?: string) {
    return function(target: any, key: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        
        descriptor.value = function(...args: any[]) {
            console.warn(`[DEPRECATED] ${key} is deprecated. ${message || ''}`);
            return originalMethod.apply(this, args);
        };
        
        return descriptor;
    };
}

class OldAPI {
    @deprecated('Use newMethod() instead')
    oldMethod() {
        return 'Doing something old';
    }
    
    newMethod() {
        return 'Doing something new';
    }
}
```

### 9.5 Authorization Decorator
```typescript
function authorize(role: string) {
    return function(target: any, key: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        
        descriptor.value = function(...args: any[]) {
            const userRole = this.currentUser?.role;
            
            if (userRole !== role) {
                throw new Error(`Unauthorized: Required role ${role}`);
            }
            
            return originalMethod.apply(this, args);
        };
        
        return descriptor;
    };
}

class AdminPanel {
    currentUser = { role: 'admin' };
    
    @authorize('admin')
    deleteUser(userId: string) {
        console.log(`Deleting user ${userId}`);
    }
}
```

## 10. Metadata Reflection 🪞

Using `reflect-metadata` library for advanced metadata:

```typescript
import 'reflect-metadata';

function type(target: any, key: string) {
    const type = Reflect.getMetadata('design:type', target, key);
    console.log(`${key} type: ${type.name}`);
}

class Example {
    @type
    name: string;
    
    @type
    count: number;
}
```

### Available Metadata Keys
- `design:type` - Type of property
- `design:paramtypes` - Parameter types of method
- `design:returntype` - Return type of method

## 11. Best Practices 🌟

### 1. Keep Decorators Simple
```typescript
// Good
function log(target: any, key: string, descriptor: PropertyDescriptor) {
    // Simple, focused purpose
}

// Avoid
function complexDecorator(target: any, key: string, descriptor: PropertyDescriptor) {
    // Too many responsibilities
}
```

### 2. Use Decorator Factories for Configuration
```typescript
// Good
function retry(maxAttempts: number) {
    return function(target: any, key: string, descriptor: PropertyDescriptor) {
        // Use maxAttempts
    };
}

@retry(3)
```

### 3. Document Decorator Behavior
```typescript
/**
 * Logs method entry and exit with arguments and result
 * @param target - The class prototype
 * @param key - The method name
 * @param descriptor - The property descriptor
 */
function log(target: any, key: string, descriptor: PropertyDescriptor) {
    // Implementation
}
```

### 4. Handle Errors Gracefully
```typescript
function safe(target: any, key: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args: any[]) {
        try {
            return originalMethod.apply(this, args);
        } catch (error) {
            console.error(`Error in ${key}:`, error);
            return null;
        }
    };
}
```

## Key Takeaways 🎯

After this module, you should understand:
- ✅ What decorators are and how to enable them
- ✅ Different types of decorators (class, method, property, parameter, accessor)
- ✅ Decorator factories for configuration
- ✅ Method interception and modification
- ✅ Property validation and metadata
- ✅ Parameter validation
- ✅ Accessor control
- ✅ Decorator composition
- ✅ Metadata reflection
- ✅ Practical use cases (logging, caching, retry, authorization)

## Practice Questions 🤔

1. What's the difference between a decorator and a decorator factory?
2. How do multiple decorators compose on a single target?
3. When would you use a method decorator vs a property decorator?
4. How can decorators be used for validation?
5. What metadata is available through reflect-metadata?
6. How do you preserve the `this` context in decorated methods?
7. What are the performance implications of decorators?