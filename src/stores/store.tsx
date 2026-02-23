import { create } from "zustand";
import {
  Node,
  Edge,
  NodeChange,
  EdgeChange,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  Connection,
  ReactFlowInstance,
} from "@xyflow/react";
import { initialNodes, initialEdges } from "../components/graph/Elements/TestGraph2";
import { RefObject, createRef } from "react";
import { calculateGridPositions } from "../features/GraphLayouts/GridLayout";

/* -------------------------------
 * TYPES
 * ------------------------------- */
export interface AppState {
  nodeName: string;
  setNodeName: (nodeName: string) => void;

  nodes: Node[];
  edges: Edge[];
  setNodes: (updater: ((nodes: Node[]) => Node[]) | Node[]) => void;
  setEdges: (updater: ((edges: Edge[]) => Edge[]) | Edge[]) => void;

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (params: Edge | Connection) => void;

  reactFlowWrapper: RefObject<HTMLDivElement>;
  setReactFlowWrapper: (wrapper: RefObject<HTMLDivElement>) => void;

  reactFlowInstance: ReactFlowInstance | null;
  setReactFlowInstance: (instance: ReactFlowInstance) => void;

  history: object[];
  setHistory: (history: object[]) => void;

  undoCount: number;
  setUndoCount: (undoCount: number) => void;

  lastSave: number;
  setLastSave: (lastSave: number) => void;

  addNodes: (newNodes: Node[], newEdges?: Edge[]) => void;
}

/* -------------------------------
 * HELPER TYPES
 * ------------------------------- */
type Position = { x: number; y: number };

/* -------------------------------
 * STORE
 * ------------------------------- */
const useGraphStore = create<AppState>((set, get) => ({
  nodeName: "Select a node for more information",
  setNodeName: (nodeName) => set({ nodeName }),

  nodes: initialNodes,
  edges: initialEdges,

  setNodes: (updater) => {
    if (typeof updater === "function") {
      set((state) => ({ nodes: updater(state.nodes) }));
    } else {
      set(() => ({ nodes: updater }));
    }
  },

  setEdges: (updater) => {
    if (typeof updater === "function") {
      set((state) => ({ edges: updater(state.edges) }));
    } else {
      set(() => ({ edges: updater }));
    }
  },

  onNodesChange: (changes) =>
    set((state) => ({ nodes: applyNodeChanges(changes, state.nodes) })),

  onEdgesChange: (changes) =>
    set((state) => ({ edges: applyEdgeChanges(changes, state.edges) })),

  onConnect: (params: Edge | Connection) => {
    const { edges, setEdges } = get();

    let newEdge: Edge;

    if ("id" in params) {
      // Already an Edge
      newEdge = params;
    } else if ("source" in params && "target" in params) {
      // Connection object
      newEdge = {
        id: `e-${params.source}-${params.target}`,
        source: params.source,
        target: params.target,
        type: "default",
      };
    } else {
      console.warn("Invalid onConnect params:", params);
      return;
    }

    setEdges((currentEdges) => addEdge(newEdge, currentEdges));
  },

  reactFlowWrapper: createRef<HTMLDivElement>() as RefObject<HTMLDivElement>,
  setReactFlowWrapper: (wrapper) => set({ reactFlowWrapper: wrapper }),

  reactFlowInstance: null,
  setReactFlowInstance: (instance) => set({ reactFlowInstance: instance }),

  history: [],
  setHistory: (history) => set({ history }),

  undoCount: 0,
  setUndoCount: (undoCount) => set({ undoCount }),

  lastSave: Date.now() / 1000,
  setLastSave: (lastSave) => set({ lastSave }),

  addNodes: (newNodes: Node[], newEdges: Edge[] = []) => {
    const { nodes, edges, setNodes, setEdges } = get();

    const existingIds = new Set(nodes.map((n) => n.id));
    const filteredNewNodes = newNodes.filter((n) => !existingIds.has(n.id));

    const updatedExistingNodes = nodes.map((node) => ({
      ...node,
      selected: newNodes.some((n) => n.id === node.id),
    }));

    let Ymax = Math.max(...nodes.map((n) => n.position?.y ?? 0), 0) + 100;
    if (!isFinite(Ymax)) Ymax = 0;

    const nodesWithoutPosition = filteredNewNodes
      .filter((n) => !n.position)
      .map((n, i) => ({
        ...n,
        position: { x: 100 * i + 50, y: Ymax },
      }));

    const layout = calculateGridPositions(
      nodesWithoutPosition,
      [],
      nodes.map((n) => n.id)
    ) as Record<string, Position>;

    const outputNodes = filteredNewNodes.map((node) => ({
      ...node,
      position: layout[node.id] ?? node.position,
      type: node.type ?? "selectorNode",
      selected: true,
    }));

    setNodes((currentNodes) => [...updatedExistingNodes, ...outputNodes]);
    setEdges((currentEdges) => [...currentEdges, ...newEdges]);
  },
}));

export default useGraphStore;
