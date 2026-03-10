# Task Manager - Step by Step Implementation Guide

## Phase 1: Project Setup 🚀

### Step 1.1: Initialize Project

```bash
# Create project directory
mkdir task-manager
cd task-manager

# Initialize npm
npm init -y

# Install dependencies
npm install typescript ts-node @types/node chalk commander inquirer uuid date-fns
npm install -D @types/uuid @types/inquirer jest ts-jest @types/jest eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser prettier

# Initialize TypeScript
npx tsc --init
```

### Step 1.2: Configure TypeScript

Create `tsconfig.json`:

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

### Step 1.3: Configure package.json scripts

```json
{
  "scripts": {
    "start": "node dist/index.js",
    "dev": "ts-node src/index.ts",
    "build": "tsc",
    "watch": "tsc --watch",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "lint": "eslint src/**/*.ts",
    "format": "prettier --write src/**/*.ts"
  }
}
```

## Phase 2: Create Core Types and Enums 📝

### Step 2.1: Create Enums

Create `src/types/enums.ts`:

```typescript
export enum TaskStatus {
    Todo = "TODO",
    InProgress = "IN_PROGRESS",
    Review = "REVIEW",
    Done = "DONE",
    Archived = "ARCHIVED"
}

export enum TaskPriority {
    Low = "LOW",
    Medium = "MEDIUM",
    High = "HIGH",
    Critical = "CRITICAL"
}

export enum UserRole {
    Admin = "ADMIN",
    Manager = "MANAGER",
    Member = "MEMBER",
    Viewer = "VIEWER"
}

export enum ProjectStatus {
    Active = "ACTIVE",
    Completed = "COMPLETED",
    Archived = "ARCHIVED",
    OnHold = "ON_HOLD"
}

export enum Permission {
    CreateTask = "CREATE_TASK",
    UpdateTask = "UPDATE_TASK",
    DeleteTask = "DELETE_TASK",
    AssignTask = "ASSIGN_TASK",
    CreateProject = "CREATE_PROJECT",
    UpdateProject = "UPDATE_PROJECT",
    DeleteProject = "DELETE_PROJECT",
    ManageUsers = "MANAGE_USERS",
    ViewReports = "VIEW_REPORTS"
}
```

### Step 2.2: Create Interfaces

Create `src/interfaces/task.interface.ts`:

```typescript
import { TaskStatus, TaskPriority } from '../types/enums';
import { User } from '../classes/User';
import { Comment } from '../classes/Comment';
import { Attachment } from '../classes/Attachment';

export interface ITask {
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
    dependencies: string[];
    estimatedHours?: number;
    actualHours?: number;
}

export interface CreateTaskDTO {
    title: string;
    description?: string;
    priority: TaskPriority;
    dueDate?: Date;
    assignedTo?: string;
    projectId?: string;
    tags?: string[];
    estimatedHours?: number;
}

export interface UpdateTaskDTO {
    title?: string;
    description?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
    assignedTo?: string;
    tags?: string[];
    estimatedHours?: number;
    actualHours?: number;
}

export interface TaskFilter {
    status?: TaskStatus[];
    priority?: TaskPriority[];
    assignedTo?: string[];
    projectId?: string;
    tags?: string[];
    dueDateBefore?: Date;
    dueDateAfter?: Date;
    search?: string;
}
```

Create `src/interfaces/project.interface.ts`:

```typescript
import { ProjectStatus } from '../types/enums';
import { Task } from '../classes/Task';
import { User } from '../classes/User';

export interface IProject {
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

export interface CreateProjectDTO {
    name: string;
    description: string;
    owner: string;
    deadline?: Date;
}

export interface UpdateProjectDTO {
    name?: string;
    description?: string;
    deadline?: Date;
    status?: ProjectStatus;
}

export interface ProjectProgress {
    totalTasks: number;
    completed: number;
    inProgress: number;
    todo: number;
    archived: number;
    byPriority: Record<string, { total: number; completed: number }>;
    percentComplete: number;
}
```

Create `src/interfaces/user.interface.ts`:

```typescript
import { UserRole } from '../types/enums';

export interface IUser {
    id: string;
    username: string;
    email: string;
    role: UserRole;
    createdAt: Date;
    tasks: string[];
}

export interface CreateUserDTO {
    username: string;
    email: string;
    role: UserRole;
}

export interface UpdateUserDTO {
    username?: string;
    email?: string;
    role?: UserRole;
}

export interface UserPermissions {
    [Permission: string]: boolean;
}
```

Create `src/interfaces/index.ts` to re-export all interfaces:

```typescript
export * from './task.interface';
export * from './project.interface';
export * from './user.interface';
```

## Phase 3: Create Base Classes 🏗️

### Step 3.1: Create Comment and Attachment Classes

Create `src/classes/Comment.ts`:

```typescript
import { v4 as uuidv4 } from 'uuid';
import { User } from './User';
import { Attachment } from './Attachment';

export class Comment {
    readonly id: string;
    readonly createdAt: Date;
    private _text: string;
    private _author: User;
    private _attachments: Attachment[];

    constructor(text: string, author: User, attachments: Attachment[] = []) {
        this.id = uuidv4();
        this.createdAt = new Date();
        this._text = text;
        this._author = author;
        this._attachments = attachments;
    }

    get text(): string {
        return this._text;
    }

    get author(): User {
        return this._author;
    }

    get attachments(): Attachment[] {
        return [...this._attachments];
    }

    updateText(newText: string): void {
        if (!newText || newText.trim().length === 0) {
            throw new Error('Comment text cannot be empty');
        }
        this._text = newText;
    }

    addAttachment(attachment: Attachment): void {
        this._attachments.push(attachment);
    }

    removeAttachment(attachmentId: string): boolean {
        const index = this._attachments.findIndex(a => a.id === attachmentId);
        if (index === -1) return false;
        this._attachments.splice(index, 1);
        return true;
    }

    toJSON() {
        return {
            id: this.id,
            text: this._text,
            author: this._author.id,
            createdAt: this.createdAt,
            attachments: this._attachments.map(a => a.id)
        };
    }
}
```

Create `src/classes/Attachment.ts`:

```typescript
import { v4 as uuidv4 } from 'uuid';
import { User } from './User';
import * as path from 'path';

export class Attachment {
    readonly id: string;
    readonly uploadedAt: Date;
    private _filename: string;
    private _path: string;
    private _size: number;
    private _uploadedBy: User;

    constructor(filename: string, path: string, size: number, uploadedBy: User) {
        this.id = uuidv4();
        this.uploadedAt = new Date();
        this._filename = filename;
        this._path = path;
        this._size = size;
        this._uploadedBy = uploadedBy;
    }

    get filename(): string {
        return this._filename;
    }

    get path(): string {
        return this._path;
    }

    get size(): number {
        return this._size;
    }

    get uploadedBy(): User {
        return this._uploadedBy;
    }

    get extension(): string {
        return path.extname(this._filename);
    }

    get sizeFormatted(): string {
        const units = ['B', 'KB', 'MB', 'GB'];
        let size = this._size;
        let unitIndex = 0;
        
        while (size >= 1024 && unitIndex < units.length - 1) {
            size /= 1024;
            unitIndex++;
        }
        
        return `${size.toFixed(1)} ${units[unitIndex]}`;
    }

    toJSON() {
        return {
            id: this.id,
            filename: this._filename,
            path: this._path,
            size: this._size,
            uploadedBy: this._uploadedBy.id,
            uploadedAt: this.uploadedAt
        };
    }
}
```