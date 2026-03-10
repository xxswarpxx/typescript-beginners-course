# Final Project: Task Manager Application 📋

## Project Overview

Build a command-line task manager application that demonstrates all the TypeScript concepts learned throughout the course: types, interfaces, classes, generics, decorators, modules, and advanced types.

## Learning Objectives 🎯

- Apply TypeScript types and interfaces in a real application
- Implement classes with inheritance and polymorphism
- Use generics for reusable components
- Apply decorators for logging and validation
- Organize code using modules
- Handle errors with custom types
- Build a complete, working application

## Project Goals 🚀

Create a task management system that allows users to:
1. Create and manage tasks
2. Organize tasks into projects
3. Assign tasks to users
4. Track task status and priority
5. Add comments and attachments
6. Filter and search tasks
7. Generate reports
8. Save and load data

## Core Features ✨

### 1. Task Management
- Create, read, update, delete tasks
- Set task title, description, due date
- Track task status (Todo, In Progress, Done)
- Set priority (Low, Medium, High, Critical)
- Add tags and categories
- Add comments and attachments

### 2. Project Management
- Create projects
- Organize tasks within projects
- Project progress tracking
- Project deadlines
- Project collaborators

### 3. User Management
- Create users with roles
- Assign tasks to users
- User permissions (Admin, Manager, Member)
- User activity tracking

### 4. Advanced Features
- Task dependencies
- Recurring tasks
- Time tracking
- Task history and audit log
- Search and filtering
- Data persistence (JSON files)
- Export reports (CSV, JSON)

## Technical Requirements 💻

### Required Types/Interfaces

```typescript
interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate?: Date;
    createdAt: Date;
    updatedAt: Date;
    assignedTo?: User;
    projectId?: string;
    tags: string[];
    comments: Comment[];
    attachments: Attachment[];
    dependencies: string[]; // Task IDs
    estimatedHours?: number;
    actualHours?: number;
}

interface Project {
    id: string;
    name: string;
    description: string;
    tasks: Task[];
    owner: User;
    members: User[];
    createdAt: Date;
    deadline?: Date;
    status: ProjectStatus;
}

interface User {
    id: string;
    username: string;
    email: string;
    role: UserRole;
    createdAt: Date;
    tasks: string[]; // Task IDs
}

interface Comment {
    id: string;
    text: string;
    author: User;
    createdAt: Date;
    attachments?: Attachment[];
}

interface Attachment {
    id: string;
    filename: string;
    path: string;
    size: number;
    uploadedBy: User;
    uploadedAt: Date;
}
```

### Required Enums

```typescript
enum TaskStatus {
    Todo = "TODO",
    InProgress = "IN_PROGRESS",
    Review = "REVIEW",
    Done = "DONE",
    Archived = "ARCHIVED"
}

enum TaskPriority {
    Low = "LOW",
    Medium = "MEDIUM",
    High = "HIGH",
    Critical = "CRITICAL"
}

enum UserRole {
    Admin = "ADMIN",
    Manager = "MANAGER",
    Member = "MEMBER",
    Viewer = "VIEWER"
}

enum ProjectStatus {
    Active = "ACTIVE",
    Completed = "COMPLETED",
    Archived = "ARCHIVED",
    OnHold = "ON_HOLD"
}
```

### Required Classes

- `TaskManager` - Main application controller
- `Task` - Task entity class
- `Project` - Project entity class
- `User` - User entity class
- `Comment` - Comment entity class
- `Attachment` - Attachment entity class
- `StorageService` - Data persistence
- `ReportGenerator` - Report generation
- `SearchEngine` - Search functionality

### Required Decorators

- `@log` - Log method calls
- `@measure` - Measure execution time
- `@authorize(role)` - Check user permissions
- `@validate` - Validate input data
- `@cache` - Cache expensive operations

## User Interface 💻

The application will be command-line based with a menu system:

```
=====================================
    TASK MANAGER v1.0
=====================================

Main Menu:
1. Task Management
2. Project Management
3. User Management
4. Search & Reports
5. Data Management
6. Exit

Enter your choice (1-6):
```

### Task Management Menu

```
TASK MANAGEMENT
=====================================
1. Create Task
2. View Tasks
3. Update Task
4. Delete Task
5. Assign Task
6. Add Comment
7. Add Attachment
8. Change Status
9. Back to Main Menu
```

### Project Management Menu

```
PROJECT MANAGEMENT
=====================================
1. Create Project
2. View Projects
3. Update Project
4. Delete Project
5. Add Task to Project
6. View Project Tasks
7. Project Progress
8. Back to Main Menu
```

## Sample Outputs 📋

### Creating a Task

```
Creating New Task
=====================================
Title: Implement login feature
Description: Add user authentication with JWT
Priority (Low/Medium/High/Critical): High
Due Date (YYYY-MM-DD): 2024-12-31
Assigned To (user ID): 2
Tags (comma-separated): auth, security, backend

✅ Task created successfully!
Task ID: TASK-001
```

### Viewing Tasks

```
TASK LIST
=====================================
Filter: All Tasks
Sort: Due Date (ascending)

[TASK-001] Implement login feature
├─ Status: IN_PROGRESS
├─ Priority: 🔴 HIGH
├─ Assigned: john.doe
├─ Due: 2024-12-31 (15 days left)
├─ Tags: auth, security, backend
└─ Comments: 3 | Attachments: 1

[TASK-002] Design database schema
├─ Status: DONE
├─ Priority: 🟡 MEDIUM
├─ Assigned: jane.smith
├─ Due: 2024-11-15 (Completed)
└─ Tags: database, design
```

### Project Progress

```
Project: Q4 Development
=====================================
Progress: ████████░░ 80% complete

Tasks Summary:
├─ Total Tasks: 15
├─ Completed: 12
├─ In Progress: 2
├─ Todo: 1
└─ Archived: 0

Tasks by Priority:
├─ Critical: 3 (3 completed)
├─ High: 5 (4 completed)
├─ Medium: 5 (4 completed)
└─ Low: 2 (1 completed)

Deadline: 2024-12-31 (15 days left)
```

## Evaluation Criteria 📊

| Criteria | Weight | Description |
|----------|--------|-------------|
| TypeScript Usage | 25% | Proper use of types, interfaces, enums |
| OOP Design | 20% | Classes, inheritance, polymorphism |
| Code Organization | 15% | Modules, separation of concerns |
| Error Handling | 10% | Custom errors, validation |
| Documentation | 10% | Comments, README, JSDoc |
| Testing | 10% | Unit tests coverage |
| Bonus Features | 10% | Extra features implemented |

## Bonus Features 🌟

1. **Data Persistence**: Save/load to JSON files
2. **Export Reports**: CSV, JSON, Markdown formats
3. **Recurring Tasks**: Daily, weekly, monthly tasks
4. **Task Dependencies**: Block tasks until dependencies complete
5. **Time Tracking**: Log time spent on tasks
6. **Notifications**: Email/slack notifications
7. **Analytics**: Charts and statistics
8. **Multiple Workspaces**: Separate task spaces
9. **Templates**: Task and project templates
10. **REST API**: HTTP endpoints for external access

## Submission Guidelines 📤

Submit the following:
1. All source code files organized in folders
2. Working application with sample data
3. README with setup instructions
4. Tests demonstrating functionality
5. Sample data file with demo content
6. Screenshots of the application running

## Timeline ⏱️

- **Week 1**: Design and setup, basic types, task management
- **Week 2**: User and project management, data persistence
- **Week 3**: Search, reports, advanced features
- **Week 4**: Testing, documentation, final polish

## Getting Started 🚀

```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install

# Build the project
npm run build

# Run the application
npm start

# Run in development mode
npm run dev

# Run tests
npm test
```

Good luck with your project! 🎉