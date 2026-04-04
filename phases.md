# Development Milestones

### Phase 1: Core Setup & Base CLI
* **Goal:** Have the application skeleton running, accepting arguments, and setting up the base `ts-morph` instance.
* **Tasks:**
    1. Initialize Node.js, TypeScript, and configure `tsconfig.json`.
    2. Install dependencies: `commander`, `ts-morph`, and `picocolors`.
    3. Create the CLI entry point to accept `--entry <path>` and `--base <path>` flags.
    4. Instantiate the `ts-morph` `Project` passing the target project's `tsconfig.json`.
* **Edge Cases:** Validate that the paths provided by the user actually exist on the file system before initializing the AST.
* **Validation:** Run the CLI pointing to a mock project and verify that the console correctly prints the parsed arguments.

### Phase 2: Scanning & Graph Construction (The Engine)
* **Goal:** Map all physical files and build the edges based on standard static imports.
* **Tasks:**
    1. Use `ts-morph` to get all `SourceFile`s from the base directory.
    2. Create a `DependencyNode` for each file found.
    3. Extract the `import` and `export` statements from each file.
    4. Resolve the relative paths of the imports to absolute paths (module resolution).
    5. Populate the `DependencyGraph` by adding the corresponding edges.
* **Edge Cases:** Path resolution with aliases (e.g., `@shared/utils`) defined in the `paths` compiler options of `tsconfig.json`.
* **Validation:** Print a summary of the built graph to the console indicating the number of nodes, and dump a specific node showing its exact dependencies.

### Phase 3: Dead Code Detection (Orphans)
* **Goal:** Find files that exist on disk but are not connected to the execution flow.
* **Tasks:**
    1. Start from the root node (`entry`).
    2. Perform a recursive traversal (BFS or simple DFS) marking all "reachable" nodes through the `imports` property.
    3. Compare the Set of reachable nodes against the Set of all nodes instantiated in the graph.
* **Edge Cases:** Account for test files (`.spec.ts`) or isolated configurations that are valid but not in the main execution tree.
* **Validation:** Create an `unused.service.ts` file in the mock project. The CLI must be able to detect it and report it as an orphan.

### Phase 4: Cycle Detection (DFS with Backtracking)
* **Goal:** Find and trace complex circular dependencies.
* **Tasks:**
    1. Implement a Depth-First Search (DFS) algorithm.
    2. Maintain two Sets during traversal: `visited` (fully processed nodes) and `recursionStack` (nodes in the current evaluation path).
    3. Detect collisions: If while evaluating `imports`, the target is already in `recursionStack`, report the cycle.
* **Edge Cases:** Trace the exact path of the cycle. It is crucial to save and format the specific path (e.g., `A -> C -> B -> A`).
* **Validation:** Create an intentional circular chain in the mock project and verify that the terminal prints the exact cycle path.

### Phase 5: Angular Edge Cases Resolution
* **Goal:** Parse dynamic resolutions and Angular-specific decorators.
* **Tasks:**
    1. Dynamically search for `@Component` decorators.
    2. Extract `templateUrl` and `styleUrls` values and add them as edges to the graph pointing to the `.html` and `.scss` files.
    3. Scan `import(...)` calls inside routing configurations (to support Lazy Loading with `loadComponent` and `loadChildren`).
* **Edge Cases:** Handle concatenated strings or static variables in decorators (if static evaluation is impossible, the analyzer must fail gracefully or emit a warning).
* **Validation:** The graph must reflect direct dependencies from the component's `.ts` file to its associated templates and stylesheets.

### Phase 6: Reporting & User Experience (UX)
* **Goal:** Format the data and results for the terminal.
* **Tasks:** 1. Use `picocolors` to establish visual hierarchy (red for cycles, yellow for warnings/orphans, green for success).
    2. Implement a clear output format, ideally using tables or a tree structure in the console.