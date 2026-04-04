# Project Blueprint: Angular Static Analyzer CLI

## 1. System Architecture

The CLI is designed using the Separation of Concerns (SoC) principle to isolate terminal handling, AST parsing, and graph algorithms.

### Directory Structure
```text
src/
├── cli/              # Commander setup, argument parsing, and entry point.
├── core/             # Main orchestrator (ties Scanner, Graph, and Analyzer together).
├── scanner/          # ts-morph wrappers. Extracts imports/exports/decorators.
│   ├── ast-utils.ts  # Helper functions for navigating AST nodes.
│   └── resolver.ts   # Resolves relative paths to absolute physical paths.
├── graph/            # Data structures (The Graph) and pure algorithms (DFS).
├── analyzer/         # Business logic: Cycle and dead code detection.
├── reporter/         # Visual output formatting (Picocolors/Chalk) and tables.
└── types/            # Global interfaces and types (Domain Models).