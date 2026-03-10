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