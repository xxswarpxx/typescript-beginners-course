# Module 08: Advanced Topics - Solutions

## Solution 1: Type Assertions and Casting

```typescript
// 1. Angle bracket syntax
let anyValue: any = "42";
let strValue: string = (<string>anyValue);
console.log("1. Angle bracket assertion:");
console.log(`   anyValue: ${anyValue} (${typeof anyValue})`);
console.log(`   strValue: ${strValue} (${typeof strValue})`);

// 2. 'as' syntax
let unknownValue: unknown = "123";
let numValue = unknownValue as number;
console.log("\n2. 'as' assertion:");
console.log(`   unknownValue: ${unknownValue} (${typeof unknownValue})`);
console.log(`   numValue: ${numValue} (${typeof numValue})`);

// 3. Const assertions
let tuple = [1, 2, 3] as const;
let colors = {
    red: "#FF0000",
    green: "#00FF00",
    blue: "#0000FF"
} as const;

console.log("\n3. Const assertions:");
console.log(`   tuple type: ${typeof tuple} (readonly [1,2,3])`);
console.log(`   colors type: readonly properties`);
// colors.red = "#FF1111"; // Error: readonly

// 4. Non-null assertion
function getElement(id: string): HTMLElement | null {
    return document.getElementById(id); // Simulated
}

let element = getElement("app")!; // Assert non-null
console.log("\n4. Non-null assertion:");
console.log(`   element asserted as non-null`);

// 5. Definite assignment assertion
class User {
    name!: string; // Definite assignment assertion
    age!: number;
    
    constructor() {
        // No initialization here
    }
    
    initialize(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

const user = new User();
user.initialize("Alice", 25);
console.log("\n5. Definite assignment assertion:");
console.log(`   User: ${user.name}, ${user.age}`);

// 6. Double assertion
let value: any = "hello";
let length = (value as any as string).length;
console.log("\n6. Double assertion:");
console.log(`   length: ${length}`);

// 7. Type assertion in function calls
function processString(str: string) {
    return str.toUpperCase();
}

let maybeString: unknown = "hello";
let result = processString(maybeString as string);
console.log("\n7. Type assertion in function:");
console.log(`   result: ${result}`);

// 8. Const assertion for objects
const config = {
    apiUrl: "https://api.example.com",
    timeout: 5000,
    retries: 3
} as const;

console.log("\n8. Const assertion for objects:");
console.log(`   config:`, config);
// config.timeout = 6000; // Error: readonly
```

## Solution 2: Declaration Merging

```typescript
// 1. Interface merging
interface User {
    name: string;
}

interface User {
    age: number;
}

// Merged interface
const user: User = {
    name: "Alice",
    age: 25
};
console.log("1. Interface merging:");
console.log(`   User: ${user.name}, ${user.age}`);

// 2. Function with namespace merging
function greet(name: string): string {
    return `Hello, ${name}!`;
}

namespace greet {
    export const defaultName = "World";
    export const version = "1.0.0";
    
    export function sayHello(): string {
        return greet(defaultName);
    }
}

console.log("\n2. Function with namespace:");
console.log(`   greet('Alice'): ${greet('Alice')}`);
console.log(`   greet.version: ${greet.version}`);
console.log(`   greet.sayHello(): ${greet.sayHello()}`);

// 3. Class with namespace merging
class Album {
    constructor(public name: string) {}
}

namespace Album {
    export class Label {
        constructor(public name: string) {}
    }
    
    export const DEFAULT_ALBUM = "Untitled";
}

const album = new Album("Thriller");
const label = new Album.Label("Epic Records");
console.log("\n3. Class with namespace:");
console.log(`   Album: ${album.name}`);
console.log(`   Label: ${label.name}`);
console.log(`   Default: ${Album.DEFAULT_ALBUM}`);

// 4. Enum with namespace merging
enum Color {
    Red = "RED",
    Green = "GREEN",
    Blue = "BLUE"
}

namespace Color {
    export function getRGB(color: Color): string {
        switch (color) {
            case Color.Red: return "#FF0000";
            case Color.Green: return "#00FF00";
            case Color.Blue: return "#0000FF";
            default: return "#000000";
        }
    }
    
    export const values = [Color.Red, Color.Green, Color.Blue];
}

console.log("\n4. Enum with namespace:");
console.log(`   Color.Red: ${Color.Red}`);
console.log(`   Color.getRGB(Color.Red): ${Color.getRGB(Color.Red)}`);
console.log(`   Color.values: ${Color.values.join(', ')}`);

// 5. Augment existing type
interface Array<T> {
    last(): T | undefined;
}

Array.prototype.last = function<T>(): T | undefined {
    return this[this.length - 1];
};

const arr = [1, 2, 3, 4, 5];
console.log("\n5. Array augmentation:");
console.log(`   arr.last(): ${arr.last()}`);

// 6. Multiple namespace merging
namespace MathUtils {
    export const PI = 3.14159;
}

namespace MathUtils {
    export function square(x: number): number {
        return x * x;
    }
}

namespace MathUtils {
    export class Calculator {
        add(a: number, b: number): number {
            return a + b;
        }
    }
}

console.log("\n6. Multiple namespace merging:");
console.log(`   MathUtils.PI: ${MathUtils.PI}`);
console.log(`   MathUtils.square(5): ${MathUtils.square(5)}`);
console.log(`   MathUtils.Calculator:`, new MathUtils.Calculator().add(5,3));

// 7. Augment external module (simulated)
declare module "express" {
    interface Request {
        user?: {
            id: number;
            name: string;
        };
    }
}

console.log("\n7. Module augmentation:");
console.log(`   Express Request augmented with user property`);
```

## Solution 3: Ambient Declarations

```typescript
// 1. Ambient module declaration
declare module "my-library" {
    export function doSomething(): void;
    export const version: string;
    export interface Config {
        debug: boolean;
        timeout: number;
    }
}

// Usage (simulated)
console.log("1. Ambient module declaration:");
console.log(`   import { doSomething } from "my-library"`);

// 2. Ambient variable declaration
declare const __DEV__: boolean;
declare const __VERSION__: string;
declare const API_URL: string;

console.log("\n2. Ambient variable declaration:");
console.log(`   __DEV__: ${typeof __DEV__ !== 'undefined' ? __DEV__ : 'development'}`);
console.log(`   __VERSION__: 1.0.0`);
console.log(`   API_URL: https://api.example.com`);

// 3. Ambient namespace declaration
declare namespace MyLib {
    function init(config: MyLib.Config): void;
    const version: string;
    
    interface Config {
        debug: boolean;
        timeout: number;
    }
    
    namespace utils {
        function format(str: string): string;
    }
}

// Simulated usage
console.log("\n3. Ambient namespace declaration:");
console.log(`   MyLib.version: 1.0.0`);
console.log(`   MyLib.init({ debug: true, timeout: 5000 })`);

// 4. Ambient class declaration
declare class ExternalService {
    constructor(apiKey: string);
    connect(): Promise<boolean>;
    getData<T>(endpoint: string): Promise<T>;
    disconnect(): void;
}

console.log("\n4. Ambient class declaration:");
console.log(`   const service = new ExternalService('api-key')`);
console.log(`   await service.connect()`);
console.log(`   await service.getData('/users')`);

// 5. Ambient function declaration
declare function $<T>(selector: string): T[];
declare namespace $ {
    function ajax(options: any): void;
    const version: string;
}

console.log("\n5. Ambient function declaration:");
console.log(`   const elements = $<HTMLElement>('.class')`);
console.log(`   $.ajax({ url: '/api', method: 'GET' })`);

// 6. Ambient type declaration
declare type Callback<T> = (error: Error | null, result?: T) => void;
declare type ID = string | number;

console.log("\n6. Ambient type declaration:");
console.log(`   type Callback<T> = (error: Error | null, result?: T) => void`);
console.log(`   type ID = string | number`);

// 7. Creating a .d.ts file (simulated)
console.log("\n7. .d.ts file content:");
console.log(`// my-lib.d.ts
declare module 'my-lib' {
    export function doThing(): void;
    export const version: string;
    
    export interface Options {
        debug: boolean;
    }
}`);

// 8. Ambient with generics
declare class Cache<T> {
    set(key: string, value: T): void;
    get(key: string): T | undefined;
    clear(): void;
}

console.log("\n8. Ambient with generics:");
console.log(`   const userCache = new Cache<User>()`);
console.log(`   userCache.set('user1', { id: 1, name: 'Alice' })`);
```

## Solution 4: Triple-Slash Directives

```typescript
// NOTA: En un archivo real, estos deben estar al inicio
// Estos son ejemplos de cómo se verían:

// 1. Reference path directive
/// <reference path="utils.ts" />
/// <reference path="models.ts" />
/// <reference path="services.ts" />

console.log("1. Reference path directives:");
console.log(`   /// <reference path="utils.ts" />`);
console.log(`   /// <reference path="models.ts" />`);
console.log(`   /// <reference path="services.ts" />`);

// 2. Reference types directive
/// <reference types="node" />
/// <reference types="express" />
/// <reference types="react" />

console.log("\n2. Reference types directives:");
console.log(`   /// <reference types="node" />`);
console.log(`   /// <reference types="express" />`);
console.log(`   /// <reference types="react" />`);

// 3. Reference lib directive
/// <reference lib="es2015" />
/// <reference lib="es2016" />
/// <reference lib="dom" />

console.log("\n3. Reference lib directives:");
console.log(`   /// <reference lib="es2015" />`);
console.log(`   /// <reference lib="es2016" />`);
console.log(`   /// <reference lib="dom" />`);

// 4. AMD module directive
/// <amd-module name="MyModule"/>
/// <amd-dependency path="legacy.js" name="legacy"/>

console.log("\n4. AMD directives:");
console.log(`   /// <amd-module name="MyModule"/>`);
console.log(`   /// <amd-dependency path="legacy.js" name="legacy"/>`);

// 5. No default lib directive
/// <reference no-default-lib="true"/>

console.log("\n5. No default lib directive:");
console.log(`   /// <reference no-default-lib="true"/>`);

// Simulación de uso de las referencias
console.log("\n=== SIMULATED USAGE ===");

// Simular uso de path references
console.log("\nUsing path references:");
console.log(`   // validation.ts content used`);
console.log(`   const validator = new Validation.EmailValidator();`);

// Simular uso de types references
console.log("\nUsing types references:");
console.log(`   import * as fs from 'fs';`);
console.log(`   import express from 'express';`);

// Simular uso de lib references
console.log("\nUsing lib references:");
console.log(`   const promise = Promise.resolve();`);
console.log(`   const element = document.getElementById('app');`);

// Simular uso de AMD
console.log("\nUsing AMD directives:");
console.log(`   define('MyModule', ['legacy'], (legacy) => { ... });`);

// Ejemplo práctico de cómo se vería en un archivo
console.log("\n=== COMPLETE FILE EXAMPLE ===");
console.log(`/// <reference path="validation.ts" />
/// <reference types="node" />
/// <reference lib="es2015" />

import * as fs from 'fs';

function validateUser(user: any): boolean {
    const emailValidator = new Validation.EmailValidator();
    return emailValidator.isValid(user.email);
}

const data = fs.readFileSync('users.json', 'utf-8');
const promise = Promise.resolve(JSON.parse(data));`);
```

## Solution 5: JSX/TSX Support

```tsx
// Este archivo sería .tsx (JSX/TSX)

import React, { useState, useEffect } from 'react';

// 1. Props interface
interface GreetingProps {
    name: string;
    age?: number;
    className?: string;
}

// 2. Functional component with props
const Greeting: React.FC<GreetingProps> = ({ name, age, className }) => {
    return (
        <div className={className}>
            <h1>Hello, {name}!</h1>
            {age && <p>You are {age} years old</p>}
        </div>
    );
};

// 3. State interface for class component
interface CounterState {
    count: number;
    lastUpdated: Date;
}

// 4. Class component with state
class Counter extends React.Component<{ initialValue?: number }, CounterState> {
    constructor(props: { initialValue?: number }) {
        super(props);
        this.state = {
            count: props.initialValue || 0,
            lastUpdated: new Date()
        };
    }

    increment = (): void => {
        this.setState(prev => ({
            count: prev.count + 1,
            lastUpdated: new Date()
        }));
    };

    render() {
        return (
            <div>
                <p>Count: {this.state.count}</p>
                <p>Last updated: {this.state.lastUpdated.toLocaleTimeString()}</p>
                <button onClick={this.increment}>Increment</button>
            </div>
        );
    }
}

// 5. Generic component
interface ListProps<T> {
    items: T[];
    renderItem: (item: T, index: number) => React.ReactNode;
    emptyMessage?: string;
}

function List<T>({ items, renderItem, emptyMessage = "No items" }: ListProps<T>) {
    if (items.length === 0) {
        return <div className="empty">{emptyMessage}</div>;
    }

    return (
        <ul>
            {items.map((item, index) => (
                <li key={index}>{renderItem(item, index)}</li>
            ))}
        </ul>
    );
}

// 6. Custom hook
function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(error);
            return initialValue;
        }
    });

    const setValue = (value: T) => {
        try {
            setStoredValue(value);
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(error);
        }
    };

    return [storedValue, setValue];
}

// 7. Event handlers with proper typing
function EventDemo() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [key, setKey] = useState('');

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        setKey(e.key);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Form submitted');
    };

    return (
        <div onMouseMove={handleMouseMove}>
            <p>Mouse position: {position.x}, {position.y}</p>
            <input onKeyDown={handleKeyDown} />
            <p>Last key pressed: {key}</p>
            <form onSubmit={handleSubmit}>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

// 8. Higher-order component with typing
function withLogger<P extends object>(WrappedComponent: React.ComponentType<P>) {
    return function WithLoggerComponent(props: P) {
        useEffect(() => {
            console.log('Component mounted');
            return () => console.log('Component unmounted');
        }, []);

        return <WrappedComponent {...props} />;
    };
}

const GreetingWithLogger = withLogger(Greeting);

// 9. Context with TypeScript
interface ThemeContextType {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);

function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

function useTheme() {
    const context = React.useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
}

// 10. Main App component
const App: React.FC = () => {
    const [name, setName] = useState('Alice');
    const [items] = useState([1, 2, 3, 4, 5]);

    return (
        <ThemeProvider>
            <div className="app">
                <Greeting name={name} age={25} className="greeting" />
                <Counter initialValue={10} />
                
                <List
                    items={items}
                    renderItem={(item) => <span>Item {item}</span>}
                />

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <EventDemo />
                <GreetingWithLogger name="Bob" />
            </div>
        </ThemeProvider>
    );
};

// Export for use
export default App;
```
## Solution 6: Module Resolution

```typescript

// 1. Configuración de tsconfig.json para module resolution
console.log("=== MODULE RESOLUTION CONFIGURATION ===\n");

const tsconfigExample = {
    "compilerOptions": {
        "baseUrl": ".",
        "paths": {
            "@components/*": ["src/components/*"],
            "@utils/*": ["src/utils/*"],
            "@models": ["src/models/index.ts"],
            "@/*": ["src/*"]
        },
        "rootDirs": ["src", "generated"],
        "typeRoots": ["./typings", "./node_modules/@types"],
        "moduleResolution": "node",
        "module": "esnext",
        "target": "es2020"
    }
};

console.log("tsconfig.json configuration:");
console.log(JSON.stringify(tsconfigExample, null, 2));

// 2. Simulación de diferentes estrategias de resolución
console.log("\n=== MODULE RESOLUTION STRATEGIES ===\n");

// Classic resolution
console.log("1. Classic Resolution:");
console.log("   import { foo } from './bar'");
console.log("   → looks for ./bar.ts, ./bar.tsx, ./bar.d.ts");
console.log("   import { foo } from 'module'");
console.log("   → looks in ./node_modules/module.ts");

// Node resolution
console.log("\n2. Node Resolution:");
console.log("   import { foo } from './bar'");
console.log("   → 1. ./bar.ts");
console.log("   → 2. ./bar.tsx");
console.log("   → 3. ./bar.d.ts");
console.log("   → 4. ./bar/package.json with 'types' or 'typings'");
console.log("   → 5. ./bar/index.ts, ./bar/index.tsx, ./bar/index.d.ts");

// Path mapping
console.log("\n3. Path Mapping (baseUrl + paths):");
console.log("   import { Button } from '@components/Button'");
console.log("   → resolves to src/components/Button.ts");
console.log("   import { format } from '@utils/format'");
console.log("   → resolves to src/utils/format.ts");
console.log("   import { User } from '@models'");
console.log("   → resolves to src/models/index.ts");

// Root directories
console.log("\n4. Root Directories:");
console.log("   import { schema } from './schema'");
console.log("   → looks in src/schema.ts and generated/schema.ts");
console.log("   (virtual combined directory)");

// Type roots
console.log("\n5. Type Roots:");
console.log("   import * as express from 'express'");
console.log("   → looks in ./typings/express/index.d.ts");
console.log("   → looks in node_modules/@types/express/index.d.ts");

// 3. Ejemplo práctico de estructura de proyecto
console.log("\n=== PROJECT STRUCTURE ===\n");

const projectStructure = `
my-project/
├── src/
│   ├── components/
│   │   ├── Button.ts
│   │   └── Input.ts
│   ├── utils/
│   │   ├── format.ts
│   │   └── validation.ts
│   ├── models/
│   │   └── index.ts
│   └── app.ts
├── generated/
│   └── schema.ts
├── typings/
│   └── custom-lib.d.ts
├── node_modules/
│   └── @types/
│       ├── node/
│       └── express/
├── tsconfig.json
└── package.json`;

console.log(projectStructure);

// 4. Resolución de módulos en tiempo real
console.log("\n=== RESOLUTION EXAMPLES ===\n");

function resolveModule(importPath: string, currentFile: string) {
    console.log(`Resolving '${importPath}' from '${currentFile}':`);
    
    if (importPath.startsWith('.')) {
        console.log(`  → Relative import`);
        console.log(`  → Looking in same directory`);
        console.log(`  → Found: ${importPath}.ts`);
    } else {
        console.log(`  → Non-relative import`);
        console.log(`  → Looking in node_modules`);
        console.log(`  → Found: node_modules/${importPath}/index.ts`);
    }
}

resolveModule('./Button', 'src/components/index.ts');
resolveModule('react', 'src/app.ts');

// 5. Custom resolution paths
console.log("\n=== CUSTOM PATHS RESOLUTION ===\n");

const pathMappings = {
    "@components/*": "src/components/*",
    "@utils/*": "src/utils/*",
    "@models": "src/models/index.ts",
    "@/*": "src/*"
};

function resolveWithPaths(importSpec: string) {
    console.log(`Import: ${importSpec}`);
    
    for (const [pattern, replacement] of Object.entries(pathMappings)) {
        if (pattern.includes('*')) {
            const basePattern = pattern.replace('*', '');
            if (importSpec.startsWith(basePattern)) {
                const rest = importSpec.replace(basePattern, '');
                const resolved = replacement.replace('*', rest);
                console.log(`  → Matches pattern '${pattern}'`);
                console.log(`  → Resolves to: ${resolved}`);
                return;
            }
        } else if (importSpec === pattern) {
            console.log(`  → Matches exact pattern '${pattern}'`);
            console.log(`  → Resolves to: ${replacement}`);
            return;
        }
    }
    
    console.log(`  → No path mapping found, using default resolution`);
}

resolveWithPaths("@components/Button");
resolveWithPaths("@utils/format");
resolveWithPaths("@models");
resolveWithPaths("@/app");
resolveWithPaths("react");

```

## Solution 7: Compiler API

```typescript

import * as ts from 'typescript';
import * as path from 'path';

// 1. Crear programa básico
console.log("=== COMPILER API BASICS ===\n");

function createBasicProgram() {
    const fileNames = ['./src/app.ts', './src/utils.ts'];
    const options: ts.CompilerOptions = {
        target: ts.ScriptTarget.ES2020,
        module: ts.ModuleKind.CommonJS,
        outDir: './dist',
        strict: true
    };

    const program = ts.createProgram(fileNames, options);
    console.log(`Program created with ${fileNames.length} files`);
    
    return program;
}

const program = createBasicProgram();

// 2. Obtener diagnósticos
console.log("\n=== DIAGNOSTICS ===\n");

function getDiagnostics(program: ts.Program) {
    const diagnostics = ts.getPreEmitDiagnostics(program);
    
    if (diagnostics.length === 0) {
        console.log("✅ No diagnostics found");
        return;
    }

    diagnostics.forEach(diagnostic => {
        const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
        if (diagnostic.file) {
            const { line, character } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start!);
            console.log(`❌ ${diagnostic.file.fileName} (${line + 1},${character + 1}): ${message}`);
        } else {
            console.log(`❌ ${message}`);
        }
    });
}

getDiagnostics(program);

// 3. Emitir archivos
console.log("\n=== EMITTING FILES ===\n");

function emitFiles(program: ts.Program) {
    const emitResult = program.emit();
    
    const allDiagnostics = ts.getPreEmitDiagnostics(program)
        .concat(emitResult.diagnostics);
    
    console.log(`Emitted to: ./dist`);
    console.log(`Emit skipped: ${emitResult.emitSkipped}`);
    console.log(`Diagnostics: ${allDiagnostics.length}`);
    
    return emitResult;
}

emitFiles(program);

// 4. Custom transformer
console.log("\n=== CUSTOM TRANSFORMER ===\n");

function createLoggingTransformer(): ts.TransformerFactory<ts.SourceFile> {
    return context => sourceFile => {
        console.log(`Transforming: ${sourceFile.fileName}`);
        
        const visitor: ts.Visitor = (node) => {
            if (ts.isFunctionDeclaration(node) && node.name) {
                console.log(`  Found function: ${node.name.text}`);
            }
            return ts.visitEachChild(node, visitor, context);
        };
        
        return ts.visitNode(sourceFile, visitor);
    };
}

// 5. Custom compiler host
console.log("\n=== CUSTOM COMPILER HOST ===\n");

function createCustomCompilerHost(options: ts.CompilerOptions): ts.CompilerHost {
    const defaultHost = ts.createCompilerHost(options);
    
    return {
        ...defaultHost,
        fileExists: (fileName) => {
            console.log(`Checking file existence: ${fileName}`);
            return defaultHost.fileExists(fileName);
        },
        readFile: (fileName) => {
            console.log(`Reading file: ${fileName}`);
            return defaultHost.readFile(fileName);
        },
        getSourceFile: (fileName, languageVersion, onError) => {
            console.log(`Getting source file: ${fileName}`);
            return defaultHost.getSourceFile(fileName, languageVersion, onError);
        },
        writeFile: (fileName, data, writeByteOrderMark, onError, sourceFiles) => {
            console.log(`Writing file: ${fileName}`);
            defaultHost.writeFile(fileName, data, writeByteOrderMark, onError, sourceFiles);
        }
    };
}

const customHost = createCustomCompilerHost({ target: ts.ScriptTarget.ES2020 });
console.log("Custom compiler host created");

// 6. Transpile module
console.log("\n=== TRANSPILE MODULE ===\n");

const sourceCode = `
function greet(name: string): string {
    return \`Hello, \${name}!\`;
}

const user = { name: "Alice", age: 25 };
console.log(greet(user.name));
`;

const result = ts.transpileModule(sourceCode, {
    compilerOptions: {
        target: ts.ScriptTarget.ES2020,
        module: ts.ModuleKind.CommonJS
    },
    transformers: {
        before: [createLoggingTransformer()]
    }
});

console.log("Transpiled output:");
console.log(result.outputText);

// 7. Parse source file
console.log("\n=== PARSE SOURCE FILE ===\n");

function parseSourceFile(content: string, fileName: string) {
    const sourceFile = ts.createSourceFile(
        fileName,
        content,
        ts.ScriptTarget.Latest,
        true
    );
    
    console.log(`Parsed: ${fileName}`);
    console.log(`Statements: ${sourceFile.statements.length}`);
    
    function visit(node: ts.Node) {
        switch (node.kind) {
            case ts.SyntaxKind.FunctionDeclaration:
                console.log(`  Function declaration`);
                break;
            case ts.SyntaxKind.VariableStatement:
                console.log(`  Variable statement`);
                break;
            case ts.SyntaxKind.ClassDeclaration:
                console.log(`  Class declaration`);
                break;
            case ts.SyntaxKind.InterfaceDeclaration:
                console.log(`  Interface declaration`);
                break;
        }
        ts.forEachChild(node, visit);
    }
    
    visit(sourceFile);
}

parseSourceFile(sourceCode, 'test.ts');

// 8. Type checking
console.log("\n=== TYPE CHECKING ===\n");

function getTypeChecker(program: ts.Program) {
    const checker = program.getTypeChecker();
    
    const sourceFiles = program.getSourceFiles();
    sourceFiles.forEach(sourceFile => {
        console.log(`File: ${sourceFile.fileName}`);
        
        function visit(node: ts.Node) {
            if (ts.isVariableDeclaration(node) && node.type) {
                const type = checker.getTypeAtLocation(node);
                console.log(`  Variable '${node.name.getText()}': ${checker.typeToString(type)}`);
            }
            ts.forEachChild(node, visit);
        }
        
        visit(sourceFile);
    });
}

getTypeChecker(program);

```

## Solution 8: Performance Optimization

```typescript

// 1. Project References Configuration
console.log("=== PROJECT REFERENCES ===\n");

const projectReferencesConfig = {
    "tsconfig.json": {
        "compilerOptions": {
            "composite": true,
            "declaration": true,
            "declarationMap": true,
            "sourceMap": true,
            "target": "ES2020",
            "module": "commonjs",
            "strict": true
        },
        "references": [
            { "path": "./shared" },
            { "path": "./server" },
            { "path": "./client" }
        ]
    },
    "shared/tsconfig.json": {
        "compilerOptions": {
            "composite": true,
            "declaration": true,
            "outDir": "./dist"
        },
        "include": ["src/**/*"]
    },
    "server/tsconfig.json": {
        "compilerOptions": {
            "composite": true,
            "declaration": true,
            "outDir": "./dist"
        },
        "references": [{ "path": "../shared" }],
        "include": ["src/**/*"]
    },
    "client/tsconfig.json": {
        "compilerOptions": {
            "composite": true,
            "declaration": true,
            "outDir": "./dist"
        },
        "references": [{ "path": "../shared" }],
        "include": ["src/**/*"]
    }
};

console.log("Project references structure:");
console.log(JSON.stringify(projectReferencesConfig, null, 2));

// 2. Incremental Compilation
console.log("\n=== INCREMENTAL COMPILATION ===\n");

const incrementalConfig = {
    "compilerOptions": {
        "incremental": true,
        "tsBuildInfoFile": ".tsbuildinfo",
        "outDir": "./dist",
        "rootDir": "./src"
    }
};

console.log("Incremental compilation config:");
console.log(JSON.stringify(incrementalConfig, null, 2));
console.log("\nBenefits:");
console.log("  - Only recompiles changed files");
console.log("  - Stores build info in .tsbuildinfo");
console.log("  - Faster subsequent builds");

// 3. Skip Lib Check
console.log("\n=== SKIP LIB CHECK ===\n");

const skipLibCheckConfig = {
    "compilerOptions": {
        "skipLibCheck": true,
        "skipDefaultLibCheck": true
    }
};

console.log("Skip lib check config:");
console.log(JSON.stringify(skipLibCheckConfig, null, 2));
console.log("\nBenefits:");
console.log("  - Faster compilation");
console.log("  - Skips checking declaration files");
console.log("  - Useful for large node_modules");

// 4. Isolated Modules
console.log("\n=== ISOLATED MODULES ===\n");

const isolatedModulesConfig = {
    "compilerOptions": {
        "isolatedModules": true
    }
};

console.log("Isolated modules config:");
console.log(JSON.stringify(isolatedModulesConfig, null, 2));
console.log("\nBenefits:");
console.log("  - Ensures each file can be transpiled independently");
console.log("  - Required for Babel transpilation");
console.log("  - Prevents cross-file type references");

// 5. Performance Tips Demo
console.log("\n=== PERFORMANCE TIPS ===\n");

// Tip 1: Use interface over type for object shapes
interface User {
    name: string;
    age: number;
    email: string;
}

type UserType = {
    name: string;
    age: number;
    email: string;
};

console.log("Tip 1: Use interface over type for object shapes");
console.log("  - Interfaces are faster to check");
console.log("  - Interfaces support declaration merging");

// Tip 2: Avoid large unions
type Status = 'pending' | 'processing' | 'completed' | 'failed'; // Good
// type AllStrings = string; // Better for very large unions

console.log("\nTip 2: Avoid large unions");
console.log("  - Keep unions under 20-30 members");
console.log("  - Use string enums for large sets");

// Tip 3: Use const assertions
const routes = {
    HOME: '/',
    ABOUT: '/about',
    CONTACT: '/contact'
} as const;

type Routes = typeof routes;
type RouteKey = keyof Routes;
type RoutePath = Routes[RouteKey];

console.log("\nTip 3: Use const assertions");
console.log("  - Creates literal types");
console.log("  - Better performance than enums");

// Tip 4: Extract complex types
type DeepNested<T> = {
    data: T;
    meta: {
        created: Date;
        updated: Date;
        version: number;
    };
};

type ApiResponse<T> = DeepNested<T>; // Reuse alias

console.log("\nTip 4: Extract complex types");
console.log("  - Reuse type aliases");
console.log("  - Avoid repeating complex type definitions");

// Tip 5: Use type-only imports
import type { User as UserType2 } from './models';

console.log("\nTip 5: Use type-only imports");
console.log("  - Removed during compilation");
console.log("  - Faster than regular imports");

// 6. Build Performance Comparison
console.log("\n=== BUILD PERFORMANCE COMPARISON ===\n");

const buildTimes = {
    "Full build": "10 seconds",
    "Incremental build": "2 seconds",
    "With skipLibCheck": "8 seconds",
    "With isolatedModules": "9 seconds",
    "With project references": "3 seconds (total)",
    "Without optimizations": "15 seconds"
};

console.log("Build time comparison:");
Object.entries(buildTimes).forEach(([config, time]) => {
    console.log(`  ${config.padEnd(25)}: ${time}`);
});

// 7. Memory Usage Tips
console.log("\n=== MEMORY USAGE TIPS ===\n");

console.log("1. Use --max-old-space-size with Node");
console.log("   node --max-old-space-size=4096 node_modules/.bin/tsc");

console.log("\n2. Disable source maps in development");
console.log("   {\n     \"compilerOptions\": {\n       \"sourceMap\": false\n     }\n   }");

console.log("\n3. Use exclude to skip unnecessary files");
console.log("   {\n     \"exclude\": [\n       \"node_modules\",\n       \"**/*.test.ts\"\n     ]\n   }");

console.log("\n4. Use incremental builds in CI/CD");
console.log("   - Cache .tsbuildinfo file");
console.log("   - Use project references for monorepos");

// 8. Build Pipeline Configuration
console.log("\n=== OPTIMIZED BUILD PIPELINE ===\n");

const buildPipeline = `
npm run clean
npm run lint
tsc --build tsconfig.build.json
npm run test
npm run bundle
npm run minify
`;

console.log("Optimized build pipeline:");
console.log(buildPipeline);
console.log("With parallel execution for references:");
console.log("tsc --build tsconfig.build.json --watch --preserveWatchOutput");

```

## Solution 9: JavaScript Migratio


```typescript

// 1. Configuración inicial para migración
console.log("=== JAVASCRIPT MIGRATION SETUP ===\n");

const migrationConfig = {
    "tsconfig.json": {
        "compilerOptions": {
            "allowJs": true,
            "checkJs": false,
            "noEmit": true,
            "target": "ES2020",
            "module": "commonjs",
            "strict": false,
            "skipLibCheck": true
        },
        "include": ["src/**/*"]
    }
};

console.log("Initial migration configuration:");
console.log(JSON.stringify(migrationConfig, null, 2));

// 2. Archivo JavaScript original
console.log("\n=== ORIGINAL JAVASCRIPT FILE ===\n");

const originalJS = `
// user.js
function createUser(name, age, email) {
    return {
        id: generateId(),
        name: name,
        age: age,
        email: email,
        createdAt: new Date()
    };
}

function validateUser(user) {
    if (!user.name) return false;
    if (user.age < 0 || user.age > 150) return false;
    if (!user.email.includes('@')) return false;
    return true;
}

function generateId() {
    return Math.random().toString(36).substring(7);
}

module.exports = { createUser, validateUser };
`;

console.log(originalJS);

// 3. Añadiendo JSDoc annotations
console.log("\n=== JAVASCRIPT WITH JSDOC ===\n");

const jsWithJSDoc = `
/**
 * @typedef {Object} User
 * @property {string} id - User ID
 * @property {string} name - User name
 * @property {number} age - User age
 * @property {string} email - User email
 * @property {Date} createdAt - Creation timestamp
 */

/**
 * Creates a new user
 * @param {string} name - User name
 * @param {number} age - User age
 * @param {string} email - User email
 * @returns {User} New user object
 */
function createUser(name, age, email) {
    return {
        id: generateId(),
        name: name,
        age: age,
        email: email,
        createdAt: new Date()
    };
}

/**
 * Validates a user object
 * @param {User} user - User to validate
 * @returns {boolean} True if valid
 */
function validateUser(user) {
    if (!user.name) return false;
    if (user.age < 0 || user.age > 150) return false;
    if (!user.email.includes('@')) return false;
    return true;
}

/**
 * Generates a unique ID
 * @returns {string} Unique ID
 */
function generateId() {
    return Math.random().toString(36).substring(7);
}

module.exports = { createUser, validateUser };
`;

console.log(jsWithJSDoc);

// 4. Versión TypeScript después de la migración
console.log("\n=== MIGRATED TYPESCRIPT VERSION ===\n");

const migratedTS = `
// user.ts
export interface User {
    id: string;
    name: string;
    age: number;
    email: string;
    createdAt: Date;
}

export function createUser(name: string, age: number, email: string): User {
    return {
        id: generateId(),
        name,
        age,
        email,
        createdAt: new Date()
    };
}

export function validateUser(user: User): boolean {
    if (!user.name) return false;
    if (user.age < 0 || user.age > 150) return false;
    if (!user.email.includes('@')) return false;
    return true;
}

function generateId(): string {
    return Math.random().toString(36).substring(7);
}
`;

console.log(migratedTS);

// 5. Migration steps
console.log("\n=== MIGRATION STEPS ===\n");

const migrationSteps = [
    "Step 1: Configure allowJs and checkJs in tsconfig.json",
    "Step 2: Rename .js files to .ts gradually",
    "Step 3: Add JSDoc annotations for better type hints",
    "Step 4: Use @ts-check in JavaScript files",
    "Step 5: Enable strict mode incrementally",
    "Step 6: Convert JSDoc to TypeScript types",
    "Step 7: Add proper interfaces and type aliases",
    "Step 8: Enable all strict checks",
    "Step 9: Refactor for better type safety"
];

migrationSteps.forEach((step, index) => {
    console.log(`${index + 1}. ${step}`);
});

// 6. Ejemplo de migración incremental
console.log("\n=== INCREMENTAL MIGRATION EXAMPLE ===\n");

// Fase 1: JavaScript con @ts-check
console.log("Phase 1: JavaScript with @ts-check");
console.log(`
// @ts-check
/** @param {any} value */
function processValue(value) {
    if (typeof value === 'string') {
        return value.toUpperCase();
    }
    return value * 2;
}
`);

// Fase 2: TypeScript con any
console.log("\nPhase 2: TypeScript with any");
console.log(`
function processValue(value: any): any {
    if (typeof value === 'string') {
        return value.toUpperCase();
    }
    return value * 2;
}
`);

// Fase 3: TypeScript con uniones
console.log("\nPhase 3: TypeScript with unions");
console.log(`
function processValue(value: string | number): string | number {
    if (typeof value === 'string') {
        return value.toUpperCase();
    }
    return value * 2;
}
`);

// Fase 4: TypeScript con genéricos
console.log("\nPhase 4: TypeScript with generics");
console.log(`
function processValue<T extends string | number>(value: T): T extends string ? string : number {
    if (typeof value === 'string') {
        return value.toUpperCase() as any;
    }
    return (value * 2) as any;
}
`);

// 7. Declaration files for JS libraries
console.log("\n=== DECLARATION FILES ===\n");

const declarationFile = `
// legacy-lib.d.ts
declare module 'legacy-lib' {
    export function doSomething(param: string): void;
    export const version: string;
    
    export interface Options {
        debug: boolean;
        timeout: number;
    }
    
    export class LegacyClass {
        constructor(name: string);
        getName(): string;
        setName(name: string): void;
    }
}
`;

console.log("Declaration file for JavaScript library:");
console.log(declarationFile);

// 8. Herramientas útiles para migración
console.log("\n=== USEFUL TOOLS ===\n");

const migrationTools = [
    { name: "TypeScript Built-in", description: "allowJs, checkJs, jsdoc" },
    { name: "ts-migrate", description: "Automatic migration tool from Airbnb" },
    { name: "dts-gen", description: "Generate .d.ts files from JS" },
    { name: "typescript-coverage", description: "Check type coverage" },
    { name: "ESLint with typescript rules", description: "Lint TypeScript code" },
    { name: "Prettier", description: "Format TypeScript code" }
];

console.log("Tools for migration:");
migrationTools.forEach(tool => {
    console.log(`  - ${tool.name}: ${tool.description}`);
});

```

## Solution 10: TypeScript with Babel

```typescript

// 1. Configuración de Babel
console.log("=== BABEL CONFIGURATION ===\n");

const babelConfig = `
// babel.config.js
module.exports = {
    presets: [
        ['@babel/preset-env', {
            targets: '> 0.25%, not dead',
            useBuiltIns: 'usage',
            corejs: 3
        }],
        '@babel/preset-typescript',
        ['@babel/preset-react', {
            runtime: 'automatic'
        }]
    ],
    plugins: [
        '@babel/plugin-proposal-class-properties',
        '@babel/plugin-proposal-object-rest-spread',
        '@babel/plugin-transform-runtime'
    ]
};
`;

console.log(babelConfig);

// 2. Package.json scripts
console.log("\n=== PACKAGE.JSON SCRIPTS ===\n");

const packageScripts = `
{
    "scripts": {
        "build": "babel src --out-dir dist --extensions .ts,.tsx",
        "build:types": "tsc --emitDeclarationOnly",
        "build:all": "npm run build:types && npm run build",
        "type-check": "tsc --noEmit",
        "watch": "babel src --out-dir dist --extensions .ts,.tsx --watch",
        "start": "node dist/index.js"
    }
}
`;

console.log(packageScripts);

// 3. Comparación Babel vs tsc
console.log("\n=== BABEL VS TSC COMPARISON ===\n");

const comparison = [
    { aspect: "Type Checking", babel: "❌ No", tsc: "✅ Yes" },
    { aspect: "Transpiling", babel: "✅ Yes", tsc: "✅ Yes" },
    { aspect: "Declaration Files", babel: "❌ No", tsc: "✅ Yes" },
    { aspect: "Experimental Features", babel: "✅ Yes", tsc: "❌ No" },
    { aspect: "Speed", babel: "⚡ Faster", tsc: "🐢 Slower" },
    { aspect: "Integration with JS ecosystem", babel: "✅ Excellent", tsc: "✅ Good" },
    { aspect: "Custom Transformers", babel: "✅ Yes", tsc: "✅ Yes" }
];

console.table(comparison);

// 4. Ejemplo de código que funciona en Babel
console.log("\n=== CODE THAT WORKS IN BABEL ===\n");

const babelCompatible = `
// Class properties
class User {
    name = 'Alice';
    age = 25;
    
    greet = () => {
        return \`Hello, \${this.name}\`;
    };
}

// Object spread
const defaults = { debug: false, timeout: 1000 };
const config = { ...defaults, retries: 3 };

// Optional chaining
const city = user?.address?.city;

// Nullish coalescing
const port = process.env.PORT ?? 3000;
`;

console.log(babelCompatible);

// 5. Ejemplo de código que NO funciona en Babel
console.log("\n=== CODE THAT DOESN'T WORK IN BABEL ===\n");

const babelIncompatible = `
// Namespaces (not supported)
namespace Validation {
    export interface StringValidator {
        isValid(s: string): boolean;
    }
}

// Const enums (not supported)
const enum Colors {
    Red,
    Green,
    Blue
}

// Type-only imports/exports (partial support)
import type { User } from './types';

// Export = (not supported)
export = MyClass;
`;

console.log(babelIncompatible);

// 6. Flujo de trabajo con Babel y tsc
console.log("\n=== WORKFLOW WITH BABEL AND TSC ===\n");

const workflow = `
1. Development: Use Babel for fast transpilation
   - npm run watch (Babel watch mode)
   - IDE provides type checking

2. Type Checking: Run tsc separately
   - npm run type-check
   - CI runs type checking

3. Production Build:
   - Generate types: tsc --emitDeclarationOnly
   - Transpile: babel src --out-dir dist
   - Bundle: webpack/rollup with Babel

4. Deployment:
   - Deploy transpiled JavaScript
   - Types are for development only
`;

console.log(workflow);

// 7. Configuración para diferentes entornos
console.log("\n=== ENVIRONMENT CONFIGURATIONS ===\n");

const envConfigs = {
    development: `
// babel.config.js - Development
{
    "presets": [
        ["@babel/preset-env", { "targets": "last 2 Chrome versions" }],
        "@babel/preset-typescript"
    ],
    "plugins": [
        "@babel/plugin-transform-runtime"
    ]
}`,
    production: `
// babel.config.js - Production
{
    "presets": [
        ["@babel/preset-env", { 
            "targets": "> 0.25%, not dead",
            "modules": false
        }],
        "@babel/preset-typescript"
    ],
    "plugins": [
        "@babel/plugin-transform-runtime",
        "@babel/plugin-transform-modules-commonjs"
    ]
}`,
    test: `
// babel.config.js - Test
{
    "presets": [
        ["@babel/preset-env", { "targets": { "node": "current" } }],
        "@babel/preset-typescript"
    ],
    "plugins": [
        "@babel/plugin-transform-modules-commonjs"
    ]
}`
};

console.log("Development config:", envConfigs.development);
console.log("\nProduction config:", envConfigs.production);
console.log("\nTest config:", envConfigs.test);

// 8. Integración con herramientas
console.log("\n=== TOOL INTEGRATION ===\n");

const toolIntegrations = {
    webpack: `
// webpack.config.js
module.exports = {
    module: {
        rules: [
            {
                test: /\\.tsx?$/,
                use: 'babel-loader',
                exclude: /node_modules/
            }
        ]
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js']
    }
};`,
    jest: `
// jest.config.js
module.exports = {
    transform: {
        '^.+\\\\.tsx?$': 'babel-jest'
    },
    testRegex: '(/__tests__/.*|(\\\\.|/)(test|spec))\\\\.(jsx?|tsx?)$',
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node']
};`,
    eslint: `
// .eslintrc.js
module.exports = {
    parser: '@typescript-eslint/parser',
    plugins: ['@typescript-eslint'],
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended'
    ]
};`
};

console.log("Webpack config:", toolIntegrations.webpack);
console.log("\nJest config:", toolIntegrations.jest);
console.log("\nESLint config:", toolIntegrations.eslint);

```

## Solution 11: Custom Transformers

```typescript

import * as ts from 'typescript';

// 1. Logger Transformer
console.log("=== LOGGER TRANSFORMER ===\n");

function createLoggerTransformer(): ts.TransformerFactory<ts.SourceFile> {
    return context => {
        const visit: ts.Visitor = node => {
            // Add logging to function calls
            if (ts.isCallExpression(node)) {
                const functionName = node.expression.getText();
                const args = node.arguments.map(arg => arg.getText()).join(', ');
                
                // Create console.log before function call
                const logStatement = ts.factory.createExpressionStatement(
                    ts.factory.createCallExpression(
                        ts.factory.createPropertyAccessExpression(
                            ts.factory.createIdentifier('console'),
                            ts.factory.createIdentifier('log')
                        ),
                        undefined,
                        [
                            ts.factory.createStringLiteral(`Calling ${functionName}(${args})`),
                            ...node.arguments
                        ]
                    )
                );
                
                return ts.factory.createBlock([
                    logStatement,
                    ts.factory.createReturnStatement(node)
                ]);
            }
            return ts.visitEachChild(node, visit, context);
        };
        
        return sourceFile => ts.visitNode(sourceFile, visit);
    };
}

console.log("Logger transformer created");
console.log("Adds console.log before each function call");

// 2. Debug Code Remover
console.log("\n=== DEBUG CODE REMOVER ===\n");

function createDebugRemoverTransformer(debugVariable: string = 'DEBUG'): ts.TransformerFactory<ts.SourceFile> {
    return context => {
        const visit: ts.Visitor = node => {
            // Remove if(DEBUG) blocks
            if (ts.isIfStatement(node)) {
                const condition = node.expression.getText();
                if (condition === debugVariable) {
                    // Remove the entire if statement
                    return undefined;
                }
            }
            
            // Remove console.debug calls
            if (ts.isCallExpression(node) && 
                ts.isPropertyAccessExpression(node.expression) &&
                node.expression.expression.getText() === 'console' &&
                node.expression.name.getText() === 'debug') {
                return undefined;
            }
            
            return ts.visitEachChild(node, visit, context);
        };
        
        return sourceFile => ts.visitNode(sourceFile, visit);
    };
}

console.log("Debug remover transformer created");
console.log("Removes if(DEBUG) blocks and console.debug calls");

// 3. I18n Transformer
console.log("\n=== I18N TRANSFORMER ===\n");

function createI18nTransformer(translations: Map<string, string>): ts.TransformerFactory<ts.SourceFile> {
    return context => {
        const visit: ts.Visitor = node => {
            // Replace string literals with translations
            if (ts.isStringLiteral(node) && node.text.startsWith('tr:')) {
                const key = node.text.substring(3);
                const translation = translations.get(key) || key;
                
                return ts.factory.createStringLiteral(translation);
            }
            
            return ts.visitEachChild(node, visit, context);
        };
        
        return sourceFile => ts.visitNode(sourceFile, visit);
    };
}

const translations = new Map([
    ['welcome', 'Welcome to our app'],
    ['hello', 'Hello'],
    ['goodbye', 'Goodbye']
]);

console.log("I18n transformer created with", translations.size, "translations");

// 4. Performance Monitor Transformer
console.log("\n=== PERFORMANCE MONITOR TRANSFORMER ===\n");

function createPerformanceTransformer(): ts.TransformerFactory<ts.SourceFile> {
    return context => {
        const visit: ts.Visitor = node => {
            // Add performance measurement to functions
            if (ts.isFunctionDeclaration(node) && node.name) {
                const functionName = node.name.text;
                const startVar = ts.factory.createVariableDeclaration(
                    ts.factory.createIdentifier('_start'),
                    undefined,
                    undefined,
                    ts.factory.createCallExpression(
                        ts.factory.createPropertyAccessExpression(
                            ts.factory.createIdentifier('performance'),
                            ts.factory.createIdentifier('now')
                        ),
                        undefined,
                        []
                    )
                );
                
                const startStatement = ts.factory.createVariableStatement(
                    undefined,
                    ts.factory.createVariableDeclarationList(
                        [startVar],
                        ts.NodeFlags.Let
                    )
                );
                
                const endVar = ts.factory.createVariableDeclaration(
                    ts.factory.createIdentifier('_end'),
                    undefined,
                    undefined,
                    ts.factory.createCallExpression(
                        ts.factory.createPropertyAccessExpression(
                            ts.factory.createIdentifier('performance'),
                            ts.factory.createIdentifier('now')
                        ),
                        undefined,
                        []
                    )
                );
                
                const endStatement = ts.factory.createVariableStatement(
                    undefined,
                    ts.factory.createVariableDeclarationList(
                        [endVar],
                        ts.NodeFlags.Let
                    )
                );
                
                const logStatement = ts.factory.createExpressionStatement(
                    ts.factory.createCallExpression(
                        ts.factory.createPropertyAccessExpression(
                            ts.factory.createIdentifier('console'),
                            ts.factory.createIdentifier('log')
                        ),
                        undefined,
                        [
                            ts.factory.createStringLiteral(`${functionName} took ${'${_end - _start}'}ms`)
                        ]
                    )
                );
                
                const newBody = ts.factory.createBlock([
                    startStatement,
                    ...(node.body?.statements || []),
                    endStatement,
                    logStatement
                ], true);
                
                return ts.factory.updateFunctionDeclaration(
                    node,
                    node.modifiers,
                    node.asteriskToken,
                    node.name,
                    node.typeParameters,
                    node.parameters,
                    node.type,
                    newBody
                );
            }
            
            return ts.visitEachChild(node, visit, context);
        };
        
        return sourceFile => ts.visitNode(sourceFile, visit);
    };
}

console.log("Performance monitor transformer created");
console.log("Adds timing code to each function");

// 5. Usage with ttypescript
console.log("\n=== TTYPESCRIPT CONFIGURATION ===\n");

const ttypescriptConfig = `
// tsconfig.json
{
    "compilerOptions": {
        "target": "ES2020",
        "module": "commonjs",
        "outDir": "./dist",
        "plugins": [
            { "transform": "./transformers/logger.ts", "type": "program" },
            { "transform": "./transformers/debug-remover.ts", "type": "program" },
            { "transform": "./transformers/i18n.ts", "type": "program" },
            { "transform": "./transformers/performance.ts", "type": "program" }
        ]
    }
}

// package.json
{
    "scripts": {
        "build": "ttsc"
    },
    "devDependencies": {
        "ttypescript": "^1.5.13"
    }
}
`;

console.log(ttypescriptConfig);

// 6. Custom transformer with options
console.log("\n=== TRANSFORMER WITH OPTIONS ===\n");

interface TransformerOptions {
    enableLogging: boolean;
    enablePerformance: boolean;
    debugMode: boolean;
}

function createConfigurableTransformer(options: TransformerOptions): ts.TransformerFactory<ts.SourceFile> {
    return context => {
        const visit: ts.Visitor = node => {
            if (options.enableLogging && ts.isFunctionDeclaration(node)) {
                // Add logging if enabled
                console.log(`  [Transformer] Logging enabled for ${node.name?.text}`);
            }
            
            if (options.enablePerformance && ts.isFunctionDeclaration(node)) {
                // Add performance monitoring if enabled
                console.log(`  [Transformer] Performance monitoring enabled for ${node.name?.text}`);
            }
            
            if (options.debugMode) {
                console.log(`  [Transformer] Debug mode - visiting node type: ${ts.SyntaxKind[node.kind]}`);
            }
            
            return ts.visitEachChild(node, visit, context);
        };
        
        return sourceFile => ts.visitNode(sourceFile, visit);
    };
}

const transformerWithOptions = createConfigurableTransformer({
    enableLogging: true,
    enablePerformance: true,
    debugMode: false
});

console.log("Configurable transformer created with options");

// 7. Applying transformers programmatically
console.log("\n=== PROGRAMMATIC USAGE ===\n");

function applyTransformers(sourceCode: string, transformers: ts.TransformerFactory<ts.SourceFile>[]) {
    const sourceFile = ts.createSourceFile(
        'temp.ts',
        sourceCode,
        ts.ScriptTarget.Latest,
        true
    );
    
    const result = ts.transform(sourceFile, transformers);
    const transformedSourceFile = result.transformed[0];
    
    const printer = ts.createPrinter();
    const output = printer.printFile(transformedSourceFile);
    
    result.dispose();
    
    return output;
}

const sampleCode = `
function greet(name: string) {
    return \`Hello, \${name}\`;
}

function add(a: number, b: number) {
    return a + b;
}
`;

console.log("Original code:");
console.log(sampleCode);

console.log("\nApplying transformers...");
const transformed = applyTransformers(sampleCode, [
    createLoggerTransformer(),
    createPerformanceTransformer()
]);

console.log("\nTransformed code:");
console.log(transformed);

```

## Solution 12: Advanced Declaration Merging

```typescript

// 1. Interface merging with class
console.log("=== INTERFACE WITH CLASS MERGING ===\n");

interface EventEmitter {
    on(event: string, listener: Function): void;
    emit(event: string, ...args: any[]): void;
}

interface EventEmitter {
    off(event: string, listener: Function): void;
    once(event: string, listener: Function): void;
}

class EventEmitter {
    private listeners: Map<string, Function[]> = new Map();
    
    on(event: string, listener: Function): void {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event)!.push(listener);
    }
    
    emit(event: string, ...args: any[]): void {
        const listeners = this.listeners.get(event) || [];
        listeners.forEach(listener => listener(...args));
    }
    
    off(event: string, listener: Function): void {
        const listeners = this.listeners.get(event);
        if (listeners) {
            const index = listeners.indexOf(listener);
            if (index > -1) listeners.splice(index, 1);
        }
    }
    
    once(event: string, listener: Function): void {
        const onceWrapper = (...args: any[]) => {
            this.off(event, onceWrapper);
            listener(...args);
        };
        this.on(event, onceWrapper);
    }
}

const emitter = new EventEmitter();
console.log("EventEmitter merged interface and class");

// 2. Plugin system with merging
console.log("\n=== PLUGIN SYSTEM WITH MERGING ===\n");

interface Plugin {
    name: string;
    setup(app: any): void;
}

interface App {
    use(plugin: Plugin): void;
    run(): void;
}

namespace App {
    export interface Plugins {
        [key: string]: Plugin;
    }
    
    export const version = "1.0.0";
}

class App {
    private plugins: App.Plugins = {};
    
    use(plugin: Plugin): void {
        this.plugins[plugin.name] = plugin;
        plugin.setup(this);
        console.log(`  Plugin '${plugin.name}' registered`);
    }
    
    run(): void {
        console.log(`  Running app v${App.version} with ${Object.keys(this.plugins).length} plugins`);
    }
}

// Create plugins
const loggerPlugin: Plugin = {
    name: 'logger',
    setup: (app) => {
        console.log('  Logger plugin initialized');
    }
};

const authPlugin: Plugin = {
    name: 'auth',
    setup: (app) => {
        console.log('  Auth plugin initialized');
    }
};

const app = new App();
app.use(loggerPlugin);
app.use(authPlugin);
app.run();

// 3. Multiple namespace merging
console.log("\n=== MULTIPLE NAMESPACE MERGING ===\n");

namespace Utils {
    export const PI = 3.14159;
}

namespace Utils {
    export function square(x: number): number {
        return x * x;
    }
}

namespace Utils {
    export class Calculator {
        add(a: number, b: number): number {
            return a + b;
        }
    }
}

namespace Utils {
    export namespace Math {
        export const E = 2.71828;
        export function cube(x: number): number {
            return x * x * x;
        }
    }
}

console.log(`Utils.PI: ${Utils.PI}`);
console.log(`Utils.square(5): ${Utils.square(5)}`);
console.log(`Utils.Math.E: ${Utils.Math.E}`);
console.log(`Utils.Math.cube(3): ${Utils.Math.cube(3)}`);

// 4. Augment external library types
console.log("\n=== EXTERNAL LIBRARY AUGMENTATION ===\n");

// Simulate Express types
declare module 'express' {
    export interface Request {
        user?: {
            id: number;
            name: string;
            role: 'admin' | 'user';
        };
    }
    
    export interface Response {
        sendSuccess(data: any): void;
        sendError(message: string, code?: number): void;
    }
}

// Simulate usage
console.log("Express types augmented with:");
console.log("  - Request.user property");
console.log("  - Response.sendSuccess method");
console.log("  - Response.sendError method");

// 5. Mixins with declaration merging
console.log("\n=== MIXINS WITH DECLARATION MERGING ===\n");

// Base classes
class CanWalk {
    walk() {
        return 'walking';
    }
}

class CanSwim {
    swim() {
        return 'swimming';
    }
}

class CanFly {
    fly() {
        return 'flying';
    }
}

// Mixin function
function applyMixins(derivedCtor: any, baseCtors: any[]) {
    baseCtors.forEach(baseCtor => {
        Object.getOwnPropertyNames(baseCtor.prototype).forEach(name => {
            if (name !== 'constructor') {
                derivedCtor.prototype[name] = baseCtor.prototype[name];
            }
        });
    });
}

// Duck class with multiple behaviors
class Duck implements CanWalk, CanSwim, CanFly {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    // These will be provided by mixins
    walk!: () => string;
    swim!: () => string;
    fly!: () => string;
    
    quack() {
        return `${this.name} says quack!`;
    }
}

applyMixins(Duck, [CanWalk, CanSwim, CanFly]);

const donald = new Duck('Donald');
console.log(`Donald can: ${donald.walk()}, ${donald.swim()}, ${donald.fly()}`);
console.log(donald.quack());

// 6. Augment Array prototype
console.log("\n=== ARRAY PROTOTYPE AUGMENTATION ===\n");

interface Array<T> {
    first(): T | undefined;
    last(): T | undefined;
    isEmpty(): boolean;
    sum(): number;
    average(): number;
}

Array.prototype.first = function<T>(): T | undefined {
    return this[0];
};

Array.prototype.last = function<T>(): T | undefined {
    return this[this.length - 1];
};

Array.prototype.isEmpty = function(): boolean {
    return this.length === 0;
};

Array.prototype.sum = function(): number {
    return this.reduce((a, b) => a + b, 0);
};

Array.prototype.average = function(): number {
    return this.isEmpty() ? 0 : this.sum() / this.length;
};

const numbers = [1, 2, 3, 4, 5];
console.log(`numbers.first(): ${numbers.first()}`);
console.log(`numbers.last(): ${numbers.last()}`);
console.log(`numbers.isEmpty(): ${numbers.isEmpty()}`);
console.log(`numbers.sum(): ${numbers.sum()}`);
console.log(`numbers.average(): ${numbers.average()}`);

// 7. Augment String prototype
console.log("\n=== STRING PROTOTYPE AUGMENTATION ===\n");

interface String {
    capitalize(): string;
    reverse(): string;
    countWords(): number;
    isPalindrome(): boolean;
}

String.prototype.capitalize = function(): string {
    return this.charAt(0).toUpperCase() + this.slice(1).toLowerCase();
};

String.prototype.reverse = function(): string {
    return this.split('').reverse().join('');
};

String.prototype.countWords = function(): number {
    return this.trim().split(/\s+/).length;
};

String.prototype.isPalindrome = function(): boolean {
    const cleaned = this.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
};

const text = "hello world";
console.log(`'${text}'.capitalize(): ${text.capitalize()}`);
console.log(`'${text}'.reverse(): ${text.reverse()}`);
console.log(`'${text}'.countWords(): ${text.countWords()}`);
console.log(`'racecar'.isPalindrome(): ${'racecar'.isPalindrome()}`);

// 8. Augment Number prototype
console.log("\n=== NUMBER PROTOTYPE AUGMENTATION ===\n");

interface Number {
    isEven(): boolean;
    isOdd(): boolean;
    isPrime(): boolean;
    factorial(): number;
}

Number.prototype.isEven = function(): boolean {
    return this.valueOf() % 2 === 0;
};

Number.prototype.isOdd = function(): boolean {
    return this.valueOf() % 2 !== 0;
};

Number.prototype.isPrime = function(): boolean {
    const n = this.valueOf();
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
};

Number.prototype.factorial = function(): number {
    const n = this.valueOf();
    if (n < 0) return 0;
    if (n <= 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
};

console.log(`5.isEven(): ${(5).isEven()}`);
console.log(`5.isOdd(): ${(5).isOdd()}`);
console.log(`7.isPrime(): ${(7).isPrime()}`);
console.log(`5.factorial(): ${(5).factorial()}`);

```

## Solution 13: Type Guard Functions with Assertions

```typescript

// 1. Assertion function basics
console.log("=== ASSERTION FUNCTIONS ===\n");

function assertIsString(value: any): asserts value is string {
    if (typeof value !== 'string') {
        throw new Error('Value must be a string');
    }
}

function assertIsNumber(value: any): asserts value is number {
    if (typeof value !== 'number' || isNaN(value)) {
        throw new Error('Value must be a number');
    }
}

function assertIsArray(value: any): asserts value is any[] {
    if (!Array.isArray(value)) {
        throw new Error('Value must be an array');
    }
}

// Test assertion functions
function processValue(value: any) {
    try {
        assertIsString(value);
        console.log(`  String value: ${value.toUpperCase()}`);
    } catch (error) {
        console.log(`  Error: ${(error as Error).message}`);
    }
}

processValue("hello");
processValue(42);

// 2. Custom type guards with 'is'
console.log("\n=== CUSTOM TYPE GUARDS ===\n");

interface User {
    id: number;
    name: string;
    email: string;
    age?: number;
}

interface Admin extends User {
    role: 'admin';
    permissions: string[];
}

interface RegularUser extends User {
    role: 'user';
    department: string;
}

function isAdmin(user: User): user is Admin {
    return (user as Admin).role === 'admin';
}

function isRegularUser(user: User): user is RegularUser {
    return (user as RegularUser).role === 'user';
}

function processUser(user: User) {
    if (isAdmin(user)) {
        console.log(`  Admin ${user.name} has permissions: ${user.permissions.join(', ')}`);
    } else if (isRegularUser(user)) {
        console.log(`  User ${user.name} works in ${(user as RegularUser).department}`);
    } else {
        console.log(`  Guest: ${user.name}`);
    }
}

const admin: Admin = {
    id: 1,
    name: 'Alice',
    email: 'alice@admin.com',
    role: 'admin',
    permissions: ['read', 'write', 'delete']
};

const user: RegularUser = {
    id: 2,
    name: 'Bob',
    email: 'bob@user.com',
    role: 'user',
    department: 'Engineering'
};

processUser(admin);
processUser(user);

// 3. Complex assertion functions
console.log("\n=== COMPLEX ASSERTION FUNCTIONS ===\n");

interface Address {
    street: string;
    city: string;
    zipCode: string;
    country?: string;
}

interface UserWithAddress extends User {
    address: Address;
}

function assertHasAddress(obj: any): asserts obj is UserWithAddress {
    if (!obj || typeof obj !== 'object') {
        throw new Error('Object is required');
    }
    if (!('address' in obj)) {
        throw new Error('Object must have address property');
    }
    const address = obj.address;
    if (!address.street || !address.city || !address.zipCode) {
        throw new Error('Address must have street, city, and zipCode');
    }
}

function processUserWithAddress(obj: any) {
    try {
        assertHasAddress(obj);
        console.log(`  User ${obj.name} lives at ${obj.address.street}, ${obj.address.city}`);
    } catch (error) {
        console.log(`  Error: ${(error as Error).message}`);
    }
}

const validUser = {
    id: 3,
    name: 'Charlie',
    email: 'charlie@email.com',
    address: {
        street: '123 Main St',
        city: 'New York',
        zipCode: '10001'
    }
};

const invalidUser = {
    id: 4,
    name: 'David',
    email: 'david@email.com'
};

processUserWithAddress(validUser);
processUserWithAddress(invalidUser);

// 4. Combined type guards
console.log("\n=== COMBINED TYPE GUARDS ===\n");

function and<T>(...guards: Array<(value: any) => value is T>): (value: any) => value is T {
    return (value: any): value is T => {
        return guards.every(guard => guard(value));
    };
}

function or<T>(...guards: Array<(value: any) => value is T>): (value: any) => value is T {
    return (value: any): value is T => {
        return guards.some(guard => guard(value));
    };
}

const isString = (value: any): value is string => typeof value === 'string';
const isNumber = (value: any): value is number => typeof value === 'number' && !isNaN(value);
const isArray = (value: any): value is any[] => Array.isArray(value);

const isStringOrNumber = or(isString, isNumber);
const isStringArray = and(isArray, (value): value is string[] => 
    Array.isArray(value) && value.every(item => typeof item === 'string')
);

console.log(`isStringOrNumber('hello'): ${isStringOrNumber('hello')}`);
console.log(`isStringOrNumber(42): ${isStringOrNumber(42)}`);
console.log(`isStringOrNumber(true): ${isStringOrNumber(true)}`);

const strArray = ['a', 'b', 'c'];
const numArray = [1, 2, 3];

console.log(`isStringArray(strArray): ${isStringArray(strArray)}`);
console.log(`isStringArray(numArray): ${isStringArray(numArray)}`);

// 5. Async type guard
console.log("\n=== ASYNC TYPE GUARD ===\n");

interface LoadedData {
    status: 'loaded';
    data: any;
    timestamp: Date;
}

interface LoadingData {
    status: 'loading';
}

interface ErrorData {
    status: 'error';
    error: string;
}

type AsyncData = LoadedData | LoadingData | ErrorData;

async function isLoaded(data: AsyncData): Promise<data is LoadedData> {
    // Simulate async check
    await new Promise(resolve => setTimeout(resolve, 100));
    return data.status === 'loaded';
}

async function processAsyncData(data: AsyncData) {
    if (await isLoaded(data)) {
        console.log(`  Data loaded:`, data.data);
        console.log(`  Timestamp: ${data.timestamp}`);
    } else {
        console.log(`  Data not loaded yet`);
    }
}

const loadedData: LoadedData = {
    status: 'loaded',
    data: { users: ['Alice', 'Bob'] },
    timestamp: new Date()
};

const loadingData: LoadingData = {
    status: 'loading'
};

processAsyncData(loadedData);
processAsyncData(loadingData);

// 6. Type guard factory
console.log("\n=== TYPE GUARD FACTORY ===\n");

function createTypeGuard<T>(property: keyof T, expectedValue: any): (obj: any) => obj is T {
    return (obj: any): obj is T => {
        return obj && obj[property] === expectedValue;
    };
}

type Circle = { kind: 'circle'; radius: number };
type Rectangle = { kind: 'rectangle'; width: number; height: number };
type Triangle = { kind: 'triangle'; base: number; height: number };

const isCircle = createTypeGuard<Circle>('kind', 'circle');
const isRectangle = createTypeGuard<Rectangle>('kind', 'rectangle');
const isTriangle = createTypeGuard<Triangle>('kind', 'triangle');

const shapes = [
    { kind: 'circle', radius: 5 },
    { kind: 'rectangle', width: 4, height: 6 },
    { kind: 'triangle', base: 3, height: 4 }
];

shapes.forEach(shape => {
    if (isCircle(shape)) {
        console.log(`  Circle area: ${Math.PI * shape.radius ** 2}`);
    } else if (isRectangle(shape)) {
        console.log(`  Rectangle area: ${shape.width * shape.height}`);
    } else if (isTriangle(shape)) {
        console.log(`  Triangle area: ${0.5 * shape.base * shape.height}`);
    }
});

```

## Solution 14: Module Augmentation

```typescript

// 1. Augment built-in Array
console.log("=== ARRAY MODULE AUGMENTATION ===\n");

declare global {
    interface Array<T> {
        chunk(size: number): T[][];
        unique(): T[];
        shuffle(): T[];
        groupBy<K extends keyof T>(key: K): Map<T[K], T[]>;
    }
}

Array.prototype.chunk = function<T>(this: T[], size: number): T[][] {
    const result: T[][] = [];
    for (let i = 0; i < this.length; i += size) {
        result.push(this.slice(i, i + size));
    }
    return result;
};

Array.prototype.unique = function<T>(this: T[]): T[] {
    return [...new Set(this)];
};

Array.prototype.shuffle = function<T>(this: T[]): T[] {
    const result = [...this];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
};

Array.prototype.groupBy = function<T, K extends keyof T>(this: T[], key: K): Map<T[K], T[]> {
    return this.reduce((map, item) => {
        const value = item[key];
        if (!map.has(value)) {
            map.set(value, []);
        }
        map.get(value)!.push(item);
        return map;
    }, new Map<T[K], T[]>());
};

const numbers = [1, 2, 2, 3, 3, 3, 4, 5];
console.log(`Original: [${numbers}]`);
console.log(`Unique: [${numbers.unique()}]`);
console.log(`Chunk(3):`, numbers.chunk(3));
console.log(`Shuffled: [${numbers.shuffle()}]`);

const users = [
    { id: 1, name: 'Alice', role: 'admin' },
    { id: 2, name: 'Bob', role: 'user' },
    { id: 3, name: 'Charlie', role: 'user' },
    { id: 4, name: 'Diana', role: 'admin' }
];

const groupedByRole = users.groupBy('role');
console.log('\nGrouped by role:');
groupedByRole.forEach((users, role) => {
    console.log(`  ${role}: ${users.map(u => u.name).join(', ')}`);
});

// 2. Augment Express module
console.log("\n=== EXPRESS MODULE AUGMENTATION ===\n");

declare module 'express' {
    interface Request {
        user?: {
            id: number;
            name: string;
            role: 'admin' | 'user';
        };
        startTime: number;
    }
    
    interface Response {
        sendJson(data: any, status?: number): void;
        sendError(message: string, status?: number): void;
    }
    
    interface Application {
        authenticate(): void;
        authorize(role: string): void;
    }
}

console.log("Express module augmented with:");
console.log("  - Request.user property");
console.log("  - Request.startTime property");
console.log("  - Response.sendJson method");
console.log("  - Response.sendError method");
console.log("  - Application.authenticate method");
console.log("  - Application.authorize method");

// Simulated usage
const express = {
    Request: {},
    Response: {},
    Application: {}
};

console.log("\nUsage example:");
console.log(`
app.use((req, res, next) => {
    req.startTime = Date.now();
    next();
});

app.get('/users', (req, res) => {
    if (req.user?.role === 'admin') {
        res.sendJson({ users: ['Alice', 'Bob'] });
    } else {
        res.sendError('Unauthorized', 401);
    }
});
`);

// 3. Augment third-party library
console.log("\n=== THIRD-PARTY LIBRARY AUGMENTATION ===\n");

declare module 'lodash' {
    interface LoDashStatic {
        deepClone<T>(obj: T): T;
        isNullOrUndefined(value: any): boolean;
        pipe<T>(...fns: Array<(arg: T) => T>): (arg: T) => T;
    }
}

console.log("Lodash augmented with custom methods:");
console.log("  - _.deepClone(obj)");
console.log("  - _.isNullOrUndefined(value)");
console.log("  - _.pipe(...functions)");

// 4. Augment global namespace
console.log("\n=== GLOBAL NAMESPACE AUGMENTATION ===\n");

declare global {
    interface Window {
        __APP_VERSION__: string;
        __DEV_MODE__: boolean;
        analytics: {
            track(event: string, data?: any): void;
            identify(userId: string, traits?: any): void;
        };
    }
    
    namespace NodeJS {
        interface Global {
            __rootDir: string;
            __config: any;
        }
    }
}

console.log("Global namespace augmented with:");
console.log("  - window.__APP_VERSION__");
console.log("  - window.__DEV_MODE__");
console.log("  - window.analytics object");
console.log("  - global.__rootDir");
console.log("  - global.__config");

// 5. Augment module with namespace
console.log("\n=== MODULE WITH NAMESPACE AUGMENTATION ===\n");

declare module './math' {
    export namespace Advanced {
        function factorial(n: number): number;
        function fibonacci(n: number): number;
    }
}

console.log("./math module augmented with Advanced namespace:");
console.log("  - Advanced.factorial(n)");
console.log("  - Advanced.fibonacci(n)");

// 6. Conditional augmentation
console.log("\n=== CONDITIONAL AUGMENTATION ===\n");

type Feature = 'analytics' | 'logging' | 'caching';

interface BaseConfig {
    apiUrl: string;
    timeout: number;
}

type FeatureConfig<T extends Feature> = T extends 'analytics'
    ? { analyticsKey: string; trackingId: string }
    : T extends 'logging'
    ? { logLevel: 'debug' | 'info' | 'error'; logFile?: string }
    : T extends 'caching'
    ? { cacheTTL: number; cacheSize: number }
    : {};

type AppConfig<T extends Feature = never> = BaseConfig & (T extends never ? {} : FeatureConfig<T>);

const configWithAnalytics: AppConfig<'analytics'> = {
    apiUrl: 'https://api.example.com',
    timeout: 5000,
    analyticsKey: 'abc123',
    trackingId: 'UA-12345'
};

const configWithLogging: AppConfig<'logging'> = {
    apiUrl: 'https://api.example.com',
    timeout: 5000,
    logLevel: 'debug',
    logFile: './app.log'
};

console.log("Conditional augmentation based on features");

```

## Solution 15: Complete Build System

```typescript

// 1. Project structure
console.log("=== PROJECT STRUCTURE ===\n");

const projectStructure = `
my-monorepo/
├── packages/
│   ├── shared/
│   │   ├── src/
│   │   ├── tsconfig.json
│   │   └── package.json
│   ├── server/
│   │   ├── src/
│   │   ├── tsconfig.json
│   │   └── package.json
│   └── client/
│       ├── src/
│       ├── tsconfig.json
│       └── package.json
├── tsconfig.base.json
├── tsconfig.build.json
├── package.json
├── .eslintrc.js
├── .prettierrc
└── README.md
`;

console.log(projectStructure);

// 2. Base tsconfig
console.log("\n=== BASE TSCONFIG ===\n");

const baseTsConfig = {
    "compilerOptions": {
        "target": "ES2020",
        "module": "commonjs",
        "lib": ["ES2020"],
        "declaration": true,
        "declarationMap": true,
        "sourceMap": true,
        "composite": true,
        "incremental": true,
        "strict": true,
        "esModuleInterop": true,
        "skipLibCheck": true,
        "forceConsistentCasingInFileNames": true
    }
};

console.log(JSON.stringify(baseTsConfig, null, 2));

// 3. Build tsconfig
console.log("\n=== BUILD TSCONFIG ===\n");

const buildTsConfig = {
    "files": [],
    "references": [
        { "path": "./packages/shared" },
        { "path": "./packages/server" },
        { "path": "./packages/client" }
    ]
};

console.log(JSON.stringify(buildTsConfig, null, 2));

// 4. Package.json scripts
console.log("\n=== PACKAGE.JSON SCRIPTS ===\n");

const packageScripts = {
    "scripts": {
        "clean": "rimraf dist *.tsbuildinfo",
        "build": "npm run clean && tsc --build tsconfig.build.json",
        "build:watch": "tsc --build tsconfig.build.json --watch",
        "build:shared": "npm run clean --workspace=shared && tsc --build packages/shared",
        "build:server": "npm run build:shared && tsc --build packages/server",
        "build:client": "npm run build:shared && tsc --build packages/client",
        "type-check": "tsc --noEmit",
        "lint": "eslint 'packages/**/*.{ts,tsx}'",
        "lint:fix": "eslint 'packages/**/*.{ts,tsx}' --fix",
        "format": "prettier --write 'packages/**/*.{ts,tsx,json}'",
        "format:check": "prettier --check 'packages/**/*.{ts,tsx,json}'",
        "test": "jest",
        "test:watch": "jest --watch",
        "test:coverage": "jest --coverage",
        "serve": "node packages/server/dist/index.js",
        "dev": "concurrently \"npm run build:watch\" \"npm run serve -- --watch\"",
        "prepare": "husky install",
        "version": "npm run build && git add -A",
        "postversion": "git push && git push --tags"
    }
};

console.log(JSON.stringify(packageScripts, null, 2));

// 5. ESLint config
console.log("\n=== ESLINT CONFIG ===\n");

const eslintConfig = `
// .eslintrc.js
module.exports = {
    root: true,
    parser: '@typescript-eslint/parser',
    plugins: ['@typescript-eslint', 'import'],
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:import/errors',
        'plugin:import/warnings',
        'plugin:import/typescript',
        'prettier'
    ],
    rules: {
        '@typescript-eslint/explicit-function-return-type': 'error',
        '@typescript-eslint/no-explicit-any': 'warn',
        '@typescript-eslint/no-unused-vars': ['error', { 'argsIgnorePattern': '^_' }],
        'import/order': ['error', {
            'groups': ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
            'newlines-between': 'always'
        }]
    },
    settings: {
        'import/resolver': {
            typescript: {
                alwaysTryTypes: true
            }
        }
    }
};
`;

console.log(eslintConfig);

// 6. Prettier config
console.log("\n=== PRETTIER CONFIG ===\n");

const prettierConfig = {
    "semi": true,
    "trailingComma": "es5",
    "singleQuote": true,
    "printWidth": 100,
    "tabWidth": 2,
    "useTabs": false,
    "bracketSpacing": true,
    "arrowParens": "always"
};

console.log(JSON.stringify(prettierConfig, null, 2));

// 7. Jest config
console.log("\n=== JEST CONFIG ===\n");

const jestConfig = `
// jest.config.js
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    roots: ['<rootDir>/packages'],
    testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
    collectCoverageFrom: [
        'packages/**/src/**/*.ts',
        '!packages/**/src/**/*.d.ts'
    ],
    coverageThreshold: {
        global: {
            branches: 80,
            functions: 80,
            lines: 80,
            statements: 80
        }
    },
    projects: [
        '<rootDir>/packages/shared',
        '<rootDir>/packages/server',
        '<rootDir>/packages/client'
    ],
    moduleNameMapper: {
        '^@shared/(.*)$': '<rootDir>/packages/shared/src/$1'
    }
};
`;

console.log(jestConfig);

// 8. GitHub Actions workflow
console.log("\n=== GITHUB ACTIONS WORKFLOW ===\n");

const githubWorkflow = `
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [16.x, 18.x]

    steps:
    - uses: actions/checkout@v3
    
    - name: Use Node.js \${{ matrix.node-version }}
      uses: actions/setup-node@v3
      with:
        node-version: \${{ matrix.node-version }}
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Type check
      run: npm run type-check
    
    - name: Lint
      run: npm run lint
    
    - name: Format check
      run: npm run format:check
    
    - name: Test
      run: npm run test:coverage
    
    - name: Build
      run: npm run build
    
    - name: Upload coverage
      uses: codecov/codecov-action@v3
`;

console.log(githubWorkflow);

// 9. Husky pre-commit hook
console.log("\n=== HUSKY PRE-COMMIT HOOK ===\n");

const huskyConfig = `
// .husky/pre-commit
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

npx lint-staged
`;

const lintStagedConfig = {
    "*.{ts,tsx}": [
        "eslint --fix",
        "prettier --write"
    ],
    "*.{json,md}": [
        "prettier --write"
    ]
};

console.log("Husky pre-commit hook:");
console.log(huskyConfig);
console.log("\nLint-staged config:");
console.log(JSON.stringify(lintStagedConfig, null, 2));

// 10. Dockerfile
console.log("\n=== DOCKERFILE ===\n");

const dockerfile = `
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY tsconfig*.json ./
COPY packages ./packages

RUN npm ci
RUN npm run build

FROM node:18-alpine AS runner

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages/server/dist ./dist
COPY --from=builder /app/packages/server/package.json ./package.json

EXPOSE 3000

CMD ["node", "dist/index.js"]
`;

console.log(dockerfile);

// 11. Build process simulation
console.log("\n=== BUILD PROCESS SIMULATION ===\n");

async function simulateBuild() {
    console.log("Starting build process...");
    
    const steps = [
        { name: "Clean", duration: 100 },
        { name: "Lint", duration: 200 },
        { name: "Type check", duration: 300 },
        { name: "Test", duration: 400 },
        { name: "Build shared", duration: 500 },
        { name: "Build server", duration: 300 },
        { name: "Build client", duration: 300 },
        { name: "Generate docs", duration: 200 },
        { name: "Package", duration: 100 }
    ];
    
    for (const step of steps) {
        console.log(`  ⏳ ${step.name}...`);
        await new Promise(resolve => setTimeout(resolve, step.duration / 10)); // Simulate faster
        console.log(`  ✅ ${step.name} completed (${step.duration}ms)`);
    }
    
    console.log("\n✅ Build completed successfully!");
    console.log(`Total time: ${steps.reduce((sum, s) => sum + s.duration, 0)}ms`);
}

simulateBuild().catch(console.error);

// 12. Build output
console.log("\n=== BUILD OUTPUT ===\n");

const buildOutput = `
dist/
├── packages/
│   ├── shared/
│   │   ├── index.js
│   │   ├── index.d.ts
│   │   └── index.js.map
│   ├── server/
│   │   ├── index.js
│   │   ├── index.d.ts
│   │   └── index.js.map
│   └── client/
│       ├── index.js
│       ├── index.d.ts
│       └── index.js.map
├── tsconfig.build.tsbuildinfo
└── coverage/
    ├── lcov-report/
    └── lcov.info
`;

console.log(buildOutput);

```
