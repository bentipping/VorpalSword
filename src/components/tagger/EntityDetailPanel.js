import React, { useState } from "react";
import Box from "@mui/material/Box";
import { Typography, IconButton, Chip, Avatar, Divider } from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";
import DescriptionIcon from "@mui/icons-material/Description";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { NodeIcon, nodeColors } from "../graph/Elements/NodeTypes";
import {
    T,
    SCROLLBAR_STYLES,
    SEGMENTED_CONTROL,
    SEGMENT_BTN,
    SEGMENT_BTN_ACTIVE,
} from "../../theme/designTokens";

/* ─── helpers ─── */
const getRisk = (entity) => {
    if (!entity || !entity.properties)
        return { label: "LOW", color: T.green, bg: T.greenDim };
    const refs = entity.properties
        .filter((p) => p.key === "Tag Value")
        .reduce((s, p) => s + (p.tagLocation?.length || 0), 0);
    if (refs >= 5) return { label: "HIGH", color: T.red, bg: T.redDim };
    if (refs >= 3) return { label: "MED", color: T.amber, bg: T.amberDim };
    return { label: "LOW", color: T.green, bg: T.greenDim };
};

const typeColor = (type) => nodeColors[type?.toUpperCase()] || T.textDim;

const SegBtn = ({ active, children, onClick }) => (
    <Box
        component="button"
        onClick={onClick}
        sx={{
            ...(active ? SEGMENT_BTN_ACTIVE : SEGMENT_BTN),
            "& svg": { fontSize: 13 },
        }}
    >
        {children}
    </Box>
);

const EntityDetailPanel = ({ entity, relationships, onRelClick, onRelHover }) => {
    const [tab, setTab] = useState(0);

    if (!entity) {
        return (
            <Box
                sx={{
                    p: 3,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    color: T.textFaint,
                }}
            >
                <Typography sx={{ fontSize: 12, fontFamily: T.mono }}>
                    Select an entity from the list below
                </Typography>
            </Box>
        );
    }

    const entityRels = (relationships || []).filter(
        (r) => r.source.id === entity.id || r.destination.id === entity.id
    );

    return (
        <>
            {/* Header */}
            <Box
                sx={{
                    px: 1.5,
                    py: 1,
                    borderBottom: `1px solid ${T.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <SecurityIcon sx={{ fontSize: 13, color: T.accent }} />
                    <Typography
                        sx={{
                            fontSize: 12,
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: T.textDim,
                            fontFamily: T.mono,
                        }}
                    >
                        KEY ENTITIES
                    </Typography>
                </Box>
            </Box>

            {/* Selected Entity Header */}
            <Box
                sx={{
                    p: 1.5,
                    borderBottom: `1px solid ${T.border}`,
                    background: T.surfaceAlt,
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Avatar
                        sx={{
                            width: 36,
                            height: 36,
                            bgcolor: `${typeColor(entity.type)}22`,
                            border: `1px solid ${typeColor(entity.type)}44`,
                        }}
                    >
                        <NodeIcon type={entity.type} size={10} background={false} />
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                            <Typography
                                sx={{
                                    fontSize: 18,
                                    fontWeight: 700,
                                    color: T.text,
                                    lineHeight: 1.2,
                                }}
                            >
                                {entity.label}
                            </Typography>
                            <IconButton
                                size="small"
                                onClick={() => alert(`Opening ${entity.label} page...`)}
                                sx={{
                                    color: T.textFaint,
                                    p: "2px",
                                    "&:hover": { color: T.accent },
                                }}
                            >
                                <OpenInNewIcon sx={{ fontSize: 14 }} />
                            </IconButton>
                        </Box>
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.75,
                                mt: 0.25,
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: 11,
                                    color: T.textFaint,
                                    textTransform: "uppercase",
                                    fontFamily: T.mono,
                                    fontWeight: 600,
                                }}
                            >
                                {entity.type}
                            </Typography>
                            <Typography sx={{ fontSize: 11, color: T.textFaint }}>•</Typography>
                            <Chip
                                label={getRisk(entity).label}
                                size="small"
                                sx={{
                                    height: 16,
                                    fontSize: 9,
                                    fontWeight: 800,
                                    bgcolor: getRisk(entity).bg,
                                    color: getRisk(entity).color,
                                    "& .MuiChip-label": { px: 0.5 },
                                }}
                            />
                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* Tabs */}
            <Box sx={{ px: 1.5, pt: 1, pb: 0.5 }}>
                <Box sx={SEGMENTED_CONTROL}>
                    <SegBtn active={tab === 0} onClick={() => setTab(0)}>
                        Properties
                    </SegBtn>
                    <SegBtn active={tab === 1} onClick={() => setTab(1)}>
                        Tags
                    </SegBtn>
                    <SegBtn active={tab === 2} onClick={() => setTab(2)}>
                        Relations
                    </SegBtn>
                </Box>
            </Box>

            {/* Tab Content */}
            <Box sx={{ flex: 1, overflowY: "auto", p: 0, ...SCROLLBAR_STYLES }}>
                {/* PROPERTIES */}
                {tab === 0 && (
                    <Box sx={{ p: 1.5 }}>
                        {(entity.properties || []).filter((p) => p.key !== "Tag Value")
                            .length > 0 ? (
                            (entity.properties || [])
                                .filter((p) => p.key !== "Tag Value")
                                .map((prop, idx) => (
                                    <Box key={idx} sx={{ mb: 1 }}>
                                        <Typography
                                            sx={{
                                                fontSize: 10,
                                                color: T.textFaint,
                                                fontFamily: T.mono,
                                                textTransform: "uppercase",
                                                letterSpacing: "0.06em",
                                                mb: 0.25,
                                                fontWeight: 600,
                                            }}
                                        >
                                            {prop.key}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                color: T.text,
                                                border: `1px solid ${T.border}`,
                                                borderRadius: T.radius,
                                                p: 0.75,
                                                bgcolor: T.surfaceAlt,
                                                fontFamily: T.mono,
                                                fontSize: 13,
                                            }}
                                        >
                                            {prop.value}
                                        </Typography>
                                    </Box>
                                ))
                        ) : (
                            <Typography
                                sx={{ fontSize: 12, color: T.textFaint, fontFamily: T.mono }}
                            >
                                No properties defined.
                            </Typography>
                        )}
                    </Box>
                )}

                {/* TAGS */}
                {tab === 1 && (
                    <Box sx={{ p: 0 }}>
                        {(entity.properties || []).filter((p) => p.key === "Tag Value")
                            .length > 0 ? (
                            (entity.properties || [])
                                .filter((p) => p.key === "Tag Value")
                                .map((prop, idx) => (
                                    <Box
                                        key={idx}
                                        onClick={() => {
                                            const tagStart = prop.tagLocation?.[0];
                                            if (tagStart == null) return;
                                            const mark = document.querySelector(
                                                `mark.documentTagger_${entity.id}[data-start="${tagStart}"]`
                                            );
                                            if (mark) {
                                                mark.scrollIntoView({
                                                    behavior: "smooth",
                                                    block: "center",
                                                });
                                                const bg = mark.style.background;
                                                mark.style.background = "rgba(74, 127, 212, 0.4)";
                                                setTimeout(() => {
                                                    mark.style.background = bg;
                                                }, 800);
                                            }
                                        }}
                                        sx={{
                                            p: 1.25,
                                            px: 1.5,
                                            borderBottom: `1px solid ${T.border}`,
                                            cursor: "pointer",
                                            "&:hover": { bgcolor: T.surfaceHover },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 0.75,
                                                mb: 0.25,
                                            }}
                                        >
                                            <DescriptionIcon
                                                sx={{ fontSize: 12, color: T.textFaint }}
                                            />
                                            <Typography
                                                sx={{
                                                    fontSize: 10,
                                                    color: T.textFaint,
                                                    fontFamily: T.mono,
                                                    fontWeight: 600,
                                                }}
                                            >
                                                MENTION {idx + 1}
                                            </Typography>
                                        </Box>
                                        <Typography
                                            sx={{
                                                fontSize: 14,
                                                color: T.text,
                                                fontStyle: "italic",
                                                lineHeight: 1.4,
                                            }}
                                        >
                                            &ldquo;{prop.value}&rdquo;
                                        </Typography>
                                    </Box>
                                ))
                        ) : (
                            <Box sx={{ p: 1.5 }}>
                                <Typography
                                    sx={{ fontSize: 12, color: T.textFaint, fontFamily: T.mono }}
                                >
                                    No text tags found.
                                </Typography>
                            </Box>
                        )}
                    </Box>
                )}

                {/* RELATIONS */}
                {tab === 2 && (
                    <Box sx={{ p: 0 }}>
                        {entityRels.length > 0 ? (
                            entityRels.map((rel, idx) => {
                                const isSource = rel.source.id === entity.id;
                                const other = isSource ? rel.destination : rel.source;
                                return (
                                    <Box
                                        key={idx}
                                        onClick={() => onRelClick?.(rel)}
                                        onMouseEnter={() => onRelHover?.(rel)}
                                        onMouseLeave={() => onRelHover?.(null)}
                                        sx={{
                                            p: 1,
                                            px: 1.5,
                                            borderBottom: `1px solid ${T.border}`,
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 0.75,
                                            cursor: "pointer",
                                            transition: "all 0.15s ease",
                                            "&:hover": { bgcolor: T.surfaceHover },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 20,
                                                height: 20,
                                                borderRadius: "50%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: 10,
                                                fontWeight: 700,
                                                bgcolor: T.surfaceAlt,
                                                color: T.textFaint,
                                                border: `1px solid ${T.border}`,
                                                flexShrink: 0,
                                            }}
                                        >
                                            {isSource ? "→" : "←"}
                                        </Box>
                                        <Box
                                            sx={{
                                                flex: 1,
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 0.75,
                                                minWidth: 0,
                                            }}
                                        >
                                            <Typography
                                                noWrap
                                                sx={{
                                                    fontSize: 13,
                                                    color: T.text,
                                                    fontWeight: 500,
                                                    flexShrink: 1,
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                }}
                                            >
                                                {other.label}
                                            </Typography>
                                            <Divider
                                                orientation="vertical"
                                                flexItem
                                                sx={{
                                                    height: 10,
                                                    my: "auto",
                                                    bgcolor: T.border,
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <Typography
                                                noWrap
                                                sx={{
                                                    fontSize: 10,
                                                    color: T.accent,
                                                    fontWeight: 800,
                                                    textTransform: "uppercase",
                                                    letterSpacing: "0.06em",
                                                    fontFamily: T.mono,
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {(rel.type || rel.label || "").replace(/_/g, " ")}
                                            </Typography>
                                        </Box>
                                    </Box>
                                );
                            })
                        ) : (
                            <Box sx={{ p: 1.5 }}>
                                <Typography
                                    sx={{ fontSize: 12, color: T.textFaint, fontFamily: T.mono }}
                                >
                                    No relationships.
                                </Typography>
                            </Box>
                        )}
                    </Box>
                )}
            </Box>
        </>
    );
};

export default EntityDetailPanel;
