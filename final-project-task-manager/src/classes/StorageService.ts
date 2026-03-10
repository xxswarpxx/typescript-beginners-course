import * as fs from 'fs/promises';
import * as path from 'path';
import { TaskManager } from './TaskManager';
import { Task } from './Task';
import { Project } from './Project';
import { User } from './User';
import { Comment } from './Comment';
import { Attachment } from './Attachment';

interface StorageData {
    tasks: any[];
    projects: any[];
    users: any[];
    version: string;
    lastSaved: string;
}

export class StorageService {
    private readonly dataPath: string;
    private readonly version = '1.0.0';

    constructor(private taskManager: TaskManager) {
        this.dataPath = path.join(process.cwd(), 'data', 'tasks.json');
    }

    async save(): Promise<void> {
        try {
            const data: StorageData = {
                tasks: Array.from(this.taskManager['tasks'].values()).map(t => t.toJSON()),
                projects: Array.from(this.taskManager['projects'].values()).map(p => p.toJSON()),
                users: Array.from(this.taskManager['users'].values()).map(u => u.toJSON()),
                version: this.version,
                lastSaved: new Date().toISOString()
            };

            // Ensure directory exists
            await fs.mkdir(path.dirname(this.dataPath), { recursive: true });
            
            // Write data
            await fs.writeFile(this.dataPath, JSON.stringify(data, null, 2), 'utf-8');
            
            console.log(`✅ Data saved to ${this.dataPath}`);
        } catch (error) {
            console.error('❌ Failed to save data:', error);
            throw new Error(`Save failed: ${(error as Error).message}`);
        }
    }

    async load(): Promise<void> {
        try {
            // Check if file exists
            try {
                await fs.access(this.dataPath);
            } catch {
                console.log('No existing data file found, starting fresh');
                return;
            }

            // Read and parse data
            const fileContent = await fs.readFile(this.dataPath, 'utf-8');
            const data: StorageData = JSON.parse(fileContent);

            // Validate version
            if (data.version !== this.version) {
                console.warn(`⚠️ Data version mismatch: expected ${this.version}, got ${data.version}`);
            }

            // Clear existing data
            this.clearAll();

            // Load users first (they're referenced by tasks and projects)
            for (const userData of data.users) {
                const user = this.hydrateUser(userData);
                this.taskManager['users'].set(user.id, user);
            }

            // Load tasks
            for (const taskData of data.tasks) {
                const task = await this.hydrateTask(taskData);
                this.taskManager['tasks'].set(task.id, task);
            }

            // Load projects
            for (const projectData of data.projects) {
                const project = await this.hydrateProject(projectData);
                this.taskManager['projects'].set(project.id, project);
            }

            console.log(`✅ Data loaded from ${this.dataPath}`);
            console.log(`   Loaded: ${data.tasks.length} tasks, ${data.projects.length} projects, ${data.users.length} users`);

        } catch (error) {
            console.error('❌ Failed to load data:', error);
            throw new Error(`Load failed: ${(error as Error).message}`);
        }
    }

    private clearAll(): void {
        this.taskManager['tasks'].clear();
        this.taskManager['projects'].clear();
        this.taskManager['users'].clear();
    }

    private hydrateUser(data: any): User {
        const user = new User({
            username: data.username,
            email: data.email,
            role: data.role
        });
        
        // Override readonly id and createdAt
        Object.assign(user, {
            id: data.id,
            createdAt: new Date(data.createdAt)
        });

        // Restore tasks
        if (data.tasks) {
            data.tasks.forEach((taskId: string) => user['_tasks'].push(taskId));
        }

        return user;
    }

    private async hydrateTask(data: any): Promise<Task> {
        const task = new Task({
            title: data.title,
            description: data.description,
            priority: data.priority,
            dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
            estimatedHours: data.estimatedHours
        });

        // Override readonly id and createdAt
        Object.assign(task, {
            id: data.id,
            createdAt: new Date(data.createdAt),
            _updatedAt: new Date(data.updatedAt),
            _status: data.status,
            _tags: data.tags || [],
            _dependencies: data.dependencies || [],
            _actualHours: data.actualHours
        });

        // Restore project ID
        if (data.projectId) {
            task['_projectId'] = data.projectId;
        }

        // Restore assigned user
        if (data.assignedTo) {
            const user = this.taskManager['users'].get(data.assignedTo);
            if (user) {
                task['_assignedTo'] = user;
            }
        }

        // Restore comments
        if (data.comments) {
            // Comments will be hydrated when needed
        }

        // Restore attachments
        if (data.attachments) {
            // Attachments will be hydrated when needed
        }

        return task;
    }

    private async hydrateProject(data: any): Promise<Project> {
        const owner = this.taskManager['users'].get(data.owner);
        if (!owner) {
            throw new Error(`Owner not found for project ${data.id}`);
        }

        const project = new Project({
            name: data.name,
            description: data.description,
            owner: owner.id,
            deadline: data.deadline ? new Date(data.deadline) : undefined
        }, owner);

        // Override readonly id and createdAt
        Object.assign(project, {
            id: data.id,
            createdAt: new Date(data.createdAt),
            _status: data.status
        });

        // Restore members
        if (data.members) {
            data.members.forEach((memberId: string) => {
                const member = this.taskManager['users'].get(memberId);
                if (member) {
                    project['_members'].push(member);
                }
            });
        }

        // Restore tasks
        if (data.tasks) {
            data.tasks.forEach((taskId: string) => {
                const task = this.taskManager['tasks'].get(taskId);
                if (task) {
                    project['_tasks'].push(task);
                }
            });
        }

        return project;
    }

    async backup(): Promise<string> {
        const backupDir = path.join(process.cwd(), 'data', 'backups');
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupPath = path.join(backupDir, `tasks-${timestamp}.json`);

        try {
            await fs.mkdir(backupDir, { recursive: true });
            
            const data = await fs.readFile(this.dataPath, 'utf-8');
            await fs.writeFile(backupPath, data, 'utf-8');
            
            console.log(`✅ Backup created at ${backupPath}`);
            return backupPath;
        } catch (error) {
            console.error('❌ Failed to create backup:', error);
            throw error;
        }
    }

    async restore(backupPath: string): Promise<void> {
        try {
            const data = await fs.readFile(backupPath, 'utf-8');
            await fs.writeFile(this.dataPath, data, 'utf-8');
            await this.load();
            
            console.log(`✅ Restored from ${backupPath}`);
        } catch (error) {
            console.error('❌ Failed to restore backup:', error);
            throw error;
        }
    }

    async export(format: 'json' | 'csv' = 'json'): Promise<string> {
        const data = {
            tasks: Array.from(this.taskManager['tasks'].values()),
            projects: Array.from(this.taskManager['projects'].values()),
            users: Array.from(this.taskManager['users'].values())
        };

        const exportDir = path.join(process.cwd(), 'data', 'exports');
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        
        await fs.mkdir(exportDir, { recursive: true });

        if (format === 'json') {
            const exportPath = path.join(exportDir, `export-${timestamp}.json`);
            await fs.writeFile(exportPath, JSON.stringify(data, null, 2), 'utf-8');
            return exportPath;
        } else {
            const exportPath = path.join(exportDir, `export-${timestamp}.csv`);
            // Generate CSV
            const csv = this.generateCSV(data);
            await fs.writeFile(exportPath, csv, 'utf-8');
            return exportPath;
        }
    }

    private generateCSV(data: any): string {
        let csv = 'Type,ID,Name,Status,Created\n';
        
        data.tasks.forEach((task: Task) => {
            csv += `Task,${task.id},${task.title},${task.status},${task.createdAt}\n`;
        });
        
        data.projects.forEach((project: Project) => {
            csv += `Project,${project.id},${project.name},${project.status},${project.createdAt}\n`;
        });
        
        data.users.forEach((user: User) => {
            csv += `User,${user.id},${user.username},${user.role},${user.createdAt}\n`;
        });

        return csv;
    }
}