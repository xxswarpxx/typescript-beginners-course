# Task Manager - Solution Overview

## Architecture Design 🏗️

The Task Manager application follows a modular architecture with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                        User Interface                        │
│                      (Command Line Menu)                      │
└─────────────────────────┬───────────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────────┐
│                      TaskManager (Facade)                     │
│                  Coordinates all operations                   │
└─────┬────────────────────┬────────────────────┬──────────────┘
      │                    │                    │
┌─────▼──────┐      ┌──────▼─────┐       ┌─────▼──────┐
│   Tasks    │      │  Projects  │       │   Users    │
│ Management │      │ Management │       │ Management │
└─────┬──────┘      └──────┬─────┘       └─────┬──────┘
      │                    │                    │
┌─────▼────────────────────▼────────────────────▼──────┐
│                    StorageService                       │
│                 (JSON File Persistence)                  │
└──────────────────────────────────────────────────────────┘
```

## Class Diagram 📊

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│      Task       │       │     Project     │       │      User       │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ - id: string    │       │ - id: string    │       │ - id: string    │
│ - title: string │       │ - name: string  │       │ - username: string
│ - description   │       │ - description   │       │ - email: string │
│ - status        │       │ - tasks: Task[] │       │ - role: Role    │
│ - priority      │◄──────│ - owner: User   │──────►│ - tasks: string[]
│ - dueDate       │       │ - members: User[]│       │ - createdAt    │
│ - assignedTo    │       │ - createdAt     │       └─────────────────┘
│ - comments      │       │ - deadline      │
│ - attachments   │       └─────────────────┘
│ - tags          │
└─────────────────┘
       ▲
       │
┌──────┴──────┐  ┌─────────────────┐  ┌─────────────────┐
│   Comment    │  │   Attachment    │  │   TaskManager   │
├──────────────┤  ├─────────────────┤  ├─────────────────┤
│ - id: string │  │ - id: string    │  │ - tasks: Map    │
│ - text       │  │ - filename      │  │ - projects: Map │
│ - author     │──│ - path          │──│ - users: Map    │
│ - createdAt  │  │ - size          │  │ + createTask()  │
└──────────────┘  │ - uploadedBy    │  │ + assignTask()  │
                  │ - uploadedAt    │  │ + search()      │
                  └─────────────────┘  └─────────────────┘
```

## Design Patterns Used 🎨

### 1. Facade Pattern
The `TaskManager` class acts as a facade, providing a simplified interface to the complex subsystem of tasks, projects, and users.

```typescript
class TaskManager {
    // Simplified interface for all operations
    createTask(data: CreateTaskDTO): Task { /* ... */ }
    assignTask(taskId: string, userId: string): void { /* ... */ }
    // ...
}
```

### 2. Repository Pattern
`StorageService` implements repository pattern for data persistence.

```typescript
class StorageService {
    private data: {
        tasks: Map<string, Task>;
        projects: Map<string, Project>;
        users: Map<string, User>;
    };
    
    async save(): Promise<void> { /* ... */ }
    async load(): Promise<void> { /* ... */ }
}
```

### 3. Factory Pattern
Static factory methods for creating entities with validation.

```typescript
class Task {
    static create(data: CreateTaskDTO): Task {
        // Validate and create
        return new Task(/* ... */);
    }
}
```

### 4. Strategy Pattern
Search and filter strategies for different criteria.

```typescript
interface SearchStrategy {
    search(tasks: Task[], query: string): Task[];
}

class TitleSearchStrategy implements SearchStrategy {
    search(tasks: Task[], query: string): Task[] {
        return tasks.filter(t => t.title.includes(query));
    }
}
```

### 5. Observer Pattern
Event system for task changes and notifications.

```typescript
interface Observer {
    update(event: TaskEvent): void;
}

class TaskManager extends Subject {
    private observers: Observer[] = [];
    
    addObserver(observer: Observer): void { /* ... */ }
    notifyObservers(event: TaskEvent): void { /* ... */ }
}
```

### 6. Decorator Pattern
TypeScript decorators for cross-cutting concerns.

```typescript
function log(target: any, key: string, descriptor: PropertyDescriptor) {
    // Log method calls
}

function authorize(role: UserRole) {
    return function(target: any, key: string, descriptor: PropertyDescriptor) {
        // Check authorization
    };
}
```

## Data Flow 🔄

```
1. User Input → CLI Menu → TaskManager
2. TaskManager validates input → creates/modifies entities
3. Entities stored in memory maps
4. Changes trigger StorageService.save()
5. Search/Filter queries processed
6. Results displayed to user
```

## Key Implementation Decisions 💡

### 1. Use of Maps for Storage
```typescript
private tasks: Map<string, Task> = new Map();
private projects: Map<string, Project> = new Map();
private users: Map<string, User> = new Map();
```
**Why**: O(1) lookup time by ID

### 2. Immutable Entities
```typescript
class Task {
    readonly id: string;
    readonly createdAt: Date;
    
    update(updates: Partial<Task>): Task {
        return new Task({ ...this, ...updates, updatedAt: new Date() });
    }
}
```
**Why**: Prevents accidental mutations, easier testing

### 3. DTOs for Data Transfer
```typescript
interface CreateTaskDTO {
    title: string;
    description?: string;
    priority: TaskPriority;
    dueDate?: Date;
    assignedTo?: string;
    tags?: string[];
}
```
**Why**: Clear contract for operations, validation separation

### 4. Custom Error Classes
```typescript
class TaskNotFoundError extends Error {
    constructor(id: string) {
        super(`Task with ID ${id} not found`);
        this.name = 'TaskNotFoundError';
    }
}
```
**Why**: Better error handling, specific error types

### 5. Generic Repository
```typescript
class BaseRepository<T extends Identifiable> {
    protected items: Map<string, T> = new Map();
    
    find(id: string): T | undefined { /* ... */ }
    findAll(): T[] { /* ... */ }
    save(item: T): T { /* ... */ }
    delete(id: string): boolean { /* ... */ }
}
```
**Why**: Reusable CRUD operations

## Testing Strategy 🧪

### Unit Tests
- Test each class independently
- Mock dependencies
- Test edge cases
- Validate business rules

```typescript
describe('Task', () => {
    it('should create task with valid data', () => {
        const task = Task.create({
            title: 'Test Task',
            priority: TaskPriority.High
        });
        expect(task.title).toBe('Test Task');
    });
    
    it('should throw on invalid data', () => {
        expect(() => {
            Task.create({ title: '' });
        }).toThrow();
    });
});
```

### Integration Tests
- Test TaskManager with real StorageService
- Test data persistence
- Test complex workflows

### Performance Tests
- Load testing with many tasks
- Search performance
- Save/load times

## Security Considerations 🔒

1. **Input Validation**: All user input validated
2. **Authorization**: Role-based access control
3. **Data Sanitization**: Escape output
4. **File System**: Secure file operations
5. **Error Messages**: Don't leak sensitive info

## Performance Optimizations ⚡

1. **Indexing**: Maps for O(1) lookup
2. **Caching**: Memoize expensive operations
3. **Lazy Loading**: Load data on demand
4. **Batch Operations**: Bulk save/update
5. **Search Indexing**: Pre-compute search indices

## Extension Points 🔌

The system is designed to be extended:

1. **New Storage Backends**: Database, cloud storage
2. **REST API**: Express.js integration
3. **Web Interface**: React/Vue frontend
4. **Mobile App**: React Native
5. **Notifications**: Email, Slack, SMS
6. **Analytics**: Time tracking, reporting

## Common Pitfalls ⚠️

1. **Not validating input** - Always validate!
2. **Mixing concerns** - Keep classes focused
3. **Ignoring errors** - Handle all errors gracefully
4. **Poor error messages** - Be specific about what went wrong
5. **No tests** - Test all critical paths
6. **Hardcoded values** - Use constants/enums
7. **Tight coupling** - Use dependency injection

## Success Criteria ✅

Your implementation is successful if:

- ✅ All core features work
- ✅ Code is well-organized with proper separation
- ✅ Types are used effectively
- ✅ Error handling is comprehensive
- ✅ Tests pass with good coverage
- ✅ Documentation is complete
- ✅ Application is user-friendly

## Sample Workflow 📝

```typescript
// Initialize application
const taskManager = new TaskManager();
await taskManager.load();

// Create user
const user = taskManager.createUser({
    username: 'john.doe',
    email: 'john@example.com',
    role: UserRole.Manager
});

// Create project
const project = taskManager.createProject({
    name: 'Q4 Development',
    description: 'Tasks for Q4 2024',
    owner: user.id
});

// Create tasks
const task1 = taskManager.createTask({
    title: 'Design database schema',
    priority: TaskPriority.High,
    projectId: project.id,
    assignedTo: user.id
});

const task2 = taskManager.createTask({
    title: 'Implement authentication',
    priority: TaskPriority.Critical,
    projectId: project.id,
    assignedTo: user.id
});

// Assign tasks
taskManager.assignTask(task1.id, user.id);
taskManager.assignTask(task2.id, user.id);

// Update status
taskManager.updateTask(task1.id, { status: TaskStatus.InProgress });

// Add comment
taskManager.addComment(task1.id, {
    text: 'Started working on this',
    author: user.id
});

// Save data
await taskManager.save();

// Search
const results = taskManager.search('database');
console.log(`Found ${results.length} tasks`);
```

## Conclusion 🎉

This project demonstrates all key TypeScript concepts in a real-world application. The modular design, strong typing, and comprehensive testing make it a robust foundation for further development. Good luck with your implementation!