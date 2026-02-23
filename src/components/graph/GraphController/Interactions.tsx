import { useEffect, useRef } from "react";
import { getNodesBounds, Node, ReactFlowInstance } from "@xyflow/react";
import useGraphStore from "../../../stores/store";
import { defaultTextBoxHeight, defaultTextBoxWidth } from "../settings";
import { generateUUID } from "../utils";

/* -----------------------------
 * DRAG AND CLICK HANDLERS
 * ----------------------------- */

export const onDragOver = (event: DragEvent) => {
  event.preventDefault();
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "move";
  }
};

export const onClickElement = (event: MouseEvent, element: Node) => {
  // TODO: Handle element click logic
};

/* -----------------------------
 * NODE CREATION
 * ----------------------------- */

export function createNode(
  event: DragEvent | MouseEvent,
  node?: Node,
  center = false
) {
  const { setNodes, reactFlowInstance, nodes } = useGraphStore.getState();
  event.preventDefault();

  const reactFlowBounds = getNodesBounds(nodes);
  const type =
    (event as DragEvent).dataTransfer?.getData("application/reactflow") ??
    "ResizableNodeSelected";

  if (!type) return;

  let position = { x: 0, y: 0 };

  if (!reactFlowInstance) {
    console.warn("React Flow instance not available — defaulting position to (0,0)");
  } else if (center) {
    position = reactFlowInstance.screenToFlowPosition({
      x: reactFlowBounds.x + reactFlowBounds.width / 2,
      y: reactFlowBounds.y + reactFlowBounds.height / 2,
    });
  } else {
    position = reactFlowInstance.screenToFlowPosition({
      x: (event as MouseEvent).clientX,
      y: (event as MouseEvent).clientY,
    });
  }

  const newNode: Node = {
    id: generateUUID(),
    type,
    position,
    dragHandle: '.drag-handle__custom',
    data: {
      label: "Insert Text here",
      style: {
        background: "rgba(255,255,255,0.3)",
        fontSize: "16",
        zIndex: -1000,
        height: defaultTextBoxHeight,
        width: defaultTextBoxWidth,
      },
    },
    style: {
      zIndex: -1000,
      height: defaultTextBoxHeight,
      width: defaultTextBoxWidth,
      cursor: "move",
    },
  };
  console.log('newNode', newNode);
  // No need for "position" in check
  setNodes((nds) => nds.concat(newNode));
}

/* -----------------------------
 * CLIPBOARD HANDLER SETUP
 * ----------------------------- */

export const setupClipboardHandlers = (
  getNodes: () => Node[],
  addNodes: (newNodes: Node[], ...args: any[]) => void
) => {
  const handleKeyDown = (event: KeyboardEvent) => {
    const nodes = getNodes();

    /* ---------- COPY ---------- */
    if ((event.ctrlKey || event.metaKey) && event.key === "c") {
      const selectedNodes = nodes
        .filter((n) => n.selected)
        .map((n) => ({ ...n, __copiedFromThisGraph: true }));

      console.log("📋 Copying nodes:", selectedNodes);

      navigator.clipboard
        ?.writeText(JSON.stringify(selectedNodes))
        .then(() => console.log("✅ Copied via navigator.clipboard"))
        .catch(() => console.warn("⚠️ Clipboard write failed"));

      event.preventDefault();
      return;
    }

    /* ---------- PASTE ---------- */
    if ((event.ctrlKey || event.metaKey) && event.key === "v") {
      navigator.clipboard
        ?.readText()
        .then((clipboardText) => {
          if (!clipboardText) {
            console.log("⚠️ Clipboard empty; nothing to paste.");
            return;
          }

          try {
            const pastedNodes = JSON.parse(clipboardText);
            const nodesToAdd = pastedNodes.map(
              (node: Node & { __copiedFromThisGraph?: boolean }) => {
                const existingNode = nodes.find((n) => n.id === node.id);

                // Select existing node if found
                if (existingNode) return { ...existingNode, selected: true };

                // Offset and generate new ID if copied from this graph
                if (node.__copiedFromThisGraph) {
                  const newId = nodes.some((n) => n.id === node.id)
                    ? `${node.id}-${Date.now()}`
                    : node.id;

                  return {
                    ...node,
                    id: newId,
                    position: node.position
                      ? { x: node.position.x + 40, y: node.position.y + 40 }
                      : { x: 0, y: 0 },
                    selected: true,
                  };
                }

                return node;
              }
            );

            addNodes(nodesToAdd, [], []);
            console.log("📥 Pasted nodes:", nodesToAdd);
          } catch (err) {
            console.error("❌ Failed to parse pasted content:", err);
          }
        })
        .catch(() => console.warn("⚠️ Clipboard read failed"));

      event.preventDefault();
      return;
    }

    /* ---------- SELECT ALL ---------- */
    if ((event.ctrlKey || event.metaKey) && event.key === "a") {
      event.preventDefault();
      const allNodes = nodes.map((n) => ({ ...n, selected: true }));
      addNodes(allNodes, [], []);
    }
  };

  document.addEventListener("keydown", handleKeyDown);
  return () => document.removeEventListener("keydown", handleKeyDown);
};

/* -----------------------------
 * HOOK: USE CLIPBOARD HANDLERS
 * ----------------------------- */

export function useClipboardHandlers() {
  const addNodes = useGraphStore((state) => state.addNodes);
  const nodesRef = useRef<Node[]>(useGraphStore.getState().nodes);

  // keep ref updated
  useEffect(() => {
    const unsub = useGraphStore.subscribe((state) => {
      nodesRef.current = state.nodes;
    });
    return unsub;
  }, []);

  // attach handlers once
  useEffect(() => {
    const cleanup = setupClipboardHandlers(() => nodesRef.current, addNodes);
    return cleanup;
  }, [addNodes]);
}
