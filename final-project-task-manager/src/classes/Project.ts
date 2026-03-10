import { v4 as uuidv4 } from 'uuid';
import { ProjectStatus } from '../types/enums';
import { IProject, CreateProjectDTO, UpdateProjectDTO, ProjectProgress } from '../interfaces/project.interface';
import { Task } from './Task';
import { User } from './User';

export class Project implements IProject {
    readonly id: string;
    readonly createdAt: Date;
    private _name: string;
    private _description: string;
    private _tasks: Task[];
    private _owner: User;
    private _members: User[];
    private _deadline?: Date;
    private _status: ProjectStatus;

    constructor(data: CreateProjectDTO, owner: User) {
        this.id = uuidv4();
        this.createdAt = new Date();
        this._name = data.name;
        this._description = data.description;
        this._owner = owner;
        this._tasks = [];
        this._members = [owner];
        this._deadline = data.deadline;
        this._status = ProjectStatus.Active;

        this.validate();
    }

    // Getters
    get name(): string { return this._name; }
    get description(): string { return this._description; }
    get tasks(): Task[] { return [...this._tasks]; }
    get owner(): User { return this._owner; }
    get members(): User[] { return [...this._members]; }
    get deadline(): Date | undefined { return this._deadline; }
    get status(): ProjectStatus { return this._status; }

    // Computed properties
    get taskCount(): number {
        return this._tasks.length;
    }

    get completedTasks(): Task[] {
        return this._tasks.filter(t => t.isCompleted);
    }

    get completedCount(): number {
        return this.completedTasks.length;
    }

    get progress(): ProjectProgress {
        const byPriority: Record<string, { total: number; completed: number }> = {};
        
        for (const task of this._tasks) {
            if (!byPriority[task.priority]) {
                byPriority[task.priority] = { total: 0, completed: 0 };
            }
            byPriority[task.priority].total++;
            if (task.isCompleted) {
                byPriority[task.priority].completed++;
            }
        }

        return {
            totalTasks: this.taskCount,
            completed: this.completedCount,
            inProgress: this._tasks.filter(t => t.status === 'IN_PROGRESS').length,
            todo: this._tasks.filter(t => t.status === 'TODO').length,
            archived: this._tasks.filter(t => t.status === 'ARCHIVED').length,
            byPriority,
            percentComplete: this.taskCount ? (this.completedCount / this.taskCount) * 100 : 0
        };
    }

    get isOverdue(): boolean {
        if (!this._deadline) return false;
        return new Date() > this._deadline && this._status !== ProjectStatus.Completed;
    }

    // Setters with validation
    set name(value: string) {
        if (!value || value.trim().length < 3) {
            throw new Error('Project name must be at least 3 characters long');
        }
        if (value.length > 100) {
            throw new Error('Project name must not exceed 100 characters');
        }
        this._name = value;
    }

    set description(value: string) {
        this._description = value;
    }

    set deadline(value: Date | undefined) {
        if (value && value < new Date()) {
            throw new Error('Deadline must be in the future');
        }
        this._deadline = value;
    }

    set status(value: ProjectStatus) {
        this._status = value;
    }

    // Task management
    addTask(task: Task): void {
        if (this._tasks.some(t => t.id === task.id)) {
            throw new Error(`Task ${task.id} already exists in project`);
        }
        this._tasks.push(task);
        task['_projectId'] = this.id;
    }

    removeTask(taskId: string): boolean {
        const index = this._tasks.findIndex(t => t.id === taskId);
        if (index === -1) return false;
        const task = this._tasks[index];
        task['_projectId'] = undefined;
        this._tasks.splice(index, 1);
        return true;
    }

    getTask(taskId: string): Task | undefined {
        return this._tasks.find(t => t.id === taskId);
    }

    hasTask(taskId: string): boolean {
        return this._tasks.some(t => t.id === taskId);
    }

    // Member management
    addMember(user: User): void {
        if (!this._members.some(m => m.id === user.id)) {
            this._members.push(user);
        }
    }

    removeMember(userId: string): boolean {
        if (this._owner.id === userId) {
            throw new Error('Cannot remove project owner');
        }
        const index = this._members.findIndex(m => m.id === userId);
        if (index === -1) return false;
        this._members.splice(index, 1);
        return true;
    }

    isMember(userId: string): boolean {
        return this._members.some(m => m.id === userId);
    }

    // Update methods
    update(updates: UpdateProjectDTO): void {
        if (updates.name !== undefined) this.name = updates.name;
        if (updates.description !== undefined) this.description = updates.description;
        if (updates.deadline !== undefined) this.deadline = updates.deadline;
        if (updates.status !== undefined) this.status = updates.status;
    }

    // Transfer ownership
    transferOwnership(newOwner: User): void {
        if (!this.isMember(newOwner.id)) {
            throw new Error('New owner must be a project member');
        }
        this._owner = newOwner;
    }

    // Validation
    private validate(): void {
        if (!this._name || this._name.length < 3) {
            throw new Error('Project name must be at least 3 characters long');
        }
        if (this._name.length > 100) {
            throw new Error('Project name must not exceed 100 characters');
        }
        if (this._deadline && this._deadline < new Date()) {
            throw new Error('Deadline must be in the future');
        }
    }

    // Factory method
    static create(data: CreateProjectDTO, owner: User): Project {
        return new Project(data, owner);
    }

    // Serialization
    toJSON() {
        return {
            id: this.id,
            name: this._name,
            description: this._description,
            tasks: this._tasks.map(t => t.id),
            owner: this._owner.id,
            members: this._members.map(m => m.id),
            createdAt: this.createdAt,
            deadline: this._deadline,
            status: this._status
        };
    }

    // String representation
    toString(): string {
        const statusEmoji = {
            [ProjectStatus.Active]: '🟢',
            [ProjectStatus.Completed]: '✅',
            [ProjectStatus.Archived]: '📦',
            [ProjectStatus.OnHold]: '⏸️'
        };

        const progress = this.progress.percentComplete.toFixed(1);
        const overdue = this.isOverdue ? ' ⚠️ OVERDUE' : '';

        return `${statusEmoji[this._status]} ${this._name} - ${this.completedCount}/${this.taskCount} (${progress}%)${overdue}`;
    }
}