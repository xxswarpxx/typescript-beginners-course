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