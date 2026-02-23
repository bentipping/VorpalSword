import ResizableNodeSelected from "./Elements/ResizableNodeSelected";
import FloatingEdge from "./Elements/FloatingEdge";
import DefaultNode from "./Elements/DefaultNode";

export const defaultTextBoxHeight = 200;
export const defaultTextBoxWidth = 200;
export const DARK_MODE = true;

export const defaultEdgeOptions = {
  markerEnd: { type: "arrow" },
  // label: "COMMUNICATES USING",
  type: "floating",
  labelBgStyle: { color: "#fff", fillOpacity: 0.7 }
};

export const nodeTypes = {
  selectorNode: DefaultNode,
  ResizableNodeSelected: ResizableNodeSelected
};

export const edgeTypes = {
  floating: FloatingEdge
};
