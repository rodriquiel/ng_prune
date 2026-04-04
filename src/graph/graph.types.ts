// src/types/graph.types.ts

/**
 * Represents a physical file in the system.
 */
export interface DependencyNode {
  id: string;
  imports: Set<string>;
  importedBy: Set<string>;
  meta: NodeMetadata;
}

export interface NodeMetadata {
  isEntry: boolean;
  hasAngularComponent: boolean;
  externalTemplates: string[]; 
  externalStyles: string[];   
}

/**
 * The Directed Graph containing the entire project topology.
 */
export interface DependencyGraph {
  nodes: Map<string, DependencyNode>;
}