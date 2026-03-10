import { TaskManager } from './TaskManager';
import { Task } from './Task';
import { Project } from './Project';
import { User } from './User';
import { TaskStatus, TaskPriority, ProjectStatus } from '../types/enums';
import { format, differenceInDays, formatDistance } from 'date-fns';

export interface ReportOptions {
    format?: 'text' | 'markdown' | 'json';
    includeCompleted?: boolean;
    sortBy?: 'dueDate' | 'priority' | 'status';
    groupBy?: 'project' | 'assignee' | 'status';
}

export class ReportGenerator {
    constructor(private taskManager: TaskManager) {}

    // ==============================================
    // TASK REPORTS
    // ==============================================

    generateTaskReport(options: ReportOptions = {}): string {
        const tasks = this.taskManager.getTasks();
        const { format = 'text' } = options;

        let filteredTasks = tasks;
        if (!options.includeCompleted) {
            filteredTasks = filteredTasks.filter(t => !t.isCompleted);
        }

        if (options.sortBy) {
            filteredTasks = this.sortTasks(filteredTasks, options.sortBy);
        }

        if (options.groupBy) {
            return this.generateGroupedTaskReport(filteredTasks, options);
        }

        switch (format) {
            case 'markdown':
                return this.generateTaskMarkdown(filteredTasks);
            case 'json':
                return this.generateTaskJSON(filteredTasks);
            default:
                return this.generateTaskText(filteredTasks);
        }
    }

    private generateTaskText(tasks: Task[]): string {
        if (tasks.length === 0) {
            return 'No tasks found.';
        }

        let report = '📋 TASK REPORT\n';
        report += '='.repeat(50) + '\n\n';

        const byStatus = this.groupBy(tasks, t => t.status);

        // Summary
        report += 'SUMMARY:\n';
        report += `Total Tasks: ${tasks.length}\n`;
        report += `Completed: ${tasks.filter(t => t.isCompleted).length}\n`;
        report += `Overdue: ${tasks.filter(t => t.isOverdue).length}\n\n`;

        // Tasks by status
        for (const [status, statusTasks] of Object.entries(byStatus)) {
            report += `${status} (${statusTasks.length}):\n`;
            report += '-'.repeat(40) + '\n';

            statusTasks.forEach(task => {
                const priorityEmoji = this.getPriorityEmoji(task.priority);
                const dueDate = task.dueDate ? format(task.dueDate, 'yyyy-MM-dd') : 'No due date';
                const assignee = task.assignedTo ? task.assignedTo.username : 'Unassigned';
                const overdue = task.isOverdue ? ' ⚠️ OVERDUE' : '';

                report += `${priorityEmoji} ${task.title}\n`;
                report += `   ID: ${task.id}\n`;
                report += `   Due: ${dueDate}${overdue}\n`;
                report += `   Assignee: ${assignee}\n`;
                if (task.tags.length > 0) {
                    report += `   Tags: ${task.tags.join(', ')}\n`;
                }
                report += '\n';
            });
        }

        return report;
    }

    private generateTaskMarkdown(tasks: Task[]): string {
        let report = '# Task Report\n\n';

        // Summary stats
        report += '## Summary\n\n';
        report += `- **Total Tasks:** ${tasks.length}\n`;
        report += `- **Completed:** ${tasks.filter(t => t.isCompleted).length}\n`;
        report += `- **In Progress:** ${tasks.filter(t => t.status === TaskStatus.InProgress).length}\n`;
        report += `- **Overdue:** ${tasks.filter(t => t.isOverdue).length}\n\n`;

        // Task table
        report += '## Tasks\n\n';
        report += '| Status | Priority | Title | Due Date | Assignee |\n';
        report += '|--------|----------|-------|----------|----------|\n';

        tasks.forEach(task => {
            const statusEmoji = this.getStatusEmoji(task.status);
            const priorityEmoji = this.getPriorityEmoji(task.priority);
            const dueDate = task.dueDate ? format(task.dueDate, 'yyyy-MM-dd') : '-';
            const assignee = task.assignedTo ? task.assignedTo.username : '-';
            
            report += `| ${statusEmoji} | ${priorityEmoji} | ${task.title} | ${dueDate} | ${assignee} |\n`;
        });

        return report;
    }

    private generateTaskJSON(tasks: Task[]): string {
        const data = tasks.map(task => ({
            id: task.id,
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority,
            dueDate: task.dueDate,
            assignedTo: task.assignedTo?.username,
            tags: task.tags,
            isOverdue: task.isOverdue,
            progress: task.progress
        }));

        return JSON.stringify(data, null, 2);
    }

    private generateGroupedTaskReport(tasks: Task[], options: ReportOptions): string {
        const { groupBy = 'status' } = options;

        switch (groupBy) {
            case 'project':
                return this.generateProjectGroupedReport(tasks);
            case 'assignee':
                return this.generateAssigneeGroupedReport(tasks);
            case 'status':
            default:
                return this.generateStatusGroupedReport(tasks);
        }
    }

    private generateStatusGroupedReport(tasks: Task[]): string {
        let report = '📊 TASKS BY STATUS\n';
        report += '='.repeat(50) + '\n\n';

        const byStatus = this.groupBy(tasks, t => t.status);

        for (const [status, statusTasks] of Object.entries(byStatus)) {
            const statusEmoji = this.getStatusEmoji(status as TaskStatus);
            report += `${statusEmoji} ${status} (${statusTasks.length})\n`;
            report += '-'.repeat(40) + '\n';

            statusTasks.forEach(task => {
                const daysLeft = task.dueDate 
                    ? differenceInDays(task.dueDate, new Date())
                    : null;
                const dueInfo = daysLeft !== null 
                    ? `(due in ${daysLeft} days)` 
                    : '(no due date)';

                report += `  • ${task.title} ${dueInfo}\n`;
            });
            report += '\n';
        }

        return report;
    }

    private generateProjectGroupedReport(tasks: Task[]): string {
        let report = '📊 TASKS BY PROJECT\n';
        report += '='.repeat(50) + '\n\n';

        const byProject = this.groupBy(tasks, t => t.projectId || 'No Project');

        for (const [projectId, projectTasks] of Object.entries(byProject)) {
            const project = projectId !== 'No Project' 
                ? this.taskManager.getProject(projectId)
                : null;

            const projectName = project ? project.name : 'No Project';
            report += `📁 ${projectName} (${projectTasks.length})\n`;
            report += '-'.repeat(40) + '\n';

            projectTasks.forEach(task => {
                const statusEmoji = this.getStatusEmoji(task.status);
                report += `  ${statusEmoji} ${task.title}\n`;
            });
            report += '\n';
        }

        return report;
    }

    private generateAssigneeGroupedReport(tasks: Task[]): string {
        let report = '📊 TASKS BY ASSIGNEE\n';
        report += '='.repeat(50) + '\n\n';

        const byAssignee = this.groupBy(tasks, t => t.assignedTo?.username || 'Unassigned');

        for (const [assignee, assigneeTasks] of Object.entries(byAssignee)) {
            report += `👤 ${assignee} (${assigneeTasks.length})\n`;
            report += '-'.repeat(40) + '\n';

            assigneeTasks.forEach(task => {
                const priorityEmoji = this.getPriorityEmoji(task.priority);
                report += `  ${priorityEmoji} ${task.title}\n`;
            });
            report += '\n';
        }

        return report;
    }

    // ==============================================
    // PROJECT REPORTS
    // ==============================================

    generateProjectReport(projectId: string): string {
        const project = this.taskManager.getProject(projectId);
        if (!project) {
            return `❌ Project not found: ${projectId}`;
        }

        const progress = project.progress;

        let report = `📊 PROJECT REPORT: ${project.name}\n`;
        report += '='.repeat(50) + '\n\n';

        report += `Description: ${project.description}\n`;
        report += `Status: ${project.status}\n`;
        report += `Owner: ${project.owner.username}\n`;
        report += `Members: ${project.members.length}\n`;
        if (project.deadline) {
            const daysLeft = differenceInDays(project.deadline, new Date());
            report += `Deadline: ${format(project.deadline, 'yyyy-MM-dd')} (${daysLeft} days left)\n`;
        }
        report += `Created: ${format(project.createdAt, 'yyyy-MM-dd')}\n\n`;

        // Progress bar
        const barLength = 40;
        const completedBars = Math.round((progress.percentComplete / 100) * barLength);
        const progressBar = '█'.repeat(completedBars) + '░'.repeat(barLength - completedBars);
        report += `Progress: [${progressBar}] ${progress.percentComplete.toFixed(1)}%\n\n`;

        // Task summary
        report += 'TASK SUMMARY:\n';
        report += `Total Tasks: ${progress.totalTasks}\n`;
        report += `✅ Completed: ${progress.completed}\n`;
        report += `🔄 In Progress: ${progress.inProgress}\n`;
        report += `📝 Todo: ${progress.todo}\n`;
        report += `📦 Archived: ${progress.archived}\n\n`;

        // Tasks by priority
        report += 'TASKS BY PRIORITY:\n';
        for (const [priority, counts] of Object.entries(progress.byPriority)) {
            const percent = counts.total > 0 
                ? ((counts.completed / counts.total) * 100).toFixed(1)
                : '0.0';
            report += `  ${priority}: ${counts.completed}/${counts.total} (${percent}%)\n`;
        }

        // Recent tasks
        const recentTasks = project.tasks
            .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
            .slice(0, 5);

        if (recentTasks.length > 0) {
            report += '\nRECENT TASKS:\n';
            recentTasks.forEach(task => {
                const statusEmoji = this.getStatusEmoji(task.status);
                report += `  ${statusEmoji} ${task.title}\n`;
            });
        }

        return report;
    }

    // ==============================================
    // USER REPORTS
    // ==============================================

    generateUserReport(userId: string): string {
        const user = this.taskManager.getUser(userId);
        if (!user) {
            return `❌ User not found: ${userId}`;
        }

        const userTasks = this.taskManager.getTasks({ assignedTo: [userId] });

        let report = `👤 USER REPORT: ${user.username}\n`;
        report += '='.repeat(50) + '\n\n';

        report += `Email: ${user.email}\n`;
        report += `Role: ${user.role}\n`;
        report += `Member since: ${format(user.createdAt, 'yyyy-MM-dd')}\n\n`;

        report += `TASK SUMMARY:\n`;
        report += `Total Tasks: ${user.taskCount}\n`;
        report += `Completed: ${userTasks.filter(t => t.isCompleted).length}\n`;
        report += `In Progress: ${userTasks.filter(t => t.status === TaskStatus.InProgress).length}\n`;
        report += `Overdue: ${userTasks.filter(t => t.isOverdue).length}\n\n`;

        if (userTasks.length > 0) {
            report += 'CURRENT TASKS:\n';
            userTasks
                .filter(t => !t.isCompleted)
                .sort((a, b) => {
                    if (a.dueDate && b.dueDate) {
                        return a.dueDate.getTime() - b.dueDate.getTime();
                    }
                    return 0;
                })
                .slice(0, 10)
                .forEach(task => {
                    const priorityEmoji = this.getPriorityEmoji(task.priority);
                    const dueInfo = task.dueDate 
                        ? `(due ${format(task.dueDate, 'yyyy-MM-dd')})`
                        : '';
                    report += `  ${priorityEmoji} ${task.title} ${dueInfo}\n`;
                });
        }

        return report;
    }

    // ==============================================
    // HELPER METHODS
    // ==============================================

    private groupBy<T>(items: T[], keyFn: (item: T) => string): Record<string, T[]> {
        return items.reduce((acc, item) => {
            const key = keyFn(item);
            if (!acc[key]) {
                acc[key] = [];
            }
            acc[key].push(item);
            return acc;
        }, {} as Record<string, T[]>);
    }

    private sortTasks(tasks: Task[], sortBy: string): Task[] {
        return [...tasks].sort((a, b) => {
            switch (sortBy) {
                case 'dueDate':
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return a.dueDate.getTime() - b.dueDate.getTime();
                case 'priority':
                    const priorityOrder = {
                        [TaskPriority.Critical]: 0,
                        [TaskPriority.High]: 1,
                        [TaskPriority.Medium]: 2,
                        [TaskPriority.Low]: 3
                    };
                    return priorityOrder[a.priority] - priorityOrder[b.priority];
                case 'status':
                    return a.status.localeCompare(b.status);
                default:
                    return 0;
            }
        });
    }

    private getStatusEmoji(status: TaskStatus): string {
        const emojis = {
            [TaskStatus.Todo]: '📝',
            [TaskStatus.InProgress]: '🔄',
            [TaskStatus.Review]: '👀',
            [TaskStatus.Done]: '✅',
            [TaskStatus.Archived]: '📦'
        };
        return emojis[status] || '❓';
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
}