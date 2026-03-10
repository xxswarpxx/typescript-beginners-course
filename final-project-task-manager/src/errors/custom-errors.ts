export class TaskNotFoundError extends Error {
    constructor(id: string) {
        super(`Task with ID ${id} not found`);
        this.name = 'TaskNotFoundError';
    }
}

export class ProjectNotFoundError extends Error {
    constructor(id: string) {
        super(`Project with ID ${id} not found`);
        this.name = 'ProjectNotFoundError';
    }
}

export class UserNotFoundError extends Error {
    constructor(id: string) {
        super(`User with ID ${id} not found`);
        this.name = 'UserNotFoundError';
    }
}

export class ValidationError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ValidationError';
    }
}

export class AuthorizationError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'AuthorizationError';
    }
}

export class DuplicateResourceError extends Error {
    constructor(resource: string, value: string) {
        super(`${resource} already exists: ${value}`);
        this.name = 'DuplicateResourceError';
    }
}

export class InvalidOperationError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'InvalidOperationError';
    }
}

export class StorageError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'StorageError';
    }
}