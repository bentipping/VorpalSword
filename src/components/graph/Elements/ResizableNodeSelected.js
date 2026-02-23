import { memo, useCallback, useState } from "react";
import { NodeToolbar, NodeResizer, Handle, Position } from "@xyflow/react";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import TextIncreaseIcon from "@mui/icons-material/TextIncrease";
import TextDecreaseIcon from "@mui/icons-material/TextDecrease";
import OpenWithIcon from "@mui/icons-material/OpenWith";
import { rgbToHex, hexToRgb } from "../utils.js";
import { DARK_MODE } from "../settings.js";

const ResizableNodeSelected = ({ id, data, selected, width, height }) => {
  const [fontSize, setFontSize] = useState(data.style.fontSize);
  const [nodeHover, setNodeHover] = useState(false);

  const fontSizes = [
    "6", "8", "10", "12", "14", "16",
    "20", "28", "32", "40", "50",
    "64", "80", "100", "124"
  ];

  const onConnect = (params) => console.log("handle onConnect", params);

  const onChange = useCallback(
    (evt) => {
      data.label = evt.target.value;
    },
    [data]
  );

  const onColorChange = useCallback(
    (evt) => {
      data.style.background = hexToRgb(evt.target.value, 0.2);
    },
    [data]
  );

  const decreaseFont = (e) => {
    e.stopPropagation();
    let fontIndex = fontSizes.indexOf(fontSize);
    if (fontIndex > 0) {
      fontIndex -= 1;
      setFontSize(fontSizes[fontIndex]);
      data.style.fontSize = fontSizes[fontIndex];
    }
  };

  const increaseFont = (e) => {
    e.stopPropagation();
    let fontIndex = fontSizes.indexOf(fontSize);
    if (fontIndex < fontSizes.length - 1) {
      fontIndex += 1;
      setFontSize(fontSizes[fontIndex]);
      data.style.fontSize = fontSizes[fontIndex];
    }
  };

  return (
    <div
      style={{
        ...data.style,
        border: nodeHover ? "2px solid #FFCC18" : "1px solid grey",
        textAlign: "center",
        width: width,           // ✅ sync with NodeResizer
        height: height,         // ✅ sync with NodeResizer
        zIndex: 0,
        padding: 0,
        position: "relative",
        boxSizing: "border-box",
        overflow: "hidden",     // prevents text overflow on resize
      }}
      onMouseOver={() => setNodeHover(true)}
      onMouseOut={() => setNodeHover(false)}
      onWheelCapture={(e) => e.stopPropagation()}
      onPointerDownCapture={(e) => e.stopPropagation()}
    >
      {/* Toolbar */}
      <NodeToolbar isVisible={selected} position="top">
        <Card
          style={{
            borderRadius: "5%",
            width: "auto",
            zIndex: 10000,
          }}
          elevated={20}
        >
          <Stack
            direction="row"
            spacing={1}
            divider={<Divider orientation="vertical" flexItem />}
            style={{
              height: "100%",
              backgroundColor: "darkgrey",
              alignItems: "center",
            }}
          >
            <span onPointerDown={(e) => e.stopPropagation()}>
              <input
                type="color"
                value={rgbToHex(data.style.background)}
                onInput={onColorChange}
                style={{ width: "50px", height: "50px" }}
              />
            </span>

            <IconButton
              aria-label="decrease font size"
              color="success"
              onClick={decreaseFont}
              style={{ padding: "10px" }}
            >
              <TextDecreaseIcon fontSize="small" />
            </IconButton>

            <IconButton
              aria-label="increase font size"
              color="success"
              onClick={increaseFont}
              style={{ padding: "10px" }}
            >
              <TextIncreaseIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Card>
      </NodeToolbar>

      {/* Node Resizer */}
      <NodeResizer
        color="rgba(0, 255, 0, 0.2)"
        isVisible={selected}
        minWidth={100}
        minHeight={30}
      />

      {/* Hover Handles */}
      {nodeHover && (
        <>
          <Handle
            type="target"
            position={Position.Left}
            onConnect={onConnect}
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 10,
              width: 16,
              height: 16,
              background: "rgba(255, 204, 24, 0.8)",
              borderRadius: "50%",
              cursor: "grab",
            }}
          />
          <Handle
            type="source"
            position={Position.Right}
            style={{
              position: "absolute",
              right: 4,
              top: "50%",
              transform: "translate(50%, -50%)",
              zIndex: 10,
              width: 20,
              height: 20,
              background: "rgba(255, 204, 24, 0.8)",
              borderRadius: "50%",
              cursor: "grab",
            }}
          />
          <div
            className="drag-handle__custom"
            style={{
              position: "absolute",
              right: 15,
              top: 4,
              cursor: "grab",
              zIndex: 20,
            }}
          >
            <OpenWithIcon fontSize="small" />
          </div>
        </>
      )}

      {/* Textarea */}
      <textarea
        defaultValue={data.label}
        onInput={onChange}
        style={{
          width: "100%",
          height: "100%",   // ✅ now expands with node
          color: DARK_MODE ? "white" : "black",
          textAlign: "center",
          border: "0px",
          outline: "none",
          backgroundColor: "transparent",
          resize: "none",
          fontSize: `${fontSize}px`,
          fontFamily: "Arial",
          opacity: "100%",
          cursor: "text",
          boxSizing: "border-box",
        }}
        onPointerDown={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
      />
    </div>
  );
};

export default memo(ResizableNodeSelected);
