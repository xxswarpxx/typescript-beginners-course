#!/usr/bin/env node

import * as readline from 'readline';
import * as chalk from 'chalk';
import { TaskManager } from './classes/TaskManager';
import { TaskStatus, TaskPriority, UserRole, ProjectStatus } from './types/enums';
import { Task } from './classes/Task';
import { Project } from './classes/Project';
import { User } from './classes/User';

class TaskManagerApp {
    private taskManager: TaskManager;
    private rl: readline.Interface;
    private currentUser: User | null = null;

    constructor() {
        this.taskManager = new TaskManager();
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    async start() {
        console.clear();
        console.log(chalk.cyan('====================================='));
        console.log(chalk.cyan('      TASK MANAGER v1.0'));
        console.log(chalk.cyan('=====================================\n'));

        await this.taskManager.load();
        await this.showMainMenu();
    }

    private async showMainMenu() {
        while (true) {
            console.log(chalk.yellow('\nMain Menu:'));
            console.log('1. Task Management');
            console.log('2. Project Management');
            console.log('3. User Management');
            console.log('4. Search & Reports');
            console.log('5. Data Management');
            console.log('6. Exit');

            const choice = await this.ask('Enter your choice (1-6): ');

            switch (choice) {
                case '1':
                    await this.taskManagementMenu();
                    break;
                case '2':
                    await this.projectManagementMenu();
                    break;
                case '3':
                    await this.userManagementMenu();
                    break;
                case '4':
                    await this.searchReportsMenu();
                    break;
                case '5':
                    await this.dataManagementMenu();
                    break;
                case '6':
                    console.log(chalk.yellow('\nGoodbye!'));
                    await this.taskManager.save();
                    this.rl.close();
                    return;
                default:
                    console.log(chalk.red('Invalid choice. Please try again.'));
            }
        }
    }

    private async taskManagementMenu() {
        while (true) {
            console.log(chalk.yellow('\nTASK MANAGEMENT'));
            console.log('1. Create Task');
            console.log('2. View All Tasks');
            console.log('3. View Task Details');
            console.log('4. Update Task');
            console.log('5. Delete Task');
            console.log('6. Change Task Status');
            console.log('7. Assign Task');
            console.log('8. Add Comment');
            console.log('9. Back to Main Menu');

            const choice = await this.ask('Enter your choice (1-9): ');

            switch (choice) {
                case '1':
                    await this.createTask();
                    break;
                case '2':
                    await this.viewAllTasks();
                    break;
                case '3':
                    await this.viewTaskDetails();
                    break;
                case '4':
                    await this.updateTask();
                    break;
                case '5':
                    await this.deleteTask();
                    break;
                case '6':
                    await this.changeTaskStatus();
                    break;
                case '7':
                    await this.assignTask();
                    break;
                case '8':
                    await this.addComment();
                    break;
                case '9':
                    return;
                default:
                    console.log(chalk.red('Invalid choice. Please try again.'));
            }
        }
    }

    private async createTask() {
        console.log(chalk.yellow('\nCREATE NEW TASK'));

        const title = await this.ask('Title: ');
        const description = await this.ask('Description (optional): ');
        
        console.log('Priority:');
        console.log('1. Low');
        console.log('2. Medium');
        console.log('3. High');
        console.log('4. Critical');
        const priorityChoice = await this.ask('Choose priority (1-4): ');
        
        const priorityMap: Record<string, TaskPriority> = {
            '1': TaskPriority.Low,
            '2': TaskPriority.Medium,
            '3': TaskPriority.High,
            '4': TaskPriority.Critical
        };

        const dueDateStr = await this.ask('Due Date (YYYY-MM-DD, optional): ');
        const dueDate = dueDateStr ? new Date(dueDateStr) : undefined;

        const assigneeId = await this.ask('Assign to (User ID, optional): ');
        const tagsStr = await this.ask('Tags (comma-separated, optional): ');
        const tags = tagsStr ? tagsStr.split(',').map(t => t.trim()) : [];

        try {
            const task = this.taskManager.createTask({
                title,
                description,
                priority: priorityMap[priorityChoice] || TaskPriority.Medium,
                dueDate,
                assignedTo: assigneeId || undefined,
                tags
            });

            console.log(chalk.green(`\n✅ Task created successfully!`));
            console.log(`Task ID: ${task.id}`);
        } catch (error) {
            console.log(chalk.red(`\n❌ Error: ${(error as Error).message}`));
        }

        await this.waitForKey();
    }

    private async viewAllTasks() {
        const tasks = this.taskManager.getTasks();
        
        console.log(chalk.yellow('\nALL TASKS'));
        console.log('='.repeat(50));

        if (tasks.length === 0) {
            console.log('No tasks found.');
        } else {
            tasks.forEach(task => {
                const statusColor = this.getStatusColor(task.status);
                const priorityEmoji = this.getPriorityEmoji(task.priority);
                console.log(`${priorityEmoji} ${chalk.cyan(task.id)} - ${chalk.white(task.title)}`);
                console.log(`   Status: ${statusColor(task.status)}`);
                console.log(`   Assigned: ${task.assignedTo?.username || chalk.gray('Unassigned')}`);
                console.log(`   Due: ${task.dueDate ? task.dueDate.toLocaleDateString() : chalk.gray('No due date')}`);
                console.log('');
            });
        }

        await this.waitForKey();
    }

    private async viewTaskDetails() {
        const taskId = await this.ask('Enter Task ID: ');
        
        try {
            const task = this.taskManager.getTaskOrThrow(taskId);
            
            console.log(chalk.yellow('\nTASK DETAILS'));
            console.log('='.repeat(50));
            console.log(`ID: ${chalk.cyan(task.id)}`);
            console.log(`Title: ${chalk.white(task.title)}`);
            console.log(`Description: ${task.description || chalk.gray('No description')}`);
            console.log(`Status: ${this.getStatusColor(task.status)(task.status)}`);
            console.log(`Priority: ${this.getPriorityEmoji(task.priority)} ${task.priority}`);
            console.log(`Created: ${task.createdAt.toLocaleString()}`);
            console.log(`Updated: ${task.updatedAt.toLocaleString()}`);
            console.log(`Due: ${task.dueDate ? task.dueDate.toLocaleDateString() : chalk.gray('No due date')}`);
            console.log(`Assigned to: ${task.assignedTo?.username || chalk.gray('Unassigned')}`);
            console.log(`Project: ${task.projectId ? task.projectId : chalk.gray('No project')}`);
            console.log(`Tags: ${task.tags.length > 0 ? task.tags.join(', ') : chalk.gray('No tags')}`);
            console.log(`Comments: ${task.comments.length}`);
            console.log(`Attachments: ${task.attachments.length}`);
            console.log(`Progress: ${task.progress}%`);

            if (task.comments.length > 0) {
                console.log(chalk.yellow('\nComments:'));
                task.comments.forEach(comment => {
                    console.log(`  ${chalk.gray(comment.createdAt.toLocaleString())} - ${comment.author.username}: ${comment.text}`);
                });
            }
        } catch (error) {
            console.log(chalk.red(`\n❌ Error: ${(error as Error).message}`));
        }

        await this.waitForKey();
    }

    // Helper methods
    private getStatusColor(status: TaskStatus): (text: string) => string {
        const colors = {
            [TaskStatus.Todo]: chalk.gray,
            [TaskStatus.InProgress]: chalk.blue,
            [TaskStatus.Review]: chalk.yellow,
            [TaskStatus.Done]: chalk.green,
            [TaskStatus.Archived]: chalk.dim
        };
        return colors[status] || chalk.white;
    }

    private getPriorityEmoji(priority: TaskPriority): string {
        const emojis = {
            [TaskPriority.Low]: '🟢',
            [TaskPriority.Medium]: '🟡',
            [TaskPriority.High]: '🟠',
            [TaskPriority.Critical]: '🔴'
        };
        return emojis[priority] || '⚪';
    }

    private async ask(question: string): Promise<string> {
        return new Promise(resolve => {
            this.rl.question(question, resolve);
        });
    }

    private async waitForKey(): Promise<void> {
        await this.ask('\nPress Enter to continue...');
    }
}

// Start the application
const app = new TaskManagerApp();
app.start().catch(console.error);