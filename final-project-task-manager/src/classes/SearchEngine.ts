import { TaskManager } from './TaskManager';
import { Task } from './Task';
import { TaskFilter } from '../interfaces/task.interface';
import { TaskStatus, TaskPriority } from '../types/enums';

export interface SearchIndex {
    byTitle: Map<string, Set<string>>;
    byDescription: Map<string, Set<string>>;
    byTags: Map<string, Set<string>>;
    byId: Map<string, Task>;
}

export class SearchEngine {
    private index: SearchIndex = {
        byTitle: new Map(),
        byDescription: new Map(),
        byTags: new Map(),
        byId: new Map()
    };

    constructor(private taskManager: TaskManager) {
        this.buildIndex();
    }

    // ==============================================
    // INDEX BUILDING
    // ==============================================

    buildIndex(): void {
        this.clearIndex();
        const tasks = this.taskManager.getTasks();

        tasks.forEach(task => {
            this.indexTask(task);
        });
    }

    private indexTask(task: Task): void {
        // Index by ID
        this.index.byId.set(task.id, task);

        // Index by title (tokenize)
        this.tokenize(task.title).forEach(token => {
            if (!this.index.byTitle.has(token)) {
                this.index.byTitle.set(token, new Set());
            }
            this.index.byTitle.get(token)!.add(task.id);
        });

        // Index by description
        if (task.description) {
            this.tokenize(task.description).forEach(token => {
                if (!this.index.byDescription.has(token)) {
                    this.index.byDescription.set(token, new Set());
                }
                this.index.byDescription.get(token)!.add(task.id);
            });
        }

        // Index by tags
        task.tags.forEach(tag => {
            const normalizedTag = tag.toLowerCase();
            if (!this.index.byTags.has(normalizedTag)) {
                this.index.byTags.set(normalizedTag, new Set());
            }
            this.index.byTags.get(normalizedTag)!.add(task.id);
        });
    }

    reindexTask(task: Task): void {
        this.removeFromIndex(task.id);
        this.indexTask(task);
    }

    removeFromIndex(taskId: string): void {
        const task = this.index.byId.get(taskId);
        if (!task) return;

        // Remove from title index
        this.tokenize(task.title).forEach(token => {
            const set = this.index.byTitle.get(token);
            if (set) {
                set.delete(taskId);
                if (set.size === 0) {
                    this.index.byTitle.delete(token);
                }
            }
        });

        // Remove from description index
        if (task.description) {
            this.tokenize(task.description).forEach(token => {
                const set = this.index.byDescription.get(token);
                if (set) {
                    set.delete(taskId);
                    if (set.size === 0) {
                        this.index.byDescription.delete(token);
                    }
                }
            });
        }

        // Remove from tags index
        task.tags.forEach(tag => {
            const normalizedTag = tag.toLowerCase();
            const set = this.index.byTags.get(normalizedTag);
            if (set) {
                set.delete(taskId);
                if (set.size === 0) {
                    this.index.byTags.delete(normalizedTag);
                }
            }
        });

        // Remove from ID index
        this.index.byId.delete(taskId);
    }

    private clearIndex(): void {
        this.index.byTitle.clear();
        this.index.byDescription.clear();
        this.index.byTags.clear();
        this.index.byId.clear();
    }

    // ==============================================
    // SEARCH OPERATIONS
    // ==============================================

    search(query: string): Task[] {
        if (!query || query.trim().length === 0) {
            return [];
        }

        const tokens = this.tokenize(query);
        const resultSets: Set<string>[] = [];

        // Search in title
        tokens.forEach(token => {
            const titleMatches = this.fuzzyMatch(token, this.index.byTitle);
            if (titleMatches.size > 0) {
                resultSets.push(titleMatches);
            }
        });

        // Search in description
        tokens.forEach(token => {
            const descMatches = this.fuzzyMatch(token, this.index.byDescription);
            if (descMatches.size > 0) {
                resultSets.push(descMatches);
            }
        });

        // Search in tags
        tokens.forEach(token => {
            const tagMatches = this.fuzzyMatch(token, this.index.byTags);
            if (tagMatches.size > 0) {
                resultSets.push(tagMatches);
            }
        });

        if (resultSets.length === 0) {
            return [];
        }

        // Intersect all result sets
        const intersection = this.intersectSets(resultSets);
        
        return Array.from(intersection)
            .map(id => this.index.byId.get(id))
            .filter((task): task is Task => task !== undefined);
    }

    filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
        return tasks.filter(task => {
            // Filter by status
            if (filter.status && filter.status.length > 0) {
                if (!filter.status.includes(task.status)) {
                    return false;
                }
            }

            // Filter by priority
            if (filter.priority && filter.priority.length > 0) {
                if (!filter.priority.includes(task.priority)) {
                    return false;
                }
            }

            // Filter by assignee
            if (filter.assignedTo && filter.assignedTo.length > 0) {
                if (!task.assignedTo || !filter.assignedTo.includes(task.assignedTo.id)) {
                    return false;
                }
            }

            // Filter by project
            if (filter.projectId) {
                if (task.projectId !== filter.projectId) {
                    return false;
                }
            }

            // Filter by tags
            if (filter.tags && filter.tags.length > 0) {
                if (!filter.tags.some(tag => task.tags.includes(tag))) {
                    return false;
                }
            }

            // Filter by due date range
            if (filter.dueDateBefore && task.dueDate) {
                if (task.dueDate > filter.dueDateBefore) {
                    return false;
                }
            }

            if (filter.dueDateAfter && task.dueDate) {
                if (task.dueDate < filter.dueDateAfter) {
                    return false;
                }
            }

            // Text search
            if (filter.search) {
                const searchResults = this.search(filter.search);
                if (!searchResults.some(t => t.id === task.id)) {
                    return false;
                }
            }

            return true;
        });
    }

    // ==============================================
    // HELPER METHODS
    // ==============================================

    private tokenize(text: string): string[] {
        return text
            .toLowerCase()
            .replace(/[^\w\s]/g, ' ')
            .split(/\s+/)
            .filter(token => token.length > 1);
    }

    private fuzzyMatch(token: string, index: Map<string, Set<string>>): Set<string> {
        const matches = new Set<string>();
        const threshold = 0.7; // 70% similarity threshold

        for (const [key, ids] of index.entries()) {
            if (this.similarity(token, key) >= threshold) {
                ids.forEach(id => matches.add(id));
            }
        }

        return matches;
    }

    private similarity(s1: string, s2: string): number {
        const longer = s1.length > s2.length ? s1 : s2;
        const shorter = s1.length > s2.length ? s2 : s1;
        
        if (longer.length === 0) {
            return 1.0;
        }

        const editDistance = this.levenshteinDistance(longer, shorter);
        return (longer.length - editDistance) / longer.length;
    }

    private levenshteinDistance(s1: string, s2: string): number {
        const matrix: number[][] = [];

        for (let i = 0; i <= s1.length; i++) {
            matrix[i] = [i];
        }

        for (let j = 0; j <= s2.length; j++) {
            matrix[0][j] = j;
        }

        for (let i = 1; i <= s1.length; i++) {
            for (let j = 1; j <= s2.length; j++) {
                if (s1[i - 1] === s2[j - 1]) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1, // substitution
                        matrix[i][j - 1] + 1,     // insertion
                        matrix[i - 1][j] + 1      // deletion
                    );
                }
            }
        }

        return matrix[s1.length][s2.length];
    }

    private intersectSets(sets: Set<string>[]): Set<string> {
        if (sets.length === 0) return new Set();
        if (sets.length === 1) return new Set(sets[0]);

        const intersection = new Set(sets[0]);
        for (let i = 1; i < sets.length; i++) {
            for (const item of intersection) {
                if (!sets[i].has(item)) {
                    intersection.delete(item);
                }
            }
        }
        return intersection;
    }

    // ==============================================
    // SUGGESTIONS
    // ==============================================

    getSuggestions(partial: string): string[] {
        const tokens = this.tokenize(partial);
        if (tokens.length === 0) return [];

        const suggestions = new Set<string>();

        tokens.forEach(token => {
            // Get suggestions from title index
            for (const key of this.index.byTitle.keys()) {
                if (key.startsWith(token)) {
                    suggestions.add(key);
                }
            }

            // Get suggestions from tags
            for (const key of this.index.byTags.keys()) {
                if (key.startsWith(token)) {
                    suggestions.add(key);
                }
            }
        });

        return Array.from(suggestions).slice(0, 5);
    }

    getPopularTags(limit: number = 10): Array<{ tag: string; count: number }> {
        const tagCounts = new Map<string, number>();

        this.index.byTags.forEach((ids, tag) => {
            tagCounts.set(tag, ids.size);
        });

        return Array.from(tagCounts.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([tag, count]) => ({ tag, count }));
    }

    getSearchStatistics() {
        return {
            indexedTasks: this.index.byId.size,
            uniqueTitleTokens: this.index.byTitle.size,
            uniqueDescriptionTokens: this.index.byDescription.size,
            uniqueTags: this.index.byTags.size
        };
    }
}