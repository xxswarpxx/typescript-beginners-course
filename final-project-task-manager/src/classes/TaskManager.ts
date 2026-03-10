import { Task } from './Task';
import { Project } from './Project';
import { User } from './User';
import { Comment } from './Comment';
import { Attachment } from './Attachment';
import { StorageService } from './StorageService';
import { ReportGenerator } from './ReportGenerator';
import { SearchEngine } from './SearchEngine';
import { 
    CreateTaskDTO, UpdateTaskDTO, TaskFilter,
    CreateProjectDTO, UpdateProjectDTO,
    CreateUserDTO, UpdateUserDTO,
    CreateCommentDTO
} from '../interfaces';
import { TaskStatus, TaskPriority, UserRole, ProjectStatus } from '../types/enums';
import { TaskNotFoundError, UserNotFoundError, ProjectNotFoundError } from '../errors/custom-errors';

export class TaskManager {
    private tasks: Map<string, Task> = new Map();
    private projects: Map<string, Project> = new Map();
    private users: Map<string, User> = new Map();
    private storageService: StorageService;
    private reportGenerator: ReportGenerator;
    private searchEngine: SearchEngine;

    constructor() {
        this.storageService = new StorageService(this);
        this.reportGenerator = new ReportGenerator(this);
        this.searchEngine = new SearchEngine(this);
    }

    // ==============================================
    // TASK OPERATIONS
    // ==============================================

    createTask(data: CreateTaskDTO): Task {
        this.validateTaskData(data);

        const task = new Task(data);

        // Assign user if provided
        if (data.assignedTo) {
            const user = this.getUser(data.assignedTo);
            if (user) {
                task.assignedTo = user;
                user.assignTask(task.id);
            }
        }

        this.tasks.set(task.id, task);

        // Add to project if provided
        if (data.projectId) {
            const project = this.getProject(data.projectId);
            if (project) {
                project.addTask(task);
            }
        }

        return task;
    }

    getTask(id: string): Task | undefined {
        return this.tasks.get(id);
    }

    getTaskOrThrow(id: string): Task {
        const task = this.tasks.get(id);
        if (!task) {
            throw new TaskNotFoundError(id);
        }
        return task;
    }

    updateTask(id: string, updates: UpdateTaskDTO): Task {
        const task = this.getTaskOrThrow(id);

        // Handle user reassignment
        if (updates.assignedTo !== undefined) {
            const oldUser = task.assignedTo;
            const newUser = updates.assignedTo ? this.getUser(updates.assignedTo) : undefined;

            if (oldUser) {
                oldUser.unassignTask(id);
            }
            if (newUser) {
                newUser.assignTask(id);
            }
            task.assignedTo = newUser;
        }

        task.update(updates);
        this.tasks.set(id, task);
        return task;
    }

    deleteTask(id: string): boolean {
        const task = this.getTask(id);
        if (!task) return false;

        // Remove from user
        if (task.assignedTo) {
            task.assignedTo.unassignTask(id);
        }

        // Remove from project
        if (task.projectId) {
            const project = this.getProject(task.projectId);
            if (project) {
                project.removeTask(id);
            }
        }

        return this.tasks.delete(id);
    }

    getTasks(filter?: TaskFilter): Task[] {
        let tasks = Array.from(this.tasks.values());

        if (filter) {
            tasks = this.searchEngine.filterTasks(tasks, filter);
        }

        return tasks;
    }

    // ==============================================
    // PROJECT OPERATIONS
    // ==============================================

    createProject(data: CreateProjectDTO): Project {
        this.validateProjectData(data);

        const owner = this.getUserOrThrow(data.owner);
        const project = new Project(data, owner);

        this.projects.set(project.id, project);
        return project;
    }

    getProject(id: string): Project | undefined {
        return this.projects.get(id);
    }

    getProjectOrThrow(id: string): Project {
        const project = this.projects.get(id);
        if (!project) {
            throw new ProjectNotFoundError(id);
        }
        return project;
    }

    updateProject(id: string, updates: UpdateProjectDTO): Project {
        const project = this.getProjectOrThrow(id);
        project.update(updates);
        this.projects.set(id, project);
        return project;
    }

    deleteProject(id: string): boolean {
        const project = this.getProject(id);
        if (!project) return false;

        // Remove tasks from project
        project.tasks.forEach(task => {
            task['_projectId'] = undefined;
        });

        return this.projects.delete(id);
    }

    getProjects(status?: ProjectStatus): Project[] {
        let projects = Array.from(this.projects.values());
        
        if (status) {
            projects = projects.filter(p => p.status === status);
        }

        return projects;
    }

    addTaskToProject(projectId: string, taskId: string): void {
        const project = this.getProjectOrThrow(projectId);
        const task = this.getTaskOrThrow(taskId);

        project.addTask(task);
    }

    removeTaskFromProject(projectId: string, taskId: string): void {
        const project = this.getProjectOrThrow(projectId);
        project.removeTask(taskId);
    }

    // ==============================================
    // USER OPERATIONS
    // ==============================================

    createUser(data: CreateUserDTO): User {
        this.validateUserData(data);

        // Check for duplicate username/email
        const existing = Array.from(this.users.values()).find(
            u => u.username === data.username || u.email === data.email
        );

        if (existing) {
            throw new Error('User with this username or email already exists');
        }

        const user = new User(data);
        this.users.set(user.id, user);
        return user;
    }

    getUser(id: string): User | undefined {
        return this.users.get(id);
    }

    getUserOrThrow(id: string): User {
        const user = this.users.get(id);
        if (!user) {
            throw new UserNotFoundError(id);
        }
        return user;
    }

    getUserByUsername(username: string): User | undefined {
        return Array.from(this.users.values()).find(u => u.username === username);
    }

    getUserByEmail(email: string): User | undefined {
        return Array.from(this.users.values()).find(u => u.email === email);
    }

    updateUser(id: string, updates: UpdateUserDTO): User {
        const user = this.getUserOrThrow(id);

        // Check for duplicate username/email
        if (updates.username || updates.email) {
            const existing = Array.from(this.users.values()).find(u => 
                u.id !== id && (
                    (updates.username && u.username === updates.username) ||
                    (updates.email && u.email === updates.email)
                )
            );

            if (existing) {
                throw new Error('Username or email already taken');
            }
        }

        user.update(updates);
        this.users.set(id, user);
        return user;
    }

    deleteUser(id: string): boolean {
        const user = this.getUser(id);
        if (!user) return false;

        // Reassign user's tasks
        user.tasks.forEach(taskId => {
            const task = this.getTask(taskId);
            if (task) {
                task.assignedTo = undefined;
            }
        });

        return this.users.delete(id);
    }

    getUsers(role?: UserRole): User[] {
        let users = Array.from(this.users.values());
        
        if (role) {
            users = users.filter(u => u.role === role);
        }

        return users;
    }

    // ==============================================
    // COMMENT OPERATIONS
    // ==============================================

    addComment(taskId: string, data: CreateCommentDTO): Comment {
        const task = this.getTaskOrThrow(taskId);
        const author = this.getUserOrThrow(data.author);

        const comment = new Comment(data.text, author);
        task.addComment(comment);

        return comment;
    }

    deleteComment(taskId: string, commentId: string): boolean {
        const task = this.getTaskOrThrow(taskId);
        return task.removeComment(commentId);
    }

    getComments(taskId: string): Comment[] {
        const task = this.getTaskOrThrow(taskId);
        return task.comments;
    }

    // ==============================================
    // ATTACHMENT OPERATIONS
    // ==============================================

    addAttachment(taskId: string, filename: string, path: string, size: number, userId: string): Attachment {
        const task = this.getTaskOrThrow(taskId);
        const user = this.getUserOrThrow(userId);

        const attachment = new Attachment(filename, path, size, user);
        task.addAttachment(attachment);

        return attachment;
    }

    deleteAttachment(taskId: string, attachmentId: string): boolean {
        const task = this.getTaskOrThrow(taskId);
        return task.removeAttachment(attachmentId);
    }

    getAttachments(taskId: string): Attachment[] {
        const task = this.getTaskOrThrow(taskId);
        return task.attachments;
    }

    // ==============================================
    // SEARCH OPERATIONS
    // ==============================================

    searchTasks(query: string): Task[] {
        return this.searchEngine.search(query);
    }

    filterTasks(filter: TaskFilter): Task[] {
        return this.searchEngine.filterTasks(Array.from(this.tasks.values()), filter);
    }

    // ==============================================
    // REPORT OPERATIONS
    // ==============================================

    generateTaskReport(options?: any): string {
        return this.reportGenerator.generateTaskReport(options);
    }

    generateProjectReport(projectId: string): string {
        return this.reportGenerator.generateProjectReport(projectId);
    }

    generateUserReport(userId: string): string {
        return this.reportGenerator.generateUserReport(userId);
    }

    // ==============================================
    // DATA PERSISTENCE
    // ==============================================

    async save(): Promise<void> {
        await this.storageService.save();
    }

    async load(): Promise<void> {
        await this.storageService.load();
    }

    // ==============================================
    // VALIDATION
    // ==============================================

    private validateTaskData(data: CreateTaskDTO): void {
        if (!data.title || data.title.trim().length < 3) {
            throw new Error('Task title must be at least 3 characters long');
        }
        if (data.title.length > 200) {
            throw new Error('Task title must not exceed 200 characters');
        }
        if (!Object.values(TaskPriority).includes(data.priority)) {
            throw new Error('Invalid task priority');
        }
        if (data.estimatedHours && data.estimatedHours <= 0) {
            throw new Error('Estimated hours must be positive');
        }
    }

    private validateProjectData(data: CreateProjectDTO): void {
        if (!data.name || data.name.trim().length < 3) {
            throw new Error('Project name must be at least 3 characters long');
        }
        if (data.name.length > 100) {
            throw new Error('Project name must not exceed 100 characters');
        }
    }

    private validateUserData(data: CreateUserDTO): void {
        if (!data.username || data.username.trim().length < 3) {
            throw new Error('Username must be at least 3 characters long');
        }
        if (data.username.length > 50) {
            throw new Error('Username must not exceed 50 characters');
        }
        if (!/^[a-zA-Z0-9_]+$/.test(data.username)) {
            throw new Error('Username can only contain letters, numbers, and underscores');
        }
        if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            throw new Error('Invalid email format');
        }
        if (!Object.values(UserRole).includes(data.role)) {
            throw new Error('Invalid user role');
        }
    }

    // ==============================================
    // STATISTICS
    // ==============================================

    getStatistics() {
        const tasks = this.getTasks();
        const projects = this.getProjects();
        const users = this.getUsers();

        return {
            tasks: {
                total: tasks.length,
                byStatus: this.groupBy(tasks, t => t.status),
                byPriority: this.groupBy(tasks, t => t.priority),
                overdue: tasks.filter(t => t.isOverdue).length,
                completed: tasks.filter(t => t.isCompleted).length
            },
            projects: {
                total: projects.length,
                byStatus: this.groupBy(projects, p => p.status),
                overdue: projects.filter(p => p.isOverdue).length
            },
            users: {
                total: users.length,
                byRole: this.groupBy(users, u => u.role)
            }
        };
    }

    private groupBy<T, K extends string | number | symbol>(
        items: T[],
        keyFn: (item: T) => K
    ): Record<K, number> {
        return items.reduce((acc, item) => {
            const key = keyFn(item);
            acc[key] = (acc[key] || 0) + 1;
            return acc;
        }, {} as Record<K, number>);
    }
}