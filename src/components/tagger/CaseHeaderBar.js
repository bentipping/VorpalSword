import React from "react";
import Box from "@mui/material/Box";
import { Typography, Chip } from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import LockIcon from "@mui/icons-material/Lock";
import { T } from "../../theme/designTokens";

const CaseHeaderBar = ({ title, author, createdDate }) => (
    <Box
        sx={{
            mx: 1.5,
            mt: 1.5,
            mb: 0.75,
            px: 1.5,
            py: 1,
            border: `1px solid ${T.border}`,
            borderRadius: T.radius,
            background: T.surface,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
        }}
    >
        <Box>
            <Typography
                sx={{
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    color: T.text,
                    fontFamily: T.mono,
                    textTransform: "uppercase",
                }}
            >
                {(title || "Untitled Case").toUpperCase()}
            </Typography>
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
                        fontSize: 12,
                        fontFamily: T.mono,
                        color: T.textFaint,
                        fontWeight: 500,
                    }}
                >
                    WA-INT-23-0517
                </Typography>
                <Typography sx={{ fontSize: 12, color: T.textFaint }}>·</Typography>
                <Typography
                    sx={{
                        fontSize: 12,
                        color: T.accent,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        fontFamily: T.mono,
                    }}
                >
                    OPERATION CENTURION
                </Typography>
                <Typography sx={{ fontSize: 12, color: T.textFaint }}>·</Typography>
                <Typography
                    sx={{ fontSize: 12, color: T.textDim, fontFamily: T.mono }}
                >
                    {author || "CASE PRIMACY"}
                </Typography>
            </Box>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
            <Box
                component="button"
                sx={{
                    all: "unset",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    height: 22,
                    px: "8px",
                    fontSize: 10,
                    fontWeight: 700,
                    fontFamily: T.mono,
                    color: T.accent,
                    border: `1px solid ${T.accent}44`,
                    borderRadius: T.radius,
                    letterSpacing: "0.04em",
                    transition: "all 0.15s ease",
                    "&:hover": {
                        borderColor: T.accent,
                        background: T.accentDim,
                    },
                }}
            >
                <AutoAwesomeIcon sx={{ fontSize: 12 }} />
                ASK AI
            </Box>
            <Chip
                icon={<LockIcon sx={{ fontSize: 10 }} />}
                label="RESTRICTED"
                size="small"
                sx={{
                    height: 18,
                    fontSize: 9,
                    fontWeight: 800,
                    bgcolor: T.redDim,
                    color: T.red,
                    letterSpacing: "0.06em",
                    "& .MuiChip-icon": { color: T.red },
                    "& .MuiChip-label": { px: 0.5 },
                    border: "none",
                }}
            />
            <Typography
                sx={{
                    fontSize: 11,
                    color: T.textFaint,
                    fontFamily: T.mono,
                    fontWeight: 500,
                }}
            >
                {createdDate || "N/A"}
            </Typography>
        </Box>
    </Box>
);

export default CaseHeaderBar;
