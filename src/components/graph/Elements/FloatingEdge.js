import { useCallback } from "react";
import { useStore, getStraightPath } from "@xyflow/react";
import { getEdgeParams } from "../utils.js";
import { EdgeLabelRenderer } from "@xyflow/react";
import { DARK_MODE } from "../settings.js";

function FloatingEdge({ id, source, target, markerEnd, style, edge, label }) {
  const sourceNode = useStore(
    useCallback(store => store.nodeLookup.get(source), [source])
  );
  const targetNode = useStore(
    useCallback(store => store.nodeLookup.get(target), [target])
  );

  if (!sourceNode || !targetNode) {
    return null;
  }

  const { sx, sy, tx, ty, sourcePos, targetPos } = getEdgeParams(
    sourceNode,
    targetNode
  );

  const [edgePath, labelX, labelY] = getStraightPath({
    sourceX: sx,
    sourceY: sy,
    sourcePosition: sourcePos,
    targetPosition: targetPos,
    targetX: tx,
    targetY: ty
  });

  return (
    <>
      <path
        id={id}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            background: DARK_MODE ? "" : "white",
            padding: 2,
            borderRadius: 5,
            fontSize: 6,
            color: DARK_MODE ? "gold" : "black"
          }}
          className="nodrag nopan"
        >
          {label}
        </div>
      </EdgeLabelRenderer>
    </>
  );
}

export default FloatingEdge;
