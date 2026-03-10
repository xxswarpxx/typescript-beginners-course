import { v4 as uuidv4 } from 'uuid';
import { UserRole } from '../types/enums';
import { IUser, CreateUserDTO, UpdateUserDTO } from '../interfaces/user.interface';

export class User implements IUser {
    readonly id: string;
    readonly createdAt: Date;
    private _username: string;
    private _email: string;
    private _role: UserRole;
    private _tasks: string[];

    constructor(data: CreateUserDTO) {
        this.id = uuidv4();
        this.createdAt = new Date();
        this._username = data.username;
        this._email = data.email;
        this._role = data.role;
        this._tasks = [];

        this.validate();
    }

    // Getters
    get username(): string { return this._username; }
    get email(): string { return this._email; }
    get role(): UserRole { return this._role; }
    get tasks(): string[] { return [...this._tasks]; }

    // Setters with validation
    set username(value: string) {
        if (!value || value.trim().length < 3) {
            throw new Error('Username must be at least 3 characters long');
        }
        if (value.length > 50) {
            throw new Error('Username must not exceed 50 characters');
        }
        if (!/^[a-zA-Z0-9_]+$/.test(value)) {
            throw new Error('Username can only contain letters, numbers, and underscores');
        }
        this._username = value;
    }

    set email(value: string) {
        if (!value || !this.isValidEmail(value)) {
            throw new Error('Invalid email format');
        }
        this._email = value;
    }

    set role(value: UserRole) {
        this._role = value;
    }

    // Role-based permissions
    hasPermission(permission: string): boolean {
        const permissions = {
            [UserRole.Admin]: [
                'CREATE_TASK', 'UPDATE_TASK', 'DELETE_TASK', 'ASSIGN_TASK',
                'CREATE_PROJECT', 'UPDATE_PROJECT', 'DELETE_PROJECT',
                'MANAGE_USERS', 'VIEW_REPORTS'
            ],
            [UserRole.Manager]: [
                'CREATE_TASK', 'UPDATE_TASK', 'ASSIGN_TASK',
                'CREATE_PROJECT', 'UPDATE_PROJECT',
                'VIEW_REPORTS'
            ],
            [UserRole.Member]: [
                'CREATE_TASK', 'UPDATE_TASK',
                'VIEW_REPORTS'
            ],
            [UserRole.Viewer]: [
                'VIEW_REPORTS'
            ]
        };

        return permissions[this._role]?.includes(permission) || false;
    }

    // Task management
    assignTask(taskId: string): void {
        if (!this._tasks.includes(taskId)) {
            this._tasks.push(taskId);
        }
    }

    unassignTask(taskId: string): boolean {
        const index = this._tasks.indexOf(taskId);
        if (index === -1) return false;
        this._tasks.splice(index, 1);
        return true;
    }

    hasTask(taskId: string): boolean {
        return this._tasks.includes(taskId);
    }

    get taskCount(): number {
        return this._tasks.length;
    }

    // Update methods
    update(updates: UpdateUserDTO): void {
        if (updates.username !== undefined) this.username = updates.username;
        if (updates.email !== undefined) this.email = updates.email;
        if (updates.role !== undefined) this.role = updates.role;
    }

    // Validation
    private validate(): void {
        if (!this._username || this._username.length < 3) {
            throw new Error('Username must be at least 3 characters long');
        }
        if (this._username.length > 50) {
            throw new Error('Username must not exceed 50 characters');
        }
        if (!/^[a-zA-Z0-9_]+$/.test(this._username)) {
            throw new Error('Username can only contain letters, numbers, and underscores');
        }
        if (!this.isValidEmail(this._email)) {
            throw new Error('Invalid email format');
        }
    }

    private isValidEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Factory methods
    static create(data: CreateUserDTO): User {
        return new User(data);
    }

    static createAdmin(username: string, email: string): User {
        return new User({
            username,
            email,
            role: UserRole.Admin
        });
    }

    // Serialization
    toJSON() {
        return {
            id: this.id,
            username: this._username,
            email: this._email,
            role: this._role,
            createdAt: this.createdAt,
            tasks: this._tasks
        };
    }

    // String representation
    toString(): string {
        const roleEmoji = {
            [UserRole.Admin]: '👑',
            [UserRole.Manager]: '🎯',
            [UserRole.Member]: '👤',
            [UserRole.Viewer]: '👁️'
        };

        return `${roleEmoji[this._role]} ${this._username} (${this._email}) - Tasks: ${this.taskCount}`;
    }

    // Equality
    equals(other: User): boolean {
        return this.id === other.id;
    }
}