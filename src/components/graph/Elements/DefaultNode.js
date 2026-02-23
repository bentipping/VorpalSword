import React, { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { DARK_MODE } from "../settings.js";
import Stack from "@mui/material/Stack";
import { NodeIcon } from "./NodeTypes";
import "../index.css";

export default function DefaultNode({ id, data, selected }){
  const textLength = data.name?.length ?? 8;
  const nodeSize = data.size?.length ?? 10;
  return (
    <div
      className="selectorNode"
      style={{
        fontSize: "10px",
        //borderRadius: "8px",
        borderColor: "transparent",
        //boxShadow: "0 0 0 1px #000",
        textAlign: "center",
        padding: "0px",
        paddingBottom: "0px",
        width: "41px",
        overflow: "visible",
        cursor:"context-menu"
      }}
      // elevation={20}
    >
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <Stack>
        <NodeIcon type={data.type} size={nodeSize} />
        <span
          style={{
            color: DARK_MODE ? "#279ad9" : "black",
            borderColor: DARK_MODE ? "#3f51b5" : "white",
            borderRadius: "5px",
            position: "absolute",
            top: `${50+(3*(nodeSize-10))}px`,
            padding: "2px",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: textLength > 25 ? "8px" : "13px",
            textAlign: "center",
            whiteSpace: "nowrap",
            fontWeight: DARK_MODE ? "bold" : "",
            overflow: selected ? "" : "hidden",
            textOverflow: selected ? "none" : "ellipsis",
            width: "200px"
          }}
        >
          {data.name}
        </span>
        {/*Top helper line*/}
        <span
          style={{
            width: "200vw",
            height: "1px",
            position: "absolute",
            top: "50%",
            left: "0%",
            transform: "translate(-50%, -50%)",
            border: "1px dotted red",
            zIndex: "-100",
            display: data.topHelper ? "block" : "none"
          }}
        />
        {/*Left helper line*/}
        <span
          style={{
            height: "200vw",
            width: "1px",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            border: "1px dotted red",
            zIndex: "-100",
            display: data.leftHelper ? "block" : "none"
          }}
        />
      </Stack>
    </div>
  );
};
