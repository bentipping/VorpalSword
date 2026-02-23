import { calculateGridPositions } from "./GridLayout";
import { dagreLayout } from "./Hierarchy";
import { calculateColaPositions } from "./ForceLayout";



export const onGridLayoutRearrange = async (
  nodes,
  edges,
  setNodes,
  rfInstance
) => {
  
  const selected = nodes.filter(node => node.selected);
  const gridNodes =
    selected.length > 0 && selected.length !== nodes.length ? selected : nodes.filter(n => n.type == 'selectorNode');
  
  const layout = calculateGridPositions(
    gridNodes.map(node => {
      return { ...node, x: node.position.x, y: node.position.y };
    }),
    edges
  );

  setNodes(nds =>
    nds.map(node => {
      const tempNode = {...node}
      if (tempNode.id in layout) {
        tempNode.position.x = layout[tempNode.id].x;
        tempNode.position.y = layout[tempNode.id].y;
      }
      return tempNode;
    })
  );

  rfInstance?.fitView(); 
  return;
};

export const onForceLayoutRearrange = async (
  nodes,
  edges,
  setNodes,
  setResetFitView,
  forceFitView = true
) => {
  //Nodes, either selected if not all, if all add scaling to nodes
  const fixedNodes = nodes.filter(
    node => !node.selected || node.type != "selectorNode"
  );
  const oldNodes = JSON.parse(JSON.stringify(nodes));
  const layout = calculateColaPositions(
    nodes,
    edges,
    fixedNodes.length > 0 && fixedNodes.length !== nodes.length
      ? fixedNodes
      : []
  );

  let scale = 6;
  

  setNodes(nds =>
    nds.map(node => {
      const tempNode = {...node}
      if (tempNode.id in layout) {
        tempNode.position.x = layout[tempNode.id].x * scale;
        tempNode.position.y = layout[tempNode.id].y * scale;
      }
      return tempNode;
    })
  );
  reCentreGraph(oldNodes, nodes);
  
  setResetFitView(forceFitView);
  
  return;
};

export const onHierarchyRearrange = async (
  nodes,
  edges,
  setNodes,
  setResetFitView,
  forceFitView = false,
  direction
) => {
  
  const selectedNodes = nodes.filter(
    node => node.type == "selectorNode" && node.selected
  );
  
  const selectedNodeIds = selectedNodes.map(node => node.id);

  const directEdges = edges.filter(edge => {
    return (
      selectedNodeIds.includes(edge.source) ||
      selectedNodeIds.includes(edge.target)
    );
  });
  const newNodes = selectedNodes.length === 0 ? nodes.filter(n => n.type == 'selectorNode') : selectedNodes;
  const oldNodes = JSON.parse(JSON.stringify(newNodes));

  const newEdges = directEdges.length === 0 ? edges : directEdges;
  const layoutNodes = dagreLayout(newNodes, newEdges, [], direction);

  const centeredNodes = reCentreGraph(oldNodes, layoutNodes);
  // Nodes are changed in DagreLayout and applied below
  setNodes(nds =>
    nds.map(node => {
      const tempNode = {...node}
      if(centeredNodes.map(n => n.id).includes(node.id)){
        tempNode.position = centeredNodes.filter(n => n.id == node.id)[0].position;
      }
      return tempNode;
    })
  );
  
  if(forceFitView)setResetFitView(forceFitView);
  return;
};


export const reCentreGraph = (oldNodes, newNodes) => {
  const avgX = oldNodes.map(n => n.position.x).reduce((a,b)=>a+b) / oldNodes.length;
  const avgY = oldNodes.map(n => n.position.y).reduce((a,b)=>a+b) / oldNodes.length;

  const newAvgX = newNodes.map(n => n.position.x).reduce((a,b)=>a+b) / newNodes.length;
  const newAvgY = newNodes.map(n => n.position.y).reduce((a,b)=>a+b) / newNodes.length;

  const xDiff = avgX - newAvgX;
  const yDiff = avgY - newAvgY;

  return newNodes.map(n => {
    n.position.x += xDiff;
    n.position.y += yDiff;
    return n;
  })
}