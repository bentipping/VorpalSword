import forceAtlas2 from "graphology-layout-forceatlas2";
import noverlap from "graphology-layout-noverlap";
import Graph from "graphology";
import random from "graphology-layout/random";
import { calculateGridPositions } from "./GridLayout.js";

export function calculateColaPositions(nodes, edges, fixedNodes = []) {
  const graph = new Graph();
  const nodesWithEdges = [];
  nodes.forEach(node => {
    graph.addNode(node.id, {
      ...node,
      x: node.position?.x || 0,
      y: node.position?.y || 0
    });
  });
  edges.forEach(edge => {
    const sourceExists = nodes.find(n => n.id === edge.source);
    const targetExists = nodes.find(n => n.id === edge.target);

    if (sourceExists && targetExists) {
      // Check for existing edge
      const existing = edges.some(
        e => e.source === edge.source && e.target === edge.target
      );

      if (!existing) {
        graph.addEdge(edge.source, edge.target);
        nodesWithEdges.push(edge.source, edge.target);
      } else {
        console.warn("Edge already exists:", edge);
      }
    } else {
      console.warn("Skipping edge, node missing:", edge);
    }
  });

  const nodeIds = nodes.map(node => node.id);
  const pendants = nodeIds.filter(n => !nodesWithEdges.includes(n));

  if (fixedNodes.length === 0) random.assign(graph);

  const sensibleSettings = forceAtlas2.inferSettings(graph);
  sensibleSettings.scalingRatio = 10;
  const positions = forceAtlas2(graph, {
    iterations: 100,
    settings: sensibleSettings,
  });

  const nonoverlapPositions = noverlap(graph, {
    inputReducer: (key, attr) => ({
      x: positions[key].x,
      y: positions[key].y,
      size: 10
    }),
    outputReducer: (key, pos) => ({ x: pos.x, y: pos.y })
  });

  const coords = Object.keys(nonoverlapPositions).map(
    key => nonoverlapPositions[key]
  );
  const minX = Math.min(...coords.map(node => node.x));
  const maxX = Math.max(...coords.map(node => node.x));
  const xCentre = minX + (maxX - minX) / 2;

  const minY = Math.min(...coords.map(node => node.y));
  const maxY = Math.max(...coords.map(node => node.y));
  const yCentre = minY + (maxY - minY) / 2;

  /*const grid = calculateGridPositions(pendants, {
    x: minX,
    y: yCentre
  });*/
  const grid = {}

  // Assign pendants a grid layout

  let output = Object.assign({}, nonoverlapPositions, grid);

  // Change the fixed nodes to original
  fixedNodes.forEach(node => {
    if (node.id in output) {
      delete output[node.id];
    }
  });
  return output;
}
