"use client";

import * as React from "react";
import { useState } from "react";
import Box from "@mui/material/Box";

import TaggerDocument from "./TaggerDocument";
import CaseHeaderBar from "./CaseHeaderBar";
import DocumentFooter from "./DocumentFooter";
import EntityDetailPanel from "./EntityDetailPanel";
import EntityListPanel from "./EntityListPanel";
import AddNodeDialog from "../graph/GraphDialogs/nodes/AddNodeDialog";
import useDocumentStore from "../../stores/tagDocument";
import { T, SCROLLBAR_STYLES } from "../../theme/designTokens";

/* ═══════════════════════════════════════════
   MAIN TAGGER COMPONENT (orchestrator)
═══════════════════════════════════════════ */
const Tagger = () => {
  const text = useDocumentStore((s) => s.text);
  const entities = useDocumentStore((s) => s.entities);
  const relationships = useDocumentStore((s) => s.relationships);
  const title = useDocumentStore((s) => s.title);
  const createdDate = useDocumentStore((s) => s.createdDate);
  const author = useDocumentStore((s) => s.author);

  const [addNodeOpen, setAddNodeOpen] = useState(false);
  const [markText, setMarkText] = useState("");
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [relToggle, setRelToggle] = useState({});
  const [hoveredRel, setHoveredRel] = useState(null);

  /* ─── helpers ─── */
  const scrollToMention = (entityId) => {
    const entity = entities.find((e) => e.id === entityId);
    if (!entity || !entity.properties) return;
    const firstMention = entity.properties.find((p) => p.key === "Tag Value");
    if (firstMention && firstMention.tagLocation) {
      const tagStart = firstMention.tagLocation[0];
      const mark = document.querySelector(
        `mark.documentTagger_${entityId}[data-start="${tagStart}"]`
      );
      if (mark) {
        mark.scrollIntoView({ behavior: "smooth", block: "center" });
        const originalBg = mark.style.background;
        mark.style.background = "rgba(74, 127, 212, 0.4)";
        setTimeout(() => {
          mark.style.background = originalBg;
        }, 800);
      }
    }
  };

  const handleRelClick = (rel) => {
    const isDestination = relToggle[rel.id] || false;
    const targetId = isDestination ? rel.source.id : rel.destination.id;
    scrollToMention(targetId);
    setRelToggle((prev) => ({ ...prev, [rel.id]: !isDestination }));
  };

  /* ─── build indexes ─── */
  const indexes = [];
  entities.forEach((node) => {
    (node.properties || [])
      .filter((p) => p.key === "Tag Value")
      .forEach((prop) => {
        (prop.tagLocation || []).forEach((tagStart) => {
          indexes.push({
            start: tagStart,
            end: tagStart + prop.value.length,
            phrase: prop.value,
            tagType: node.type,
            type: "mark",
            id: node.id,
          });
        });
      });
  });

  const selected = selectedEntity || entities[0] || null;

  return (
    <>
      <Box
        sx={{
          height: "calc(100vh - 64px)",
          marginTop: "64px",
          background: T.bg,
          color: T.text,
          display: "flex",
          flexDirection: "column",
          fontFamily: T.sans,
          "& *": { fontFamily: "inherit" },
        }}
      >
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "row",
            overflow: "hidden",
            minHeight: 0,
          }}
        >
          {/* ──── CENTER PANEL ──── */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
              overflow: "hidden",
            }}
          >
            <CaseHeaderBar
              title={title}
              author={author}
              createdDate={createdDate}
            />

            {/* Scrollable Document */}
            <Box
              sx={{
                flex: 1,
                overflowY: "auto",
                px: 1.5,
                py: 1,
                ...SCROLLBAR_STYLES,
              }}
            >
              <TaggerDocument
                text={text}
                indexes={indexes}
                hoveredRel={hoveredRel}
                setAddNodeOpen={setAddNodeOpen}
                setMarkText={setMarkText}
                onEntityClick={(id) => {
                  const ent = entities.find((e) => e.id === id);
                  if (ent) setSelectedEntity(ent);
                }}
              />
            </Box>

            <DocumentFooter author={author} createdDate={createdDate} />
          </Box>

          {/* ──── RIGHT SIDEBAR ──── */}
          <Box
            sx={{
              width: 480,
              minWidth: 480,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                mt: 1.5,
                mb: 0.75,
                mr: 1.5,
                ml: 0,
                border: `1px solid ${T.border}`,
                borderRadius: T.radius,
                background: T.surface,
              }}
            >
              <EntityDetailPanel
                entity={selected}
                relationships={relationships}
                onRelClick={handleRelClick}
                onRelHover={setHoveredRel}
              />

              <EntityListPanel
                entities={entities}
                relationships={relationships}
                onSelectEntity={setSelectedEntity}
                selectedId={selected?.id}
                onRelClick={handleRelClick}
                onRelHover={setHoveredRel}
              />
            </Box>
          </Box>
        </Box>
      </Box>

      <AddNodeDialog
        connectionOpen={addNodeOpen}
        setConnectionOpen={setAddNodeOpen}
        nodeCallback={() => alert()}
        nodeName={markText}
        tag
      />
    </>
  );
};

export default Tagger;