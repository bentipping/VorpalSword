import useGraphStore from '../../../stores/store';

const flowKey = "current_investigation";

export function onSave(
  setSnackpackOpen,
  setSnackpackText
) {
  const { reactFlowInstance } = useGraphStore.getState();
  if (reactFlowInstance) {
    const flow = reactFlowInstance.toObject();

    localStorage.setItem(flowKey, JSON.stringify(flow));
    setSnackpackOpen(true);
    setSnackpackText("Investigation was successfully saved.");
  }
};

export function onHistorySave(force = false) {
  const { reactFlowInstance, history, setHistory, undoCount, setUndoCount, lastSave, setLastSave, setEdges } = useGraphStore.getState();
  if (reactFlowInstance) {
    const flow = reactFlowInstance.toObject();
    const currentTime = new Date().getTime() / 1000;
    if (
      history.length == 0 ||
      ((history[undoCount] !== flow && currentTime - lastSave > 10) || force)
    ) {
      setUndoCount(undoCount + 1);

      setHistory([...history, flow]);
      setLastSave(currentTime);
      if (history.length > 50) {
        setHistory([...history.slice(1)]);
        setUndoCount(undoCount - 1);
      }
    }
  }
};

export const onHistoryLoad = () => {
  const { history, undoCount, setNodes, setEdges } = useGraphStore.getState();
  const flow = history[undoCount];

  if (flow) {
    setNodes(flow.nodes || []);
    setEdges(flow.edges || []);
  }
};

export const animateEdges = () => {
  const { nodes, edges, setEdges } = useGraphStore.getState();
  const selectedNodes = nodes
    .filter(node => node.selected)
    .map(node => node.id);

  setEdges(
    edges.map(edge => {
      const newEdge = { ...edge }
      newEdge.animated = false;
      if (
        selectedNodes.includes(newEdge.source) ||
        selectedNodes.includes(newEdge.target)
      ) {
        newEdge.animated = true;
      }
      return newEdge;
    })
  );
};

export const updateNodeName = () => {
  const { nodes, setNodeName } = useGraphStore.getState();
  const selectedNodes = nodes.filter(node => node.selected && node.type === 'selectorNode').map(node => node.data.name);
  console.log('update node name',selectedNodes)

  // default label if none selected
  let nodeNames = "Select a node for more information";

  if (selectedNodes.length == 1) {
    nodeNames = selectedNodes[0];
  } else if (selectedNodes.length <= 3) {
    nodeNames = selectedNodes.join(", ");
  } else if (selectedNodes.length > 3) {
    nodeNames = "";
    nodeNames = selectedNodes.slice(0, 3).join(", ");
    nodeNames += " & " + (selectedNodes.length - 3) + " others.";
  }
  setNodeName(nodeNames);
};

export const onRestore = (
  setSnackpackOpen,
  setSnackpackText
) => {
  const { setNodes, setEdges, reactFlowInstance, setHistory } = useGraphStore.getState();
  const flow = JSON.parse(localStorage.getItem(flowKey));
  if (flow) {
    const { x = 0, y = 0, zoom = 1 } = flow.viewport;
    setNodes(flow.nodes || []);
    setEdges(flow.edges || []);
    reactFlowInstance.setViewport({ x, y, zoom });
    setHistory([])
    setSnackpackOpen(true);
    setSnackpackText("Investigation was successfully opened.");
  }
};

export const getNeighbours = () => {
  const { nodes, setNodes, edges } = useGraphStore.getState();

  // Get selected nodes
  const selectedNodes = nodes
    .filter(node => node.selected)
    .map(node => node.id);

  // Get all nodes that are connected to the selected nodes
  const neighbours = edges.map(edge => {
    const newEdge = { ...edge }
    if (selectedNodes.includes(newEdge.source)) {
      return newEdge.target;
    } else if (selectedNodes.includes(newEdge.target)) {
      return newEdge.source;
    }
  })
  // Set nodes that are neightbours as selected
  setNodes(
    nodes.map(node => {
      const newNode = { ...node }
      if (neighbours.includes(newNode.id)) {
        newNode.selected = true;
      }
      return newNode;
    })
  );
};

export const verticalAlign = () => {
  const { nodes, setNodes } = useGraphStore.getState();

  // Get selected nodes
  const selectedNodes = nodes
    .filter(node => node.selected);
  const nodeX = selectedNodes.map(n => n.position.x)
  const avgX = nodeX.reduce((partialSum, a) => partialSum + a, 0) / nodeX.length;
  const nodeIds = selectedNodes.map(n => n.id)

  // Vertically align nodes
  setNodes(
    nodes.map(node => {
      const newNode = { ...node }
      if (nodeIds.includes(newNode.id)) {
        newNode.position.x = avgX;
      }
      return newNode;
    })
  );
}

export const horizontalAlign = () => {
  const { nodes, setNodes } = useGraphStore.getState();

  // Get selected nodes
  const selectedNodes = nodes
    .filter(node => node.selected);
  const nodeY = selectedNodes.map(n => n.position.y)
  const avgY = nodeY.reduce((partialSum, a) => partialSum + a, 0) / nodeY.length;
  const nodeIds = selectedNodes.map(n => n.id)

  // Vertically align nodes
  setNodes(
    nodes.map(node => {
      const newNode = { ...node }
      if (nodeIds.includes(newNode.id)) {
        newNode.position.y = avgY;
      }
      return newNode;
    })
  );
}

export const invertSelection = () => {
  const { nodes, setNodes } = useGraphStore.getState();

  // Invert node selection
  setNodes(
    nodes.map(node => {
      const newNode = { ...node }
      newNode.selected = !newNode.selected;
      return newNode;
    })
  );
}