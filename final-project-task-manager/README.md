# Task Manager 📋

A comprehensive command-line task management application built with TypeScript.

## 🚀 Features

### Core Features
- ✅ Create, read, update, and delete tasks
- ✅ Organize tasks into projects
- ✅ User management with roles (Admin, Manager, Member, Viewer)
- ✅ Task comments and attachments
- ✅ Task status tracking (Todo, In Progress, Review, Done)
- ✅ Priority levels (Low, Medium, High, Critical)
- ✅ Tags and categories
- ✅ Task dependencies

### Advanced Features
- 🔍 Full-text search with fuzzy matching
- 📊 Report generation (text, markdown, JSON)
- 💾 Data persistence with JSON files
- 🔄 Backup and restore functionality
- 📁 Export to CSV/JSON
- 📈 Progress tracking
- ⏰ Due date reminders
- 📎 File attachments

### Technical Features
- 🏗️ Built with TypeScript
- 🎨 Decorators for logging, caching, and validation
- 🔒 Type-safe APIs
- 🧪 Comprehensive error handling
- 📦 Modular architecture
- 🚦 CLI interface with beautiful formatting

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd task-manager

# Install dependencies
npm install

# Build the project
npm run build

# Run the application
npm start

# Run in development mode
npm run dev
```

## 🎮 Usage

```bash
# Start the application
task-manager

# Or if not installed globally
npm start
```

### Menu Navigation

```
=====================================
      TASK MANAGER v1.0
=====================================

Main Menu:
1. Task Management
2. Project Management
3. User Management
4. Search & Reports
5. Data Management
6. Exit
```

## 🏗️ Architecture

```
task-manager/
├── src/
│   ├── index.ts                 # Entry point
│   ├── classes/                 # Core classes
│   ├── interfaces/              # TypeScript interfaces
│   ├── types/                   # Enums and types
│   ├── decorators/              # Custom decorators
│   ├── utils/                    # Utilities
│   └── errors/                   # Custom errors
├── data/                         # Data storage
├── tests/                         # Tests
└── docs/                          # Documentation
```

## 🛠️ Development

```bash
# Type check
npm run type-check

# Lint
npm run lint

# Format code
npm run format

# Run tests
npm test

# Build
npm run build

# Watch mode
npm run watch
```

## 📊 Reports

The application can generate various reports:

- Task summary reports
- Project progress reports
- User activity reports
- Export to JSON, CSV, or Markdown

Example report:
```
📋 TASK REPORT
=====================================

SUMMARY:
Total Tasks: 15
Completed: 8
Overdue: 2

TODO (5):
🔴 Implement authentication
🟠 Design database schema
...

IN_PROGRESS (3):
✅ Fix login bug
...
```

## 🔒 Security

- Input validation on all user inputs
- Role-based access control
- Data sanitization
- Secure file operations
- No sensitive data exposure

## 🧪 Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## ⚡ Performance

- Optimized data structures (Maps for O(1) lookups)
- Caching decorators for expensive operations
- Lazy loading where appropriate
- Efficient search with fuzzy matching

## 🎯 Future Improvements

- [ ] REST API with Express
- [ ] Web interface with React
- [ ] Database integration (PostgreSQL, MongoDB)
- [ ] Real-time updates with WebSockets
- [ ] Mobile app with React Native
- [ ] Email notifications
- [ ] Calendar integration
- [ ] Time tracking analytics