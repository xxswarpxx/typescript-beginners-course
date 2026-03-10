export enum TaskStatus {
    Todo = "TODO",
    InProgress = "IN_PROGRESS",
    Review = "REVIEW",
    Done = "DONE",
    Archived = "ARCHIVED"
}

export enum TaskPriority {
    Low = "LOW",
    Medium = "MEDIUM",
    High = "HIGH",
    Critical = "CRITICAL"
}

export enum UserRole {
    Admin = "ADMIN",
    Manager = "MANAGER",
    Member = "MEMBER",
    Viewer = "VIEWER"
}

export enum ProjectStatus {
    Active = "ACTIVE",
    Completed = "COMPLETED",
    Archived = "ARCHIVED",
    OnHold = "ON_HOLD"
}

export enum Permission {
    CreateTask = "CREATE_TASK",
    UpdateTask = "UPDATE_TASK",
    DeleteTask = "DELETE_TASK",
    AssignTask = "ASSIGN_TASK",
    CreateProject = "CREATE_PROJECT",
    UpdateProject = "UPDATE_PROJECT",
    DeleteProject = "DELETE_PROJECT",
    ManageUsers = "MANAGE_USERS",
    ViewReports = "VIEW_REPORTS"
}