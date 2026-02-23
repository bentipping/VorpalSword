"use client";

import React, { useState, useRef } from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import TextFieldsSharpIcon from "@mui/icons-material/TextFieldsSharp";
import EditNoteSharpIcon from "@mui/icons-material/EditNoteSharp";
import PersonRemoveSharpIcon from "@mui/icons-material/PersonRemoveSharp";
import { NodeIcon } from "../graph/Elements/NodeTypes.js";
import { T } from "../../theme/designTokens";

const styles = {
  markupTitle: {
    color: T.textFaint,
    fontSize: "11px",
    marginLeft: "4px",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    fontWeight: 600,
    verticalAlign: "middle",
  },
  container: {
    textAlign: "left",
    color: T.text,
    background: T.surface,
    padding: "20px",
    borderRadius: T.radius,
    fontSize: "15px",
    fontFamily: T.sans,
    lineHeight: "1.7",
    height: "100%",
    overflowY: "auto",
    whiteSpace: "pre-wrap",
    border: `1px solid ${T.border}`,
  },
};

const TaggerDocument = ({
  indexes,
  text,
  hovered,
  hoveredRel,
  setAddNodeOpen,
  setMarkText,
  onEntityClick,
}) => {
  const [highlightedIndexes, setHighlightedIndexes] = useState(indexes);
  const [currentHighlighted, setCurrentHighlighted] = useState([-1, -1]);
  const containerRef = useRef(null);
  const [contextMenu, setContextMenu] = useState(null);

  const handleContextMenu = (event) => {
    event.preventDefault();
    const selected = event.target.outerText.trim();
    if (selected) setMarkText(selected);

    setContextMenu(
      contextMenu === null
        ? { mouseX: event.clientX + 2, mouseY: event.clientY - 6 }
        : null
    );
  };

  const handleClose = () => setContextMenu(null);

  const getSelectedTextIndex = () => {
    const container = containerRef.current;
    const selection = window.getSelection();

    var start = Math.min(selection.anchorOffset, selection.focusOffset);
    var end = Math.max(selection.anchorOffset, selection.focusOffset);
    var length = Math.abs(end - start);

    if (length === 0 || selection.toString().replace(/\n/g, "").length === 0)
      return;

    if (selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const preSelectionRange = range.cloneRange();
      preSelectionRange.selectNodeContents(container);
      preSelectionRange.setEnd(range.startContainer, range.startOffset);

      let index = preSelectionRange.toString().length;

      setHighlightedIndexes([
        ...highlightedIndexes,
        {
          start: index,
          end: index + length,
          phrase: text.slice(index, index + length),
          type: "selected",
        },
      ]);

      setCurrentHighlighted([index, index + length]);
    }
  };

  /* ========= SEGMENT BUILD ========= */

  const segments = [];
  let prevEnd = null;

  highlightedIndexes
    .sort((a, b) => a.start - b.start)
    .forEach((index) => {
      segments.push({
        start: prevEnd == null ? 0 : prevEnd,
        end: index.start,
        type: "text",
        text: text.slice(prevEnd, index.start),
      });

      segments.push({
        start: index.start,
        end: index.end,
        type: index.type || "mark",
        text: text.slice(index.start, index.end),
        tagType: index.tagType,
        id: index.id,
      });

      prevEnd = index.end;
    });

  segments.push({
    start: prevEnd,
    end: text.length,
    type: "text",
    text: text.slice(prevEnd),
  });

  const addtag = (start, end, type) => {
    setHighlightedIndexes([
      ...highlightedIndexes,
      {
        start,
        end,
        phrase: text.slice(start, end),
        tagType: type,
        type: "mark",
      },
    ]);
  };

  return (
    <>
      <style>{`
        #documentTagger::-webkit-scrollbar { width: 6px; height: 6px; }
        #documentTagger::-webkit-scrollbar-track { background: transparent; }
        #documentTagger::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 3px; }
        #documentTagger::-webkit-scrollbar-thumb:hover { background: ${T.textDim}; }
        #documentTagger::-webkit-scrollbar-corner { background: transparent; }
      `}</style>
      <div
        ref={containerRef}
        id="documentTagger"
        style={styles.container}
        onMouseUp={getSelectedTextIndex}
        onMouseDown={(e) => {
          if (e.target.draggable) return;

          if (e.button === 0)
            setHighlightedIndexes([
              ...highlightedIndexes.filter((a) => a.type !== "selected"),
            ]);
        }}
      >
        {segments.map((segment) => {
          /* ===== TEMP SELECTION ===== */
          if (segment.type === "selected") {
            return (
              <span
                key={segment.start + "_" + segment.end}
                onContextMenu={handleContextMenu}
                draggable="true"
                onDragStart={(e) => {
                  e.dataTransfer.dropEffect = "copy";
                  const data = { type: "property", segment: segment };
                  e.dataTransfer.setData("data", JSON.stringify(data));
                }}
                style={{
                  background: T.accentDim,
                  borderBottom: `1px solid ${T.accent}`,
                  padding: "1px 3px",
                  cursor: "context-menu",
                  fontFamily: T.mono,
                  fontSize: "15px",
                }}
              >
                {segment.text}
              </span>
            );
          }

          {
            /* ===== PERMANENT MARK ===== */
          }
          if (segment.type === "mark") {
            const isRelHighlight =
              hoveredRel &&
              (segment.id == hoveredRel.source?.id ||
                segment.id == hoveredRel.destination?.id);

            return (
              <mark
                key={segment.start + "_" + segment.text}
                onContextMenu={handleContextMenu}
                draggable="true"
                onMouseEnter={() => {
                  Array.from(
                    document.getElementsByClassName(`entities_${segment.id}`)
                  ).forEach((elem) => {
                    elem.classList.add("nodeHovered");
                  });
                  containerRef.current
                    ?.querySelectorAll(`mark.documentTagger_${segment.id}`)
                    .forEach((elem) => {
                      elem.style.background = "rgba(76,123,217,0.25)";
                    });
                }}
                onMouseLeave={() => {
                  Array.from(
                    document.getElementsByClassName(`entities_${segment.id}`)
                  ).forEach((elem) => {
                    elem.classList.remove("nodeHovered");
                  });
                  containerRef.current
                    ?.querySelectorAll(`mark.documentTagger_${segment.id}`)
                    .forEach((elem) => {
                      elem.style.background = isRelHighlight
                        ? "rgba(76,123,217,0.4)"
                        : T.accentDim;
                    });
                }}
                onClick={() => {
                  if (onEntityClick) onEntityClick(segment.id);
                  document
                    .getElementsByClassName("entities_" + segment.id)
                    .item(0)
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                }}
                style={{
                  background: isRelHighlight
                    ? "rgba(76, 123, 217, 0.6)"
                    : T.accentDim,
                  borderBottom: `1px solid ${T.accent}`,
                  padding: "1px 3px",
                  fontFamily: T.mono,
                  fontSize: "15px",
                  cursor: "pointer",
                  transition: "background 0.15s ease",
                  outline: isRelHighlight
                    ? `1px solid ${T.accent}`
                    : "none",
                  borderRadius: isRelHighlight ? "2px" : "0px",
                }}
                className={`documentTagger_${segment.id} documentMark`}
                data-start={segment.start}
              >
                {segment.text}
                <span style={styles.markupTitle}>
                  <NodeIcon
                    background={false}
                    type={segment.tagType}
                    size={7}
                  />
                </span>
              </mark>
            );
          }

          return segment.text;
        })}

        {/* ===== CONTEXT MENU ===== */}
        <Menu
          open={contextMenu !== null}
          onClose={handleClose}
          anchorReference="anchorPosition"
          anchorPosition={
            contextMenu !== null
              ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
              : undefined
          }
          PaperProps={{
            sx: {
              backgroundColor: T.surface,
              color: T.text,
              border: `1px solid ${T.border}`,
              borderRadius: T.radius,
              boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
            },
          }}
        >
          <MenuItem
            onClick={() => {
              setAddNodeOpen(true);
              handleClose();
            }}
          >
            <ListItemIcon>
              <PermIdentityIcon sx={{ color: T.accent }} />
            </ListItemIcon>
            <ListItemText
              primary="Add Entity"
              primaryTypographyProps={{ fontSize: "13px", fontFamily: T.sans }}
            />
          </MenuItem>

          <MenuItem
            onClick={() => {
              addtag(...currentHighlighted, "PROPERTY");
              handleClose();
            }}
          >
            <ListItemIcon>
              <TextFieldsSharpIcon sx={{ color: T.accent }} />
            </ListItemIcon>
            <ListItemText
              primary="Add Property"
              primaryTypographyProps={{ fontSize: "13px", fontFamily: T.sans }}
            />
          </MenuItem>

          <MenuItem onClick={handleClose}>
            <ListItemIcon>
              <EditNoteSharpIcon sx={{ color: T.textDim }} />
            </ListItemIcon>
            <ListItemText
              primary="Edit"
              primaryTypographyProps={{ fontSize: "13px", fontFamily: T.sans }}
            />
          </MenuItem>

          <MenuItem onClick={handleClose}>
            <ListItemIcon>
              <PersonRemoveSharpIcon sx={{ color: T.textDim }} />
            </ListItemIcon>
            <ListItemText
              primary="Remove"
              primaryTypographyProps={{ fontSize: "13px", fontFamily: T.sans }}
            />
          </MenuItem>
        </Menu>
      </div>
    </>
  );
};

export default TaggerDocument;