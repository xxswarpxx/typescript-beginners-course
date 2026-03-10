# Task Manager - Requirements Specification

## 1. Functional Requirements

### 1.1 Task Management

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| T1 | Create task with title, description, priority | Must | |
| T2 | Set task due date and assignee | Must | |
| T3 | Update task details | Must | |
| T4 | Delete task | Must | |
| T5 | Change task status (Todo, In Progress, Review, Done) | Must | |
| T6 | Add tags to tasks | Should | |
| T7 | Set task dependencies | Could | |
| T8 | Create recurring tasks | Could | |
| T9 | Estimate and track time | Could | |

### 1.2 Project Management

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| P1 | Create project with name and description | Must | |
| P2 | Add/remove tasks to project | Must | |
| P3 | View project progress | Must | |
| P4 | Set project deadline | Should | |
| P5 | Add project members | Should | |
| P6 | Archive/completed projects | Should | |
| P7 | Project templates | Could | |

### 1.3 User Management

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| U1 | Create user with username, email, role | Must | |
| U2 | Assign tasks to users | Must | |
| U3 | View user tasks | Must | |
| U4 | Different user roles (Admin, Manager, Member) | Should | |
| U5 | User activity tracking | Could | |
| U6 | User permissions per project | Could | |

### 1.4 Comments and Attachments

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| C1 | Add comment to task | Must | |
| C2 | Edit/delete comment | Should | |
| C3 | Upload attachment to task | Should | |
| C4 | View comment history | Could | |
| C5 | Mention users in comments | Could | |

### 1.5 Search and Filtering

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| S1 | Search tasks by title/description | Must | |
| S2 | Filter by status | Must | |
| S3 | Filter by priority | Must | |
| S4 | Filter by assignee | Must | |
| S5 | Filter by project | Must | |
| S6 | Sort by date, priority, status | Should | |
| S7 | Advanced search with multiple criteria | Could | |

### 1.6 Reports

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| R1 | Generate task summary report | Should | |
| R2 | Generate project progress report | Should | |
| R3 | Export to CSV | Could | |
| R4 | Export to JSON | Could | |
| R5 | Export to Markdown | Could | |

### 1.7 Data Management

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| D1 | Save data to JSON file | Must | |
| D2 | Load data from JSON file | Must | |
| D3 | Automatic backup | Could | |
| D4 | Import/Export data | Could | |

## 2. Non-Functional Requirements

### 2.1 Performance

| ID | Requirement | Target |
|----|------------|--------|
| NF1 | Task creation time | < 100ms |
| NF2 | Search response time | < 200ms |
| NF3 | Load time for 1000 tasks | < 1s |
| NF4 | Save time for 1000 tasks | < 1s |

### 2.2 Usability

| ID | Requirement |
|----|------------|
| NF5 | Clear menu navigation |
| NF6 | Informative error messages |
| NF7 | Confirmation for destructive actions |
| NF8 | Help command available |

### 2.3 Reliability

| ID | Requirement |
|----|------------|
| NF9 | No data loss on crashes |
| NF10 | Validate all user input |
| NF11 | Handle file system errors gracefully |
| NF12 | Prevent duplicate IDs |

### 2.4 Maintainability

| ID | Requirement |
|----|------------|
| NF13 | Code follows TypeScript best practices |
| NF14 | Proper error handling with custom errors |
| NF15 | Comprehensive documentation |
| NF16 | Unit test coverage > 80% |

## 3. Technical Requirements

### 3.1 Dependencies

```json
{
  "dependencies": {
    "typescript": "^5.0.0",
    "ts-node": "^10.9.0",
    "@types/node": "^20.0.0",
    "chalk": "^5.0.0",
    "commander": "^11.0.0",
    "inquirer": "^9.0.0",
    "uuid": "^9.0.0",
    "date-fns": "^2.30.0"
  },
  "devDependencies": {
    "@types/uuid": "^9.0.0",
    "@types/inquirer": "^9.0.0",
    "@types/jest": "^29.0.0",
    "jest": "^29.0.0",
    "ts-jest": "^29.0.0",
    "eslint": "^8.0.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "prettier": "^3.0.0"
  }
}
```

### 3.2 TypeScript Configuration

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "**/*.test.ts"]
}
```

### 3.3 Project Structure

```
task-manager/
├── src/
│   ├── index.ts                 # Entry point
│   ├── classes/
│   │   ├── Task.ts
│   │   ├── Project.ts
│   │   ├── User.ts
│   │   ├── Comment.ts
│   │   ├── Attachment.ts
│   │   ├── TaskManager.ts
│   │   ├── StorageService.ts
│   │   ├── ReportGenerator.ts
│   │   └── SearchEngine.ts
│   ├── interfaces/
│   │   ├── task.interface.ts
│   │   ├── project.interface.ts
│   │   ├── user.interface.ts
│   │   └── index.ts
│   ├── types/
│   │   ├── enums.ts
│   │   └── types.ts
│   ├── decorators/
│   │   ├── logging.decorator.ts
│   │   ├── authorization.decorator.ts
│   │   ├── validation.decorator.ts
│   │   └── cache.decorator.ts
│   ├── utils/
│   │   ├── logger.ts
│   │   ├── validator.ts
│   │   └── helpers.ts
│   └── errors/
│       └── custom-errors.ts
├── data/
│   └── tasks.json
├── tests/
│   ├── unit/
│   └── integration/
├── docs/
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore
```

## 4. API Design

### 4.1 TaskManager Class

```typescript
class TaskManager {
    // Task operations
    createTask(data: CreateTaskDTO): Task
    getTask(id: string): Task | undefined
    updateTask(id: string, updates: UpdateTaskDTO): Task
    deleteTask(id: string): boolean
    getTasks(filter?: TaskFilter): Task[]
    
    // Project operations
    createProject(data: CreateProjectDTO): Project
    getProject(id: string): Project | undefined
    updateProject(id: string, updates: UpdateProjectDTO): Project
    deleteProject(id: string): boolean
    addTaskToProject(projectId: string, taskId: string): void
    removeTaskFromProject(projectId: string, taskId: string): void
    
    // User operations
    createUser(data: CreateUserDTO): User
    getUser(id: string): User | undefined
    updateUser(id: string, updates: UpdateUserDTO): User
    deleteUser(id: string): boolean
    assignTask(taskId: string, userId: string): void
    
    // Comment operations
    addComment(taskId: string, comment: CreateCommentDTO): Comment
    deleteComment(taskId: string, commentId: string): boolean
    
    // Search and filter
    search(query: string): Task[]
    filter(filter: TaskFilter): Task[]
    
    // Reports
    generateTaskReport(options?: ReportOptions): string
    generateProjectReport(projectId: string): string
    
    // Data persistence
    save(): Promise<void>
    load(): Promise<void>
}
```

## 5. Validation Rules

### 5.1 Task Validation
- Title required, min 3 chars, max 200 chars
- Description optional, max 2000 chars
- Due date must be future date
- Priority must be one of enum values
- Status must be one of enum values
- Tags must be unique, max 10 tags

### 5.2 User Validation
- Username required, min 3 chars, max 50 chars
- Email must be valid format
- Role must be one of enum values
- No duplicate usernames or emails

### 5.3 Project Validation
- Name required, min 3 chars, max 100 chars
- Deadline must be future date
- Owner must exist
- No duplicate project names

## 6. Error Codes

| Code | Description |
|------|-------------|
| T001 | Task not found |
| T002 | Invalid task data |
| T003 | Duplicate task ID |
| P001 | Project not found |
| P002 | Invalid project data |
| P003 | Duplicate project name |
| U001 | User not found |
| U002 | Invalid user data |
| U003 | Duplicate username/email |
| A001 | Unauthorized action |
| A002 | Permission denied |
| V001 | Validation failed |
| S001 | Save failed |
| L001 | Load failed |