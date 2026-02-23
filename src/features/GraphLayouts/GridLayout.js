export const calculateGridPositions = (nodes, edges, fixedNodes = []) => {
  const positions = {};
  const newNodes = nodes.filter(node => !fixedNodes.includes(node.id));
  const nodesPerRow = Math.ceil(Math.sqrt(newNodes.length));
  const X = newNodes.map(node => node.position.x ?? 0);
  const Y = newNodes.map(node => node.position.y ?? 0);
  const minX = Math.min(...X);
  const maxX = Math.max(...X);
  const minY = Math.min(...Y);
  const maxY = Math.max(...Y);
  const xCentre = minX + ((maxX - minX) +1) / 2;
  const yCentre = minY + ((maxY - minY) +1) / 2;

  newNodes.forEach((node, i) => {
    positions[node.id] = {
      x: xCentre + 1 + (i % nodesPerRow) * 100,
      y: yCentre + 1 + Math.floor(i / nodesPerRow) * 100
    };
  });
  return positions;
};
