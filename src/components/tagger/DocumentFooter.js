import React, { useState } from "react";
import Box from "@mui/material/Box";
import { Typography, Avatar, Chip } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import HistoryToggleOffIcon from "@mui/icons-material/HistoryToggleOff";
import EditIcon from "@mui/icons-material/Edit";
import NoteAddIcon from "@mui/icons-material/NoteAdd";
import VisibilityIcon from "@mui/icons-material/Visibility";
import LinkIcon from "@mui/icons-material/Link";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import {
    T,
    SCROLLBAR_STYLES,
    SEGMENTED_CONTROL,
    SEGMENT_BTN,
    SEGMENT_BTN_ACTIVE,
} from "../../theme/designTokens";

const SegBtn = ({ active, children, onClick, icon }) => (
    <Box
        component="button"
        onClick={onClick}
        sx={{
            ...(active ? SEGMENT_BTN_ACTIVE : SEGMENT_BTN),
            "& svg": { fontSize: 13 },
        }}
    >
        {icon}
        {children}
    </Box>
);

const DocumentFooter = ({ author, createdDate }) => {
    const [propsTab, setPropsTab] = useState(0);
    const [footerExpanded, setFooterExpanded] = useState(false);

    return (
        <Box
            sx={{
                height: !footerExpanded ? 34 : 300,
                transition: "height 0.2s ease",
                border: `1px solid ${T.border}`,
                borderRadius: T.radius,
                background: T.surface,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                flexShrink: 0,
                mx: 1.5,
                mb: 1,
            }}
        >
            {/* Header / Toggle */}
            <Box
                onClick={() => setFooterExpanded(!footerExpanded)}
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 1.5,
                    borderBottom: footerExpanded ? `1px solid ${T.border}` : "none",
                    cursor: "pointer",
                    background: T.surfaceAlt,
                    minHeight: 34,
                    "&:hover": { background: T.surfaceHover },
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <InfoIcon sx={{ fontSize: 13, color: T.accent }} />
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
                        Document Properties
                    </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                        sx={{
                            ...SEGMENTED_CONTROL,
                            border: "none",
                            bgcolor: "transparent",
                        }}
                    >
                        <SegBtn
                            active={propsTab === 0}
                            onClick={(e) => {
                                e.stopPropagation();
                                setPropsTab(0);
                                setFooterExpanded(true);
                            }}
                            icon={<InfoIcon />}
                        >
                            Props
                        </SegBtn>
                        <SegBtn
                            active={propsTab === 1}
                            onClick={(e) => {
                                e.stopPropagation();
                                setPropsTab(1);
                                setFooterExpanded(true);
                            }}
                            icon={<ChatBubbleOutlineIcon />}
                        >
                            Notes
                        </SegBtn>
                        <SegBtn
                            active={propsTab === 2}
                            onClick={(e) => {
                                e.stopPropagation();
                                setPropsTab(2);
                                setFooterExpanded(true);
                            }}
                            icon={<HistoryToggleOffIcon />}
                        >
                            Audit
                        </SegBtn>
                    </Box>
                    {footerExpanded ? (
                        <ExpandMoreIcon sx={{ fontSize: 14, color: T.textFaint }} />
                    ) : (
                        <ExpandLessIcon sx={{ fontSize: 14, color: T.textFaint }} />
                    )}
                </Box>
            </Box>

            {/* Content Area */}
            <Box
                sx={{
                    flex: 1,
                    overflowY: "auto",
                    p: 0,
                    display: !footerExpanded ? "none" : "block",
                    ...SCROLLBAR_STYLES,
                }}
            >
                {/* PROPERTIES TAB */}
                {propsTab === 0 && (
                    <Box
                        sx={{
                            p: 1.5,
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr 1fr",
                            gap: 1.5,
                        }}
                    >
                        {[
                            {
                                label: "Created By",
                                value: author || "Officer B. Miller",
                                avatar: true,
                            },
                            {
                                label: "Date Created",
                                value: createdDate || "2023-10-27 08:42:11",
                                mono: true,
                            },
                            {
                                label: "Classification",
                                chip: "OFFICIAL: SENSITIVE",
                                chipColor: T.amber,
                                chipBg: T.amberDim,
                            },
                            {
                                label: "Last Modified",
                                value: "2023-10-28 14:20:05",
                                mono: true,
                            },
                            {
                                label: "Origin",
                                value: "Internal Report / WAPOL",
                            },
                            {
                                label: "Status",
                                value: "● Active Investigation",
                                valueColor: T.green,
                            },
                        ].map((item, idx) => (
                            <Box key={idx}>
                                <Typography
                                    sx={{
                                        fontSize: 10,
                                        color: T.textFaint,
                                        textTransform: "uppercase",
                                        letterSpacing: "0.08em",
                                        mb: 0.25,
                                        fontFamily: T.mono,
                                        fontWeight: 600,
                                    }}
                                >
                                    {item.label}
                                </Typography>
                                {item.avatar ? (
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 0.75,
                                        }}
                                    >
                                        <Avatar
                                            sx={{
                                                width: 18,
                                                height: 18,
                                                fontSize: 9,
                                                bgcolor: T.accent,
                                            }}
                                        >
                                            B
                                        </Avatar>
                                        <Typography sx={{ fontSize: 13, color: T.text }}>
                                            {item.value}
                                        </Typography>
                                    </Box>
                                ) : item.chip ? (
                                    <Chip
                                        label={item.chip}
                                        size="small"
                                        sx={{
                                            height: 18,
                                            fontSize: 9,
                                            fontWeight: 800,
                                            bgcolor: item.chipBg,
                                            color: item.chipColor,
                                            border: `1px solid ${item.chipColor}44`,
                                            "& .MuiChip-label": { px: 0.5 },
                                        }}
                                    />
                                ) : (
                                    <Typography
                                        sx={{
                                            fontSize: 13,
                                            color: item.valueColor || T.text,
                                            fontFamily: item.mono ? T.mono : T.sans,
                                            fontWeight: item.mono ? 500 : 400,
                                        }}
                                    >
                                        {item.value}
                                    </Typography>
                                )}
                            </Box>
                        ))}
                    </Box>
                )}

                {/* COMMENTS TAB */}
                {propsTab === 1 && (
                    <Box sx={{ p: 1.5 }}>
                        {[
                            {
                                name: "Sgt. Sarah Jenkins",
                                initial: "S",
                                color: T.purple,
                                time: "10:42 AM",
                                msg: "Please verify the connection between 'The Driver' and the offshore accounts. The dates don't align with the transaction logs.",
                            },
                            {
                                name: "Det. Ben Miller",
                                initial: "B",
                                color: T.accent,
                                time: "11:15 AM",
                                msg: "Noted. I'll cross-reference with the bank statements from seized evidence E-04.",
                            },
                        ].map((c, idx) => (
                            <Box key={idx} sx={{ mb: 1.5, display: "flex", gap: 1 }}>
                                <Avatar
                                    sx={{
                                        width: 22,
                                        height: 22,
                                        bgcolor: c.color,
                                        fontSize: 10,
                                    }}
                                >
                                    {c.initial}
                                </Avatar>
                                <Box>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "baseline",
                                            gap: 0.75,
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: 12,
                                                fontWeight: 700,
                                                color: T.text,
                                            }}
                                        >
                                            {c.name}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontSize: 11,
                                                color: T.textFaint,
                                                fontFamily: T.mono,
                                            }}
                                        >
                                            {c.time}
                                        </Typography>
                                    </Box>
                                    <Typography
                                        sx={{
                                            fontSize: 13,
                                            color: T.textDim,
                                            mt: 0.25,
                                            lineHeight: 1.5,
                                        }}
                                    >
                                        {c.msg}
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                        <Box
                            sx={{
                                display: "flex",
                                gap: 0.75,
                                mt: 2,
                                pt: 1.5,
                                borderTop: `1px solid ${T.border}`,
                            }}
                        >
                            <input
                                type="text"
                                placeholder="Add a comment..."
                                style={{
                                    flex: 1,
                                    background: T.bg,
                                    border: `1px solid ${T.border}`,
                                    color: T.text,
                                    padding: "6px 10px",
                                    borderRadius: T.radius,
                                    fontSize: "13px",
                                    fontFamily: T.sans,
                                    outline: "none",
                                }}
                            />
                            <Box
                                sx={{
                                    px: 1.5,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    bgcolor: T.accent,
                                    color: "#fff",
                                    fontSize: 10,
                                    fontWeight: 700,
                                    fontFamily: T.mono,
                                    borderRadius: T.radius,
                                    cursor: "pointer",
                                    letterSpacing: "0.04em",
                                }}
                            >
                                POST
                            </Box>
                        </Box>
                    </Box>
                )}

                {/* AUDIT TAB */}
                {propsTab === 2 && (
                    <Box sx={{ p: 0 }}>
                        {[
                            {
                                action: "Document Viewed",
                                user: "Det. Ben Miller",
                                time: "Just now",
                                icon: <VisibilityIcon sx={{ fontSize: 12 }} />,
                            },
                            {
                                action: "Entity Tagged",
                                detail: "Added 'John Doe' (Person)",
                                user: "Auto-Tagger",
                                time: "2 mins ago",
                                icon: <LinkIcon sx={{ fontSize: 12 }} />,
                            },
                            {
                                action: "Document Modified",
                                user: "Admin",
                                time: "Yesterday, 14:20",
                                icon: <EditIcon sx={{ fontSize: 12 }} />,
                            },
                            {
                                action: "Document Created",
                                user: "System Import",
                                time: "2023-10-27 08:42",
                                icon: <NoteAddIcon sx={{ fontSize: 12 }} />,
                            },
                        ].map((item, idx) => (
                            <Box
                                key={idx}
                                sx={{
                                    display: "flex",
                                    gap: 1.5,
                                    p: 1,
                                    px: 1.5,
                                    borderBottom: `1px solid ${T.border}`,
                                    "&:hover": { bgcolor: T.surfaceHover },
                                }}
                            >
                                <Box sx={{ color: T.textFaint, mt: 0.25 }}>{item.icon}</Box>
                                <Box sx={{ flex: 1 }}>
                                    <Typography
                                        sx={{
                                            fontSize: 13,
                                            color: T.text,
                                            fontWeight: 500,
                                        }}
                                    >
                                        {item.action}
                                    </Typography>
                                    {item.detail && (
                                        <Typography
                                            sx={{
                                                fontSize: 12,
                                                color: T.textDim,
                                            }}
                                        >
                                            {item.detail}
                                        </Typography>
                                    )}
                                    <Box
                                        sx={{
                                            display: "flex",
                                            gap: 0.75,
                                            mt: 0.25,
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: 10,
                                                color: T.accent,
                                                fontFamily: T.mono,
                                            }}
                                        >
                                            {item.user}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontSize: 10,
                                                color: T.textFaint,
                                            }}
                                        >
                                            •
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontSize: 10,
                                                color: T.textFaint,
                                                fontFamily: T.mono,
                                            }}
                                        >
                                            {item.time}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                )}
            </Box>
        </Box>
    );
};

export default DocumentFooter;
