import { v4 as uuidv4 } from 'uuid';
import { TaskStatus, TaskPriority } from '../types/enums';
import { ITask, CreateTaskDTO, UpdateTaskDTO } from '../interfaces/task.interface';
import { User } from './User';
import { Comment } from './Comment';
import { Attachment } from './Attachment';

export class Task implements ITask {
    readonly id: string;
    readonly createdAt: Date;
    private _title: string;
    private _description: string;
    private _status: TaskStatus;
    private _priority: TaskPriority;
    private _dueDate?: Date;
    private _updatedAt: Date;
    private _assignedTo?: User;
    private _projectId?: string;
    private _tags: string[];
    private _comments: Comment[];
    private _attachments: Attachment[];
    private _dependencies: string[];
    private _estimatedHours?: number;
    private _actualHours?: number;

    constructor(data: CreateTaskDTO) {
        this.id = uuidv4();
        this.createdAt = new Date();
        this._updatedAt = new Date();
        this._title = data.title;
        this._description = data.description || '';
        this._status = TaskStatus.Todo;
        this._priority = data.priority;
        this._dueDate = data.dueDate;
        this._projectId = data.projectId;
        this._tags = data.tags || [];
        this._comments = [];
        this._attachments = [];
        this._dependencies = [];
        this._estimatedHours = data.estimatedHours;

        this.validate();
    }

    // Getters
    get title(): string { return this._title; }
    get description(): string { return this._description; }
    get status(): TaskStatus { return this._status; }
    get priority(): TaskPriority { return this._priority; }
    get dueDate(): Date | undefined { return this._dueDate; }
    get updatedAt(): Date { return this._updatedAt; }
    get assignedTo(): User | undefined { return this._assignedTo; }
    get projectId(): string | undefined { return this._projectId; }
    get tags(): string[] { return [...this._tags]; }
    get comments(): Comment[] { return [...this._comments]; }
    get attachments(): Attachment[] { return [...this._attachments]; }
    get dependencies(): string[] { return [...this._dependencies]; }
    get estimatedHours(): number | undefined { return this._estimatedHours; }
    get actualHours(): number | undefined { return this._actualHours; }

    // Status checks
    get isOverdue(): boolean {
        if (!this._dueDate) return false;
        return new Date() > this._dueDate && this._status !== TaskStatus.Done;
    }

    get isCompleted(): boolean {
        return this._status === TaskStatus.Done;
    }

    get progress(): number {
        switch (this._status) {
            case TaskStatus.Todo: return 0;
            case TaskStatus.InProgress: return 50;
            case TaskStatus.Review: return 75;
            case TaskStatus.Done: return 100;
            case TaskStatus.Archived: return 100;
            default: return 0;
        }
    }

    // Setters with validation
    set title(value: string) {
        if (!value || value.trim().length < 3) {
            throw new Error('Title must be at least 3 characters long');
        }
        if (value.length > 200) {
            throw new Error('Title must not exceed 200 characters');
        }
        this._title = value;
        this._updatedAt = new Date();
    }

    set description(value: string) {
        if (value && value.length > 2000) {
            throw new Error('Description must not exceed 2000 characters');
        }
        this._description = value || '';
        this._updatedAt = new Date();
    }

    set status(value: TaskStatus) {
        this._status = value;
        this._updatedAt = new Date();
    }

    set priority(value: TaskPriority) {
        this._priority = value;
        this._updatedAt = new Date();
    }

    set dueDate(value: Date | undefined) {
        if (value && value < new Date()) {
            throw new Error('Due date must be in the future');
        }
        this._dueDate = value;
        this._updatedAt = new Date();
    }

    set assignedTo(user: User | undefined) {
        this._assignedTo = user;
        this._updatedAt = new Date();
    }

    // Update methods
    update(updates: UpdateTaskDTO): void {
        if (updates.title !== undefined) this.title = updates.title;
        if (updates.description !== undefined) this.description = updates.description;
        if (updates.status !== undefined) this.status = updates.status;
        if (updates.priority !== undefined) this.priority = updates.priority;
        if (updates.dueDate !== undefined) this.dueDate = updates.dueDate;
        if (updates.assignedTo !== undefined) {
            // Note: assignedTo should be User object, but DTO has string ID
            // This will be handled by TaskManager
        }
        if (updates.tags !== undefined) this._tags = updates.tags;
        if (updates.estimatedHours !== undefined) this._estimatedHours = updates.estimatedHours;
        if (updates.actualHours !== undefined) this._actualHours = updates.actualHours;
        
        this._updatedAt = new Date();
        this.validate();
    }

    // Tag management
    addTag(tag: string): void {
        if (!tag || tag.trim().length === 0) {
            throw new Error('Tag cannot be empty');
        }
        if (this._tags.length >= 10) {
            throw new Error('Maximum 10 tags allowed');
        }
        if (!this._tags.includes(tag)) {
            this._tags.push(tag);
            this._updatedAt = new Date();
        }
    }

    removeTag(tag: string): boolean {
        const index = this._tags.indexOf(tag);
        if (index === -1) return false;
        this._tags.splice(index, 1);
        this._updatedAt = new Date();
        return true;
    }

    // Comment management
    addComment(comment: Comment): void {
        this._comments.push(comment);
        this._updatedAt = new Date();
    }

    removeComment(commentId: string): boolean {
        const index = this._comments.findIndex(c => c.id === commentId);
        if (index === -1) return false;
        this._comments.splice(index, 1);
        this._updatedAt = new Date();
        return true;
    }

    getComment(commentId: string): Comment | undefined {
        return this._comments.find(c => c.id === commentId);
    }

    // Attachment management
    addAttachment(attachment: Attachment): void {
        this._attachments.push(attachment);
        this._updatedAt = new Date();
    }

    removeAttachment(attachmentId: string): boolean {
        const index = this._attachments.findIndex(a => a.id === attachmentId);
        if (index === -1) return false;
        this._attachments.splice(index, 1);
        this._updatedAt = new Date();
        return true;
    }

    getAttachment(attachmentId: string): Attachment | undefined {
        return this._attachments.find(a => a.id === attachmentId);
    }

    // Dependency management
    addDependency(taskId: string): void {
        if (taskId === this.id) {
            throw new Error('Task cannot depend on itself');
        }
        if (!this._dependencies.includes(taskId)) {
            this._dependencies.push(taskId);
            this._updatedAt = new Date();
        }
    }

    removeDependency(taskId: string): boolean {
        const index = this._dependencies.indexOf(taskId);
        if (index === -1) return false;
        this._dependencies.splice(index, 1);
        this._updatedAt = new Date();
        return true;
    }

    hasDependency(taskId: string): boolean {
        return this._dependencies.includes(taskId);
    }

    areDependenciesCompleted(taskManager: any): boolean {
        for (const depId of this._dependencies) {
            const task = taskManager.getTask(depId);
            if (!task || !task.isCompleted) {
                return false;
            }
        }
        return true;
    }

    // Time tracking
    addTime(hours: number): void {
        if (hours <= 0) {
            throw new Error('Hours must be positive');
        }
        this._actualHours = (this._actualHours || 0) + hours;
        this._updatedAt = new Date();
    }

    // Validation
    private validate(): void {
        if (!this._title || this._title.trim().length < 3) {
            throw new Error('Title must be at least 3 characters long');
        }
        if (this._title.length > 200) {
            throw new Error('Title must not exceed 200 characters');
        }
        if (this._description && this._description.length > 2000) {
            throw new Error('Description must not exceed 2000 characters');
        }
        if (this._dueDate && this._dueDate < new Date()) {
            throw new Error('Due date must be in the future');
        }
        if (this._tags.length > 10) {
            throw new Error('Maximum 10 tags allowed');
        }
    }

    // Factory method
    static create(data: CreateTaskDTO): Task {
        return new Task(data);
    }

    // Serialization
    toJSON() {
        return {
            id: this.id,
            title: this._title,
            description: this._description,
            status: this._status,
            priority: this._priority,
            dueDate: this._dueDate,
            createdAt: this.createdAt,
            updatedAt: this._updatedAt,
            assignedTo: this._assignedTo?.id,
            projectId: this._projectId,
            tags: this._tags,
            comments: this._comments.map(c => c.id),
            attachments: this._attachments.map(a => a.id),
            dependencies: this._dependencies,
            estimatedHours: this._estimatedHours,
            actualHours: this._actualHours
        };
    }

    // String representation
    toString(): string {
        const statusEmoji = {
            [TaskStatus.Todo]: '📝',
            [TaskStatus.InProgress]: '🔄',
            [TaskStatus.Review]: '👀',
            [TaskStatus.Done]: '✅',
            [TaskStatus.Archived]: '📦'
        };

        const priorityEmoji = {
            [TaskPriority.Low]: '🟢',
            [TaskPriority.Medium]: '🟡',
            [TaskPriority.High]: '🟠',
            [TaskPriority.Critical]: '🔴'
        };

        const overdue = this.isOverdue ? ' ⚠️ OVERDUE' : '';
        const assigned = this._assignedTo ? ` to ${this._assignedTo.username}` : '';

        return `${statusEmoji[this._status]} ${priorityEmoji[this._priority]} ${this._title}${assigned}${overdue}`;
    }
}