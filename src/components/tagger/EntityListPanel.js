import React, { useState } from "react";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import EntityTable from "./taggerLists/EntityTable";
import {
    T,
    SCROLLBAR_STYLES,
    SEGMENTED_CONTROL,
    SEGMENT_BTN,
    SEGMENT_BTN_ACTIVE,
} from "../../theme/designTokens";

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

const EntityListPanel = ({
    entities,
    relationships,
    onSelectEntity,
    selectedId,
    onRelClick,
    onRelHover,
}) => {
    const [listTab, setListTab] = useState(0);
    const [searchText, setSearchText] = useState("");

    const filteredEntities = entities.filter(
        (e) =>
            (e.label || "").toLowerCase().includes(searchText.toLowerCase()) ||
            (e.type || "").toLowerCase().includes(searchText.toLowerCase())
    );

    const filteredRels = relationships.filter(
        (r) =>
            (r.label || "").toLowerCase().includes(searchText.toLowerCase()) ||
            (r.source?.label || "").toLowerCase().includes(searchText.toLowerCase()) ||
            (r.destination?.label || "")
                .toLowerCase()
                .includes(searchText.toLowerCase())
    );

    return (
        <Box
            sx={{
                flex: 2,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                borderTop: `1px solid ${T.border}`,
            }}
        >
            {/* Search Bar */}
            <Box sx={{ p: 1.5, pb: 0.75 }}>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        bgcolor: T.surfaceInset,
                        borderRadius: T.radius,
                        px: 1,
                        py: 0.25,
                        border: `1px solid ${T.border}`,
                    }}
                >
                    <SearchIcon sx={{ fontSize: 14, color: T.textFaint, mr: 0.75 }} />
                    <input
                        type="text"
                        placeholder="Search entities & relationships..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        style={{
                            background: "transparent",
                            border: "none",
                            outline: "none",
                            color: T.text,
                            fontSize: "13px",
                            fontFamily: T.mono,
                            flex: 1,
                            padding: "4px 0",
                        }}
                    />
                </Box>
            </Box>

            {/* Tabs */}
            <Box sx={{ px: 1.5, mb: 0.5 }}>
                <Box sx={SEGMENTED_CONTROL}>
                    <SegBtn active={listTab === 0} onClick={() => setListTab(0)}>
                        Entities ({entities.length})
                    </SegBtn>
                    <SegBtn active={listTab === 1} onClick={() => setListTab(1)}>
                        Relations ({relationships.length})
                    </SegBtn>
                </Box>
            </Box>

            {/* Content */}
            <Box sx={{ flex: 1, overflowY: "auto", ...SCROLLBAR_STYLES }}>
                {listTab === 0 && (
                    <Box sx={{ flex: 1, overflow: "hidden" }}>
                        <EntityTable
                            entities={filteredEntities}
                            onSelect={onSelectEntity}
                            selectedId={selectedId}
                        />
                    </Box>
                )}

                {listTab === 1 && (
                    <Box>
                        {filteredRels
                            .sort((a, b) => (a.label || "").localeCompare(b.label || ""))
                            .map((rel, idx) => (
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
                                        gap: 1,
                                        cursor: "pointer",
                                        transition: "all 0.15s ease",
                                        "&:hover": { bgcolor: T.surfaceHover },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            flex: 1,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            gap: 0.75,
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: 12,
                                                fontWeight: 600,
                                                color: T.text,
                                                flex: 1,
                                                textAlign: "right",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {rel.source.label}
                                        </Typography>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                flexDirection: "column",
                                                alignItems: "center",
                                                minWidth: 70,
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontSize: 9,
                                                    color: T.accent,
                                                    fontWeight: 800,
                                                    textTransform: "uppercase",
                                                    letterSpacing: "0.06em",
                                                    fontFamily: T.mono,
                                                }}
                                            >
                                                {(rel.type || rel.label || "").replace(/_/g, " ")}
                                            </Typography>
                                            <Box
                                                sx={{
                                                    width: "100%",
                                                    height: "1px",
                                                    bgcolor: T.accent,
                                                    position: "relative",
                                                    my: 0.25,
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        position: "absolute",
                                                        right: -2,
                                                        top: -2,
                                                        width: 0,
                                                        height: 0,
                                                        borderTop: "2.5px solid transparent",
                                                        borderBottom: "2.5px solid transparent",
                                                        borderLeft: `4px solid ${T.accent}`,
                                                    }}
                                                />
                                            </Box>
                                        </Box>
                                        <Typography
                                            sx={{
                                                fontSize: 12,
                                                fontWeight: 600,
                                                color: T.text,
                                                flex: 1,
                                                textAlign: "left",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {rel.destination.label}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        {filteredRels.length === 0 && (
                            <Typography
                                sx={{
                                    p: 1.5,
                                    fontSize: 12,
                                    color: T.textFaint,
                                    fontFamily: T.mono,
                                    textAlign: "center",
                                }}
                            >
                                No relationships found.
                            </Typography>
                        )}
                    </Box>
                )}
            </Box>
        </Box>
    );
};

export default EntityListPanel;
