"use client";

import React, { useState, useEffect, useCallback, useMemo, Suspense } from "react";
import { ReactFlowProvider, ReactFlow, MiniMap, addEdge, Panel, fitView } from "@xyflow/react";
import useGraphStore from "../../stores/store";

import { DARK_MODE } from "./settings";
import { defaultEdgeOptions, nodeTypes, edgeTypes } from "./settings";
import { ButtonPanel } from "./GraphButtonBar/ButtonPanel";
import { useClipboardHandlers } from "./GraphController/Interactions";
import {
  onHistorySave,
  onSave,
  onHistoryLoad,
  onRestore,
  animateEdges,
  updateNodeName,
  getNeighbours,
  verticalAlign,
  horizontalAlign,
  invertSelection
} from "./GraphUtilities/IO";
import {
  onGridLayoutRearrange,
  onForceLayoutRearrange,
  onHierarchyRearrange
} from "../../features/GraphLayouts/Engine";
import SearchPanel from "./GraphSearchBar/SearchPanel";
import { nodeColors } from "./Elements/NodeTypes";
import { SnackBar } from "./GraphUtilities/SnackBar";
import { ContextMenu, handleContextMenu } from "./GraphUtilities/ContextMenu";
import { onDragOver, onClickElement, createNode } from "./GraphController/Interactions";

import "./index.css";
import "@xyflow/react/dist/style.css";
import "@xyflow/react/dist/base.css";

// Lazy-load dialogs
const ConnectDialog = React.lazy(() => import("./GraphDialogs/Connect/ConnectDialog"));
const AddNodeDialog = React.lazy(() => import("./GraphDialogs/nodes/AddNodeDialog"));

export const GraphFlow = () => {
  // ===== Graph Store =====
  
// ===== Graph Store =====
const nodes = useGraphStore((s) => s.nodes);
const setNodes = useGraphStore((s) => s.setNodes);
const onNodesChange = useGraphStore((s) => s.onNodesChange);

const edges = useGraphStore((s) => s.edges);
const setEdges = useGraphStore((s) => s.setEdges);
const onEdgesChange = useGraphStore((s) => s.onEdgesChange);

const nodeName = useGraphStore((s) => s.nodeName);

const reactFlowWrapper = useGraphStore((s) => s.reactFlowWrapper);
const setReactFlowWrapper = useGraphStore((s) => s.setReactFlowWrapper);

const reactFlowInstance = useGraphStore((s) => s.reactFlowInstance);
const setReactFlowInstance = useGraphStore((s) => s.setReactFlowInstance);

const addNodes = useGraphStore((s) => s.addNodes);
const undoCount = useGraphStore((s) => s.undoCount);

  
  

  // ===== Local State =====
  const [contextMenu, setContextMenu] = useState(null);
  const [snackpackOpen, setSnackpackOpen] = useState(false);
  const [snackpackText, setSnackpackText] = useState("");
  const [lastHoveredNode, setLastHoveredNode] = useState(null);
  const [connectionOpen, setConnectionOpen] = useState(false);
  const [addNodeOpen, setAddNodeOpen] = useState(false);
  const [edgeParams, setEdgeParams] = useState(null);

  // ===== Clipboard =====
  useClipboardHandlers();

  // ===== Load History =====
  useEffect(() => {
    onHistoryLoad();
  }, [undoCount]);

  // ===== Animate edges & update node names =====
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      animateEdges();
    });
    updateNodeName();
    return () => cancelAnimationFrame(frame);
  }, [nodes, edges]);

  // ===== Handlers =====
  const handleSnackpackClose = useCallback((_, reason) => {
    if (reason !== "clickaway") setSnackpackOpen(false);
  }, []);

  const handleNodeHover = useCallback((_, node) => setLastHoveredNode(node.id), []);
  const handleCloseContextMenu = useCallback(() => setContextMenu(null), []);

  const onConnect = useCallback(
    (params) => {
      const sourceNode = nodes.find((n) => n.id === params.source);
      const targetNode = nodes.find((n) => n.id === params.target);
      if (!sourceNode || !targetNode) return;
      setEdgeParams({ source: sourceNode, target: targetNode });
      setConnectionOpen(true);
    },
    [nodes]
  );

  const addConnection = useCallback((params) => setEdges((els) => addEdge(params, els)), [setEdges]);

  const cascadeDeleteEdges = useCallback(
    (delNodes) => {
      const deletedIds = delNodes.map((n) => n.id);
      setNodes((ns) => ns.filter((n) => !deletedIds.includes(n.id)));
      setEdges((es) => es.filter((e) => !deletedIds.includes(e.source) && !deletedIds.includes(e.target)));
    },
    [setNodes, setEdges]
  );

  // Helper nodes
  const addHelpers = useCallback((topIds, leftIds) => {
    setNodes(nds => nds.map(node => {
      const tempNode = { ...node };
      delete tempNode.data.topHelper;
      delete tempNode.data.leftHelper;
      if (topIds.includes(node.id)) tempNode.data.topHelper = true;
      if (leftIds.includes(node.id)) tempNode.data.leftHelper = true;
      return tempNode;
    }));
  }, [setNodes]);

  const removeHelpers = useCallback(() => {
    setNodes(nds => nds.map(node => ({
      ...node,
      data: { ...node.data, topHelper: undefined, leftHelper: undefined }
    })));
  }, [setNodes]);

  const onDragHelpers = useCallback((_event, node, draggedNodes) => {
    console.log('Dragged', draggedNodes)
    if(draggedNodes === undefined) {
      return;
    }
    const otherNodes = nodes.filter(n => !n.selected && n.type === "selectorNode");
    const xCoords = new Set(otherNodes.map(n => n.position.x));
    const yCoords = new Set(otherNodes.map(n => n.position.y));


    const xHelpers = draggedNodes.filter(n => xCoords.has(n.position.x)).map(n => n.id);
    const yHelpers = draggedNodes.filter(n => yCoords.has(n.position.y)).map(n => n.id);

    addHelpers(yHelpers, xHelpers);
  }, [nodes, addHelpers]);

  // Scale all nodes
  const scaleNodes = useCallback((ratio) => {
    setNodes(nds => nds.map(node => ({
      ...node,
      position: {
        x: node.position.x * ratio,
        y: node.position.y * ratio
      }
    })));
  }, [setNodes]);

  // ===== Styles =====
  const stylesMain = useMemo(
    () => ({
      nodeBorderRadius: "10px",
      nodeBoxShadow: "10px 0 15px rgba(42,138,246,0.3), -10px 0 15px rgba(233,42,103,0.3)",
      backgroundColor: DARK_MODE ? "#161618" : "white",
      color: DARK_MODE ? "#f3f4f6" : "black",
    }),
    []
  );

  // ===== Memoized nodes/edges =====
  const memoizedNodes = useMemo(() => nodes.map((n) => ({ ...n })), [nodes]);
  const memoizedEdges = useMemo(() => edges.map((e) => ({ ...e })), [edges]);

  const getNodeColor = useCallback(
    (node) => (node.type === "ResizableNodeSelected" ? node.data.style?.background : nodeColors[node.data.type]),
    []
  );

  return (
    <ReactFlowProvider>
      <div className="reactflow-wrapper" ref={setReactFlowWrapper} style={{ height: "100%", width: "100%" }}>
        <ReactFlow
          style={stylesMain}
          nodes={memoizedNodes}
          edges={memoizedEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          defaultEdgeOptions={defaultEdgeOptions}
          fitView={false}
          minZoom={0.1}
          snapToGrid
          snapGrid={[10, 10]}
          selectionMode="partial"
          onNodesDelete={cascadeDeleteEdges}
          onNodeClick={onClickElement}
          onEdgeClick={(e, edge) => console.log(e, edge)}
          onDrop={(e) => createNode(e, null, false)}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          onNodeContextMenu={(e, node) => handleContextMenu(e, setContextMenu, contextMenu)}
          onSelectionContextMenu={(e) => handleContextMenu(e, setContextMenu, contextMenu)}
          onNodeDrag={onDragHelpers} 
          onNodeDragStop={removeHelpers} 
          onSelectionDrag={onDragHelpers}
          onNodeMouseEnter={handleNodeHover}
          selectionOnDrag
          panOnDrag={[1, 2]}
          multiSelectionKeyCode="ControlLeft"
          selectionKeyCode="Shift"
          deleteKeyCode={["Delete", "Backspace"]}
          connectionRadius={40}
        >
          <MiniMap nodeColor={getNodeColor} position="top-left" zoomable pannable />
          <SearchPanel />
        </ReactFlow>
      </div>

      <Panel position="top-right" style={{ position: "absolute", marginTop: "80px" }}>
        <ButtonPanel
          nodeName={nodeName}
          scaleNodes={scaleNodes}
          setAddNodeOpen={setAddNodeOpen}
          onRestore={() => onRestore(setSnackpackOpen, setSnackpackText)}
          onHistorySave={onHistorySave}
          onSave={() => onSave(setSnackpackOpen, setSnackpackText)}
          setSnackpackOpen={setSnackpackOpen}
          setSnackpackText={setSnackpackText}
          getNeighbours={getNeighbours}
          verticalAlign={verticalAlign}
          horizontalAlign={horizontalAlign}
          invertSelection={invertSelection}
          onHierarchyRearrange={(dir) => onHierarchyRearrange(nodes, edges, setNodes, undefined, true, dir)}
          onForceLayoutRearrange={() => onForceLayoutRearrange(nodes, edges, setNodes)}
          onGridLayoutRearrange={() => onGridLayoutRearrange(nodes, edges, setNodes, reactFlowInstance)}
          zoomToSelection={() =>
            reactFlowInstance?.fitView({ nodes: nodes.filter((n) => n.selected), duration: 400, padding: 0.5 })
          }
        />
      </Panel>

      <ContextMenu
        handleClose={handleCloseContextMenu}
        contextMenu={contextMenu}
        lastHoveredNode={lastHoveredNode}
        snackpackOpen={snackpackOpen}
        snackpackText={snackpackText}
        onHistorySave={onHistorySave}
      />

      <SnackBar snackpackOpen={snackpackOpen} handleSnackpackClose={handleSnackpackClose} snackpackText={snackpackText} />

      <Suspense fallback={null}>
        <ConnectDialog connectionOpen={connectionOpen} connectionSetOpen={setConnectionOpen} edgeParams={edgeParams} addConnection={addConnection} />
        <AddNodeDialog connectionOpen={addNodeOpen} setConnectionOpen={setAddNodeOpen} nodeCallback={addNodes} />
      </Suspense>
    </ReactFlowProvider>
  );
};
