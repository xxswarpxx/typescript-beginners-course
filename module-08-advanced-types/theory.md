# Module 08: Advanced Topics - Theory

## 1. Introduction to Advanced Topics 🚀

This module covers advanced TypeScript features that enable sophisticated patterns, better type safety, and more expressive code. These features are essential for building large-scale applications and libraries.

### Topics Covered
- ✅ Type Assertions and Casting
- ✅ Declaration Merging
- ✅ Ambient Declarations
- ✅ Triple-Slash Directives
- ✅ JSX/TSX Support
- ✅ Module Resolution Strategies
- ✅ Compiler API
- ✅ Performance Optimization
- ✅ Migration from JavaScript
- ✅ TypeScript with Babel

## 2. Type Assertions and Casting 🔄

Type assertions tell the compiler "trust me, I know what I'm doing."

### Angle Bracket Syntax
```typescript
let someValue: any = "this is a string";
let strLength: number = (<string>someValue).length;
```

### `as` Syntax (preferred for JSX)
```typescript
let someValue: any = "this is a string";
let strLength: number = (someValue as string).length;
```

### Const Assertions
```typescript
let x = "hello" as const;  // type: "hello" (not string)
let y = [10, 20] as const; // type: readonly [10, 20] (not number[])

let colors = {
  red: "#FF0000",
  green: "#00FF00",
  blue: "#0000FF"
} as const;  // all properties become readonly
```

### Non-null Assertion Operator
```typescript
function processEntity(entity?: Entity) {
  // Assert that entity is not null/undefined
  validateEntity(entity!);
}
```

### Definite Assignment Assertion
```typescript
class Person {
  name!: string;  // Assert that name will be initialized
  
  constructor() {
    // No initialization here, but we promise it will be set
  }
  
  initialize() {
    this.name = "Alice";
  }
}
```

## 3. Declaration Merging 🔗

Declaration merging allows multiple declarations of the same identifier to be combined.

### Interface Merging
```typescript
interface User {
  name: string;
}

interface User {
  age: number;
}

// Result: User has both name and age
const user: User = {
  name: "Alice",
  age: 25
};
```

### Namespace Merging
```typescript
namespace MyNamespace {
  export const value = 42;
}

namespace MyNamespace {
  export function fn() {
    return value;
  }
}

// MyNamespace has both value and fn
console.log(MyNamespace.fn()); // 42
```

### Class and Namespace Merging
```typescript
class Album {
  label: Album.AlbumLabel = new Album.AlbumLabel();
}

namespace Album {
  export class AlbumLabel {
    name = "Default";
  }
}

const album = new Album();
console.log(album.label.name); // "Default"
```

### Function and Namespace Merging
```typescript
function buildUser(name: string, age: number): User {
  return { name, age };
}

namespace buildUser {
  export const defaultName = "Anonymous";
  export const defaultAge = 0;
  
  export function createDefault(): User {
    return { name: defaultName, age: defaultAge };
  }
}

const user1 = buildUser("Alice", 25);
const defaultUser = buildUser.createDefault();
```

## 4. Ambient Declarations 📄

Ambient declarations tell TypeScript about existing JavaScript code.

### Ambient Modules
```typescript
// my-library.d.ts
declare module "my-library" {
  export function doSomething(): void;
  export const version: string;
}

// usage.ts
import { doSomething } from "my-library";
doSomething();
```

### Ambient Variables
```typescript
declare const process: {
  env: {
    NODE_ENV: string;
  };
};

console.log(process.env.NODE_ENV);
```

### Ambient Namespaces
```typescript
declare namespace MyLibrary {
  function init(config: Config): void;
  const version: string;
  
  interface Config {
    debug: boolean;
    timeout: number;
  }
}

MyLibrary.init({ debug: true, timeout: 5000 });
```

### Ambient Classes
```typescript
declare class ExternalClass {
  constructor(name: string);
  getName(): string;
  setName(name: string): void;
}
```

## 5. Triple-Slash Directives 📌

Triple-slash directives are single-line comments containing XML tags that serve as compiler directives.

### Reference Path
```typescript
/// <reference path="validation.ts" />

// Use code from validation.ts
const validator = new Validation.EmailValidator();
```

### Reference Types
```typescript
/// <reference types="node" />

// Now Node.js types are available
import * as fs from 'fs';
```

### Reference Lib
```typescript
/// <reference lib="es2015" />
/// <reference lib="dom" />

// Use ES2015 features and DOM APIs
const promise = Promise.resolve();
document.getElementById('app');
```

### Reference No Default Lib
```typescript
/// <reference no-default-lib="true"/>

// Exclude default library
```

### AMD Module
```typescript
/// <amd-module name="MyModule"/>
/// <amd-dependency path="legacy.js" name="legacy"/>

// AMD-specific directives
```

## 6. JSX/TSX Support ⚛️

TypeScript supports JSX syntax for React and other libraries.

### Configuration
```json
{
  "compilerOptions": {
    "jsx": "react",           // Preserve, react, react-native
    "jsxFactory": "h",        // Custom factory for Preact
    "jsxFragmentFactory": "Fragment",
    "jsxImportSource": "react"
  }
}
```

### Basic JSX
```tsx
// Component.tsx
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const Greeting: React.FC<Props> = ({ name, age }) => (
  <div>
    <h1>Hello, {name}!</h1>
    {age && <p>You are {age} years old</p>}
  </div>
);
```

### Typing JSX
```tsx
declare namespace JSX {
  interface IntrinsicElements {
    div: React.HTMLAttributes<HTMLDivElement>;
    span: React.HTMLAttributes<HTMLSpanElement>;
    // Custom elements
    "my-button": {
      onClick?: () => void;
      label?: string;
    };
  }
}
```

## 7. Module Resolution Strategies 📦

### Classic Resolution
```typescript
// Relative import
import { foo } from "./bar";

// Non-relative import
import { foo } from "module-name";
```

### Node Resolution
```typescript
// Looks for:
// 1. file.ts
// 2. file.tsx
// 3. file.d.ts
// 4. package.json with "types" field
// 5. index.ts, index.tsx, index.d.ts
```

### Path Mapping
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@components/*": ["src/components/*"],
      "@utils/*": ["src/utils/*"],
      "@models": ["src/models/index.ts"]
    }
  }
}
```

### Root Directories
```json
{
  "compilerOptions": {
    "rootDirs": ["src", "generated"]
  }
}
```

### Type Roots
```json
{
  "compilerOptions": {
    "typeRoots": ["./typings", "./node_modules/@types"]
  }
}
```

## 8. Compiler API 🔧

TypeScript provides a compiler API for programmatic usage.

### Basic Compiler Usage
```typescript
import * as ts from 'typescript';

// Create program
const program = ts.createProgram(['file.ts'], {
  target: ts.ScriptTarget.ES2020,
  module: ts.ModuleKind.CommonJS
});

// Get diagnostics
const diagnostics = ts.getPreEmitDiagnostics(program);
diagnostics.forEach(diagnostic => {
  const message = ts.flattenDiagnosticMessageText(
    diagnostic.messageText, '\n'
  );
  console.log(message);
});

// Emit files
const emitResult = program.emit();
```

### Custom Transformers
```typescript
function transformer(program: ts.Program): ts.TransformerFactory<ts.SourceFile> {
  return context => sourceFile => {
    const visitor = (node: ts.Node): ts.Node => {
      // Transform AST
      return ts.visitEachChild(node, visitor, context);
    };
    return ts.visitNode(sourceFile, visitor);
  };
}

const result = ts.transpileModule(sourceCode, {
  compilerOptions: { target: ts.ScriptTarget.ES2020 },
  transformers: { before: [transformer] }
});
```

### Creating Compiler Host
```typescript
const host = ts.createCompilerHost(compilerOptions);

// Custom file resolution
host.resolveModuleNames = (moduleNames, containingFile) => {
  // Custom resolution logic
  return moduleNames.map(name => ({
    resolvedFileName: `/custom/path/${name}.ts`
  }));
};
```

## 9. Performance Optimization ⚡

### Project References
```json
// tsconfig.json
{
  "compilerOptions": {
    "composite": true,
    "declaration": true,
    "declarationMap": true
  },
  "references": [
    { "path": "./shared" },
    { "path": "./server" },
    { "path": "./client" }
  ]
}
```

### Incremental Compilation
```json
{
  "compilerOptions": {
    "incremental": true,
    "tsBuildInfoFile": ".tsbuildinfo"
  }
}
```

### Skip Lib Check
```json
{
  "compilerOptions": {
    "skipLibCheck": true,
    "skipDefaultLibCheck": true
  }
}
```

### Isolated Modules
```json
{
  "compilerOptions": {
    "isolatedModules": true
  }
}
```

### Performance Tips
```typescript
// 1. Use interface over type for object shapes
interface User { name: string; age: number; }

// 2. Avoid large unions
type Bad = 'a' | 'b' | ... | 'z'; // 26 items - okay
type VeryBad = string; // Better

// 3. Use const assertions for literals
const routes = {
  HOME: '/',
  ABOUT: '/about'
} as const;

// 4. Extract complex types
type ComplexType = DeepNested<Generics<Here>>;
type SimpleAlias = ComplexType; // Reuse alias
```

## 10. Migration from JavaScript 🔄

### Adding Type Checking Incrementally
```json
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": false,
    "noEmit": true
  }
}
```

### JSDoc Annotations
```typescript
/**
 * @param {string} name
 * @param {number} age
 * @returns {Object}
 */
function createUser(name, age) {
  return { name, age };
}

/**
 * @typedef {Object} User
 * @property {string} name
 * @property {number} age
 */

/** @type {User} */
const user = { name: "Alice", age: 25 };
```

### Gradually Adding Types
```typescript
// Step 1: Allow JS and JSDoc
// Step 2: Rename .js to .ts
// Step 3: Add strict type checking
// Step 4: Refactor with proper types
```

### Declaration Files for JS Libraries
```typescript
// my-lib.d.ts
declare module 'my-lib' {
  export function doStuff(): void;
  export const version: string;
  
  export interface Options {
    debug: boolean;
    timeout: number;
  }
}
```

## 11. TypeScript with Babel 🔄

### Babel Preset
```json
{
  "presets": [
    "@babel/preset-env",
    "@babel/preset-typescript"
  ]
}
```

### Babel Configuration
```javascript
// babel.config.js
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: '> 0.25%' }],
    '@babel/preset-typescript'
  ],
  plugins: [
    '@babel/plugin-proposal-class-properties',
    '@babel/plugin-proposal-object-rest-spread'
  ]
};
```

### Differences from TSC
```typescript
// Babel doesn't type-check - just transpiles
// Use `tsc --noEmit` for type checking

// Babel doesn't support const enums
const enum Colors { Red, Green } // ❌ Not supported

// Babel supports namespace exports
export * as ns from './module'; // ✅ Supported
```

## 12. Best Practices 🌟

### 1. Use Strict Mode
```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

### 2. Leverage Declaration Merging
```typescript
// Extend existing types
interface Window {
  myCustomProperty: string;
}

// Augment modules
declare module 'express' {
  interface Request {
    user?: User;
  }
}
```

### 3. Use Const Assertions for Enums
```typescript
const Colors = {
  Red: 'RED',
  Green: 'GREEN',
  Blue: 'BLUE'
} as const;

type Color = typeof Colors[keyof typeof Colors];
// Color = "RED" | "GREEN" | "BLUE"
```

### 4. Optimize Build Times
```typescript
// Use project references for large codebases
// Enable incremental compilation
// Use skipLibCheck for dependencies
```

## Key Takeaways 🎯

After this module, you should understand:
- ✅ Type assertions and casting
- ✅ Declaration merging patterns
- ✅ Ambient declarations for JS interop
- ✅ Triple-slash directives
- ✅ JSX/TSX configuration
- ✅ Module resolution strategies
- ✅ Compiler API usage
- ✅ Performance optimization
- ✅ Migration strategies
- ✅ Babel integration

## Practice Questions 🤔

1. When would you use type assertions vs type declarations?
2. How does declaration merging help with extending existing code?
3. What's the difference between ambient modules and regular modules?
4. When are triple-slash directives necessary vs import statements?
5. How do you configure TypeScript for React projects?
6. What are the performance benefits of project references?
7. How do you gradually migrate a JavaScript project to TypeScript?