# Module 06: Decorators - Exercises

## Exercise 1: Basic Class Decorator 🏭
**Difficulty:** ⭐☆☆☆☆

Create a simple class decorator that logs when a class is instantiated.

**Requirements:**
1. Create decorator `logClass` that prints "Class [ClassName] created"
2. Apply it to 2 different classes
3. Create instances to trigger the decorator

**Example Output:```
Creating instance of Person...
Class Person created
Person { name: 'Alice', age: 25 }

Creating instance of Car...
Class Car created
Car { brand: 'Toyota', model: 'Corolla' }
```

## Exercise 2: Class Decorator with Factory 🏭
**Difficulty:** ⭐⭐☆☆☆

Create a class decorator factory that adds a timestamp to classes.

**Requirements:**
1. Decorator factory `timestamp` that adds `createdAt` property
2. Property should be set when class is instantiated
3. Add method `getAge()` that returns seconds since creation

**Example Output:```
@timestamp
class User { name: string }

const user = new User('Alice');
console.log(user.createdAt); // 2024-01-15T10:30:00.000Z
console.log(user.getAge()); // 5.2 seconds
```

## Exercise 3: Method Logger Decorator 📝
**Difficulty:** ⭐⭐☆☆☆

Create a method decorator that logs method calls.

**Requirements:**
1. Decorator `logMethod` that logs:
   - Method name
   - Arguments passed
   - Return value
   - Execution time
2. Apply to multiple methods
3. Handle both sync and async methods

**Example Output:```
Calling add with args: [5, 3]
add returned: 8 (took 0.5ms)

Calling fetchData with args: ["users"]
fetchData returned: [object Promise] (async)
fetchData resolved: [{"id":1,"name":"Alice"}]
```

## Exercise 4: Performance Measurement 📊
**Difficulty:** ⭐⭐☆☆☆

Create a decorator that measures and logs execution time.

**Requirements:**
1. Decorator `measure` that logs execution time
2. Optional parameter to set threshold (only log if > threshold)
3. Track average execution time across calls
4. Display statistics

**Example Output:```
[measure] factorial(10) took 0.12ms
[measure] factorial(20) took 2.34ms (avg: 1.23ms)

[measure] slowOperation took 1500ms (exceeds threshold 1000ms)
```

## Exercise 5: Caching/Memoize Decorator 💾
**Difficulty:** ⭐⭐⭐☆☆

Create a decorator that caches function results.

**Requirements:**
1. Decorator `memoize` that caches based on arguments
2. Handle multiple arguments (create cache key)
3. Option to set cache size limit (LRU)
4. Option to set TTL (time to live)
5. Track cache hits/misses

**Example Output:```
[memoize] fibonacci(10) - cache miss, computing...
[memoize] fibonacci(10) - cache hit!
Cache stats: hits=1, misses=1, size=1

[memoize with TTL] getUser(1) - cached (expires in 60s)
```

## Exercise 6: Property Validation 🔍
**Difficulty:** ⭐⭐⭐☆☆

Create property decorators for validation.

**Requirements:**
1. Decorator `@minLength(n)` for strings
2. Decorator `@maxLength(n)` for strings
3. Decorator `@range(min, max)` for numbers
4. Decorator `@email` for email format
5. Decorator `@required` for required fields
6. Validate on property set

**Example Output:```
class User {
    @required @minLength(3) @maxLength(50)
    name: string;
    
    @range(0, 150)
    age: number;
    
    @email
    email: string;
}

const user = new User();
user.name = 'Al'; // Error: minLength(3) failed
user.age = 200;   // Error: range(0,150) failed
user.email = 'invalid'; // Error: invalid email format
```

## Exercise 7: Authorization Decorator 🔐
**Difficulty:** ⭐⭐⭐☆☆

Create a method decorator for role-based authorization.

**Requirements:**
1. Decorator `@authorize(roles)` that checks user roles
2. User role stored in class property
3. Throw error if unauthorized
4. Support multiple roles (user can have any of them)
5. Add audit logging for unauthorized attempts

**Example Output:```
class AdminPanel {
    currentUser = { role: 'admin' };
    
    @authorize('admin')
    deleteUser(id: string) {
        console.log(`Deleting user ${id}`);
    }
    
    @authorize(['admin', 'moderator'])
    editPost(id: string) {
        console.log(`Editing post ${id}`);
    }
}

const panel = new AdminPanel();
panel.deleteUser('1'); // OK
panel.editPost('2');   // OK

// If user role is 'user':
panel.deleteUser('1'); // Error: Unauthorized
```

## Exercise 8: Retry Decorator 🔄
**Difficulty:** ⭐⭐⭐☆☆

Create a decorator that retries failed operations.

**Requirements:**
1. Decorator `@retry(maxAttempts, delay)` for async methods
2. Exponential backoff option
3. Log each retry attempt
4. Only retry specific errors (optional)
5. Max retries exceeded throws final error

**Example Output:```
@retry(3, 1000)
async function fetchData() {
    // May fail randomly
}

Attempt 1 failed, retrying in 1000ms...
Attempt 2 failed, retrying in 1000ms...
Attempt 3 succeeded!

@retry(5, 100, { backoff: 'exponential' })
// delays: 100ms, 200ms, 400ms, 800ms, 1600ms
```

## Exercise 9: Deprecated Decorator ⚠️
**Difficulty:** ⭐⭐☆☆☆

Create a decorator to mark methods as deprecated.

**Requirements:**
1. Decorator `@deprecated` with optional message
2. Log warning when method is called
3. Include alternative method suggestion
4. Track how many times deprecated method is called
5. Option to throw error after certain usage count

**Example Output:```
class API {
    @deprecated('Use newMethod() instead')
    oldMethod() {
        return 'old result';
    }
}

const api = new API();
api.oldMethod(); // Warning: oldMethod is deprecated. Use newMethod() instead
api.oldMethod(); // Warning count: 2

// With throwAfter: 3
api.oldMethod(); // OK
api.oldMethod(); // OK  
api.oldMethod(); // Error: Deprecated method called too many times
```

## Exercise 10: Throttle/Debounce Decorator ⏱️
**Difficulty:** ⭐⭐⭐⭐☆

Create decorators for rate limiting method calls.

**Requirements:**
1. Decorator `@throttle(ms)` - limit calls per time window
2. Decorator `@debounce(ms)` - delay execution
3. Track pending calls
4. Preserve `this` context
5. Handle promise returns

**Example Output:```
class Search {
    @debounce(300)
    async search(query: string) {
        // API call
    }
}

// Typing "hello" rapidly:
search('h');
search('he'); 
search('hel');
search('hell');
search('hello');
// Only last call executes after 300ms

class Scroll {
    @throttle(100)
    onScroll() {
        console.log('scrolled');
    }
}

// Scrolling fires at most every 100ms
```

## Exercise 11: Singleton Decorator 🎯
**Difficulty:** ⭐⭐⭐☆☆

Create a class decorator that implements the Singleton pattern.

**Requirements:**
1. Decorator `@singleton` that ensures only one instance
2. Static `getInstance()` method added
3. Prevent direct instantiation
4. Thread-safe lazy initialization
5. Track instance creation

**Example Output:```
@singleton
class Database {
    connect() { console.log('Connecting...'); }
}

const db1 = Database.getInstance();
const db2 = Database.getInstance();
console.log(db1 === db2); // true

// new Database() // Error: Use getInstance()
```

## Exercise 12: Serialization Decorator 📦
**Difficulty:** ⭐⭐⭐⭐☆

Create decorators for object serialization/deserialization.

**Requirements:**
1. Decorator `@serializable` for classes
2. Decorator `@exclude` to skip properties
3. Decorator `@rename(newName)` to change property name
4. Decorator `@transform(fn)` to transform values
5. Methods: `toJSON()` and `fromJSON()`

**Example Output:```
@serializable
class User {
    name: string;
    
    @exclude
    password: string;
    
    @rename('date_of_birth')
    dob: Date;
    
    @transform((v) => v.toUpperCase())
    role: string;
}

const user = new User();
user.name = 'Alice';
user.password = 'secret';
user.dob = new Date('1990-01-01');
user.role = 'admin';

const json = user.toJSON();
// { name: 'Alice', date_of_birth: '1990-01-01', role: 'ADMIN' }
```

## Exercise 13: Event Emitter Decorator 📢
**Difficulty:** ⭐⭐⭐⭐☆

Create decorators to add event emitter capabilities.

**Requirements:**
1. Decorator `@eventEmitter` adds event methods: `on`, `off`, `emit`
2. Decorator `@on(event)` to mark methods as event handlers
3. Automatically register handlers
4. Support async events
5. Event history tracking

**Example Output:```
@eventEmitter
class UserService {
    @on('user:created')
    handleUserCreated(user) {
        console.log('User created:', user);
    }
    
    createUser(name) {
        // ... logic
        this.emit('user:created', { name });
    }
}

const service = new UserService();
service.on('user:created', (user) => {
    console.log('External handler:', user);
});

service.createUser('Alice');
// User created: Alice
// External handler: Alice
```

## Exercise 14: Dependency Injection Container 💉
**Difficulty:** ⭐⭐⭐⭐⭐

Create a simple DI container using decorators.

**Requirements:**
1. Decorator `@injectable` for classes
2. Decorator `@inject(token)` for constructor parameters
3. Container class with `register` and `resolve` methods
4. Support singleton and transient lifetimes
5. Circular dependency detection

**Example Output:```
@injectable
class Logger {
    log(msg) { console.log(msg); }
}

@injectable
class UserService {
    constructor(@inject('Logger') private logger: Logger) {}
    
    getUsers() {
        this.logger.log('Fetching users...');
        return ['Alice', 'Bob'];
    }
}

const container = new Container();
container.register('Logger', Logger);
container.register('UserService', UserService);

const service = container.resolve('UserService');
service.getUsers(); // 'Fetching users...'
```

## Exercise 15: Complete API Framework 🌐
**Difficulty:** ⭐⭐⭐⭐⭐

Create a mini web framework using all decorator types.

**Requirements:**
1. `@controller(prefix)` for classes
2. `@get(path)`, `@post(path)`, etc. for methods
3. `@param(name)` for parameter injection
4. `@body`, `@query`, `@headers` for request data
5. `@use(middleware)` for middleware
6. Route registration and request handling

**Example Output:```
@controller('/api/users')
class UserController {
    @get('/')
    @use(authMiddleware)
    getAllUsers(@query('page') page: number) {
        return [{ id: 1, name: 'Alice' }];
    }
    
    @post('/')
    createUser(@body() userData: any) {
        return { id: 2, ...userData };
    }
    
    @get('/:id')
    getUser(@param('id') id: string) {
        return { id, name: 'Bob' };
    }
}

// Routes registered:
// GET /api/users?page=1
// POST /api/users
// GET /api/users/123
```

## Self-Assessment Checklist ✅

After completing all exercises, check your understanding:

- [ ] Can I create class decorators with factories?
- [ ] Do I understand method decorator parameters?
- [ ] Can I create property decorators with validation?
- [ ] Do I know how to use parameter decorators?
- [ ] Can I compose multiple decorators?
- [ ] Do I understand decorator execution order?
- [ ] Can I preserve `this` context in decorated methods?
- [ ] Do I know how to use reflect-metadata?
- [ ] Can I create practical decorators (logging, caching, etc.)?
- [ ] Do I understand async decorators?
- [ ] Can I implement dependency injection with decorators?
- [ ] Do I know how to test decorated classes?

## Reflection Questions 🤔

1. How do decorators enable separation of concerns?
2. When would you use method decorators vs property decorators?
3. What are the performance implications of decorators?
4. How do you handle errors in decorators?
5. What's the difference between decorator factory and simple decorator?
6. How can decorators be used in framework design?
7. What are the limitations of decorators in TypeScript?