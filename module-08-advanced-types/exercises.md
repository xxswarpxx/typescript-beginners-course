# Module 08: Advanced Topics - Exercises

## Exercise 1: Type Assertions and Casting 🔄
**Difficulty:** ⭐☆☆☆☆

Practice different types of assertions and casting.

**Requirements:**
1. Convert `any` to string using angle bracket syntax
2. Convert `unknown` to number using `as` syntax
3. Use `as const` to create readonly tuple
4. Use non-null assertion operator
5. Use definite assignment assertion

**Example Output:```
any value: 42 as string → "42"
unknown value: "123" as number → 123
const tuple: readonly [1,2,3] = [1,2,3]
non-null assertion: element!.innerHTML works
definite assignment: name! gets initialized later
```

## Exercise 2: Declaration Merging 🔗
**Difficulty:** ⭐⭐☆☆☆

Practice merging different types of declarations.

**Requirements:**
1. Merge two interfaces with same name
2. Merge namespace with function
3. Merge namespace with class
4. Merge namespace with enum
5. Augment existing type (Array, String, etc.)

**Example Output:```
Merged interface User → { name: string, age: number }
Function with namespace → myFunc() and myFunc.version
Class with namespace → Album and Album.Label
Enum with namespace → Color.Red and Color.getRGB()
Array augmentation → [1,2,3].last() returns 3
```

## Exercise 3: Ambient Declarations 📄
**Difficulty:** ⭐⭐☆☆☆

Create ambient declarations for external libraries.

**Requirements:**
1. Declare ambient module for a library
2. Declare ambient variable for global object
3. Declare ambient namespace for library
4. Declare ambient class for external class
5. Create `.d.ts` file for a simple library

**Example Output:```
declare module "my-lib" → can import functions
declare const __DEV__ → boolean for dev mode
declare namespace $ → jQuery style API
declare class External → can instantiate
.d.ts file provides types without implementation
```

## Exercise 4: Triple-Slash Directives 📌
**Difficulty:** ⭐⭐☆☆☆

Use triple-slash directives for dependencies.

**Requirements:**
1. Reference another TypeScript file
2. Reference node types
3. Reference lib for ES features
4. Use AMD module directive
5. Use no-default-lib directive

**Example Output:```
/// <reference path="utils.ts" /> → use functions
/// <reference types="node" /> → use Node.js types
/// <reference lib="es2015" /> → use Promise
/// <amd-module name="MyModule" /> → AMD naming
/// <reference no-default-lib="true"/> → exclude libs
```

## Exercise 5: JSX/TSX Support ⚛️
**Difficulty:** ⭐⭐⭐☆☆

Create React components with TypeScript.

**Requirements:**
1. Configure tsconfig for React
2. Create functional component with props interface
3. Create class component with state type
4. Use React hooks with proper typing
5. Create generic component
6. Add event handlers with correct types

**Example Output:```
<Greeting name="Alice" age={25} /> → Hello, Alice!
<Counter initialValue={10} /> → Count: 10
useState<number>(0) → typed state
<List items={[1,2,3]} renderItem={(item) => <div>{item}</div>} />
<button onClick={(e) => handleClick(e)} /> → typed event
```

## Exercise 6: Module Resolution 📦
**Difficulty:** ⭐⭐⭐☆☆

Configure and use different module resolution strategies.

**Requirements:**
1. Configure baseUrl and paths
2. Use classic resolution
3. Use node resolution
4. Set up type roots
5. Use rootDirs for virtual directories

**Example Output:```
import { Button } from "@components/Button" → resolves
import { format } from "date-utils" → node_modules
types: ["./typings", "./node_modules/@types"] → custom types
rootDirs: ["src", "generated"] → combined virtual dir
```

## Exercise 7: Compiler API 🔧
**Difficulty:** ⭐⭐⭐⭐☆

Use TypeScript compiler API programmatically.

**Requirements:**
1. Create program from files
2. Get diagnostics from program
3. Emit files programmatically
4. Use custom transformer
5. Create custom compiler host

**Example Output:```
Program created with 5 files
Diagnostics found: 3 errors
Files emitted to ./dist
Custom transformer added logging
Custom host resolves modules differently
```

## Exercise 8: Performance Optimization ⚡
**Difficulty:** ⭐⭐⭐☆☆

Optimize TypeScript compilation.

**Requirements:**
1. Configure project references
2. Enable incremental compilation
3. Use skipLibCheck
4. Configure isolated modules
5. Use declaration maps

**Example Output:```
Project references with 3 sub-projects
.tsbuildinfo file created
SkipLibCheck reduces compilation time
Isolated modules for transpilers
Declaration maps for debugging
```

## Exercise 9: JavaScript Migration 🔄
**Difficulty:** ⭐⭐⭐☆☆

Migrate JavaScript to TypeScript.

**Requirements:**
1. Configure allowJs and checkJs
2. Add JSDoc annotations to JS
3. Rename .js to .ts gradually
4. Create declaration files for JS
5. Use @ts-check in JS files

**Example Output:```
allowJs: true allows mixing JS/TS
JSDoc provides types: @param, @returns
.ts files added incrementally
.d.ts files for external libraries
// @ts-check enables checking in JS
```

## Exercise 10: TypeScript with Babel 🔄
**Difficulty:** ⭐⭐⭐☆☆

Configure TypeScript with Babel.

**Requirements:**
1. Install and configure @babel/preset-typescript
2. Set up Babel config for TypeScript
3. Use tsc for type checking
4. Handle features not supported by Babel
5. Create build pipeline with both

**Example Output:```
Babel transpiles TS to JS
tsc --noEmit checks types
Const enums not supported in Babel
Namespace exports work with Babel
Dual build system for type safety and compatibility
```

## Exercise 11: Custom Transformers 🔧
**Difficulty:** ⭐⭐⭐⭐⭐

Create custom TypeScript transformers.

**Requirements:**
1. Create transformer that adds logging
2. Create transformer for removing debug code
3. Create transformer for i18n
4. Create transformer for performance monitoring
5. Use transformer with ttypescript

**Example Output:```
Logging transformer adds console.log
Debug transformer removes if(DEBUG) blocks
i18n transformer replaces text with translations
Performance transformer adds timing code
ttypescript runs custom transformers
```

## Exercise 12: Advanced Declaration Merging 🔗
**Difficulty:** ⭐⭐⭐⭐☆

Create complex declaration merging patterns.

**Requirements:**
1. Merge interface with class
2. Create plugin system with merging
3. Merge multiple namespaces
4. Augment external library types
5. Create mixins with declaration merging

**Example Output:```
EventEmitter with plugin system via merging
Express Request augmentation with user property
JQuery plugin extensions via namespace
Mixins combining multiple behaviors
Library type extensions for missing APIs
```

## Exercise 13: Type Guard Functions with Assertions 🛡️
**Difficulty:** ⭐⭐⭐☆☆

Create advanced type guard functions.

**Requirements:**
1. Create assertion function with `asserts`
2. Create custom type guard with `is`
3. Use assertion functions in complex conditions
4. Combine multiple type guards
5. Create async type guard

**Example Output:```
assertIsString(value) → throws if not string
isNumber(value) → type guard for numbers
assertIsUser(obj) → asserts shape of object
isValidPerson = and(isUser, hasAddress) → combined
async isDataLoaded(): Promise<boolean> → async guard
```

## Exercise 14: Module Augmentation 📦
**Difficulty:** ⭐⭐⭐☆☆

Augment existing modules with new functionality.

**Requirements:**
1. Augment Array prototype with new methods
2. Augment express Request interface
3. Augment third-party library module
4. Augment global namespace
5. Create declaration merging for module

**Example Output:```
Array.prototype.last() → returns last element
Request.user property added to Express
Library module gets new exports
Window.myCustomProperty added
Module declaration with merged interfaces
```

## Exercise 15: Complete Build System 🏗️
**Difficulty:** ⭐⭐⭐⭐⭐

Create a complete build system with TypeScript.

**Requirements:**
1. Configure multi-project build
2. Set up watch mode
3. Generate declaration files
4. Create source maps
5. Optimize for production
6. Add linting and formatting
7. Create npm scripts for build

**Example Output:```
Project builds in 2.5 seconds
Watch mode rebuilds on changes
Declaration files generated
Source maps for debugging
Production build with minification
ESLint and Prettier integrated
npm run build, test, watch scripts
```

## Self-Assessment Checklist ✅

After completing all exercises, check your understanding:

- [ ] Can I use type assertions correctly?
- [ ] Do I understand declaration merging?
- [ ] Can I create ambient declarations?
- [ ] Do I know when to use triple-slash directives?
- [ ] Can I configure JSX/TSX projects?
- [ ] Do I understand module resolution?
- [ ] Can I use the compiler API?
- [ ] Do I know how to optimize builds?
- [ ] Can I migrate JS to TS?
- [ ] Do I understand Babel integration?
- [ ] Can I create custom transformers?
- [ ] Do I know how to augment modules?

## Reflection Questions 🤔

1. When should you use type assertions vs type guards?
2. How does declaration merging enable plugin architectures?
3. What are the trade-offs between using triple-slash directives and imports?
4. How do you decide between Babel and tsc for TypeScript compilation?
5. What strategies help with migrating large JavaScript codebases?
6. How can custom transformers improve development workflow?
7. What are the performance implications of different build configurations?