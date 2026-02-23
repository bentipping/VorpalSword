import * as React from "react";
import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Avatar,
    Chip,
    IconButton,
    Typography,
    Menu,
    MenuItem,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import LinkIcon from "@mui/icons-material/Link";
import EditIcon from "@mui/icons-material/Edit";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { NodeIcon, nodeColors } from "../../graph/Elements/NodeTypes";
import { T, SCROLLBAR_STYLES } from "../../../theme/designTokens";

const getRiskLevel = (entity) => {
    const refCount = entity.properties
        .filter((p) => p.key === "Tag Value")
        .reduce((sum, prop) => sum + (prop.tagLocation?.length || 0), 0);

    if (refCount >= 5) return { label: "HIGH", color: T.red, bg: T.redDim };
    if (refCount >= 3) return { label: "MED", color: T.amber, bg: T.amberDim };
    return { label: "LOW", color: T.green, bg: T.greenDim };
};

const typeColor = (type) => {
    return nodeColors[type] || nodeColors.default || T.textDim;
};

/* Table header cell style */
const TH = {
    backgroundColor: T.bg,
    borderBottom: `1px solid ${T.border}`,
    color: T.textFaint,
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    padding: "6px 10px",
    fontFamily: T.mono,
    position: "sticky",
    top: 0,
    zIndex: 1,
};

export default function EntityTable({ entities, onSelect, selectedId }) {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [localSelected, setLocalSelected] = React.useState(null);

    const handleMenuOpen = (event, entity) => {
        event.stopPropagation();
        setAnchorEl(event.currentTarget);
        setLocalSelected(entity);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setLocalSelected(null);
    };

    const handleEntityClick = (entity) => {
        if (onSelect) onSelect(entity.id);

        const mark = document
            .getElementsByClassName("documentTagger_" + entity.id)
            .item(0);
        if (mark) {
            mark.scrollIntoView({
                behavior: "smooth",
                block: "start",
                inline: "nearest",
            });
            const originalBg = mark.style.background;
            mark.style.background = "rgba(74, 127, 212, 0.4)";
            setTimeout(() => {
                mark.style.background = originalBg;
            }, 800);
        }
    };

    if (!entities || entities.length === 0) {
        return (
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "120px",
                    textAlign: "center",
                }}
            >
                <Typography
                    sx={{
                        color: T.textFaint,
                        fontSize: "12px",
                        fontFamily: T.mono,
                    }}
                >
                    No entities found.
                </Typography>
            </Box>
        );
    }

    return (
        <TableContainer sx={{ height: "100%", overflowY: "auto", ...SCROLLBAR_STYLES }}>
            <Table stickyHeader size="small">
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ ...TH, width: "45%" }}>
                            Name / ID
                        </TableCell>
                        <TableCell sx={TH}>Type</TableCell>
                        <TableCell sx={TH}>Risk</TableCell>
                        <TableCell sx={{ ...TH, width: "36px" }}>#</TableCell>
                        <TableCell sx={{ ...TH, width: "28px", padding: "6px 4px" }} />
                    </TableRow>
                </TableHead>
                <TableBody>
                    {entities
                        .sort((a, b) =>
                            a.label < b.label ? -1 : a.label === b.label ? 0 : 1
                        )
                        .map((entity) => {
                            const risk = getRiskLevel(entity);
                            const refCount = entity.properties
                                .filter((p) => p.key === "Tag Value")
                                .reduce(
                                    (sum, prop) =>
                                        sum + (prop.tagLocation?.length || 0),
                                    0
                                );

                            return (
                                <TableRow
                                    key={entity.id}
                                    className={`entities_${entity.id}`}
                                    onClick={() => handleEntityClick(entity)}
                                    selected={selectedId === entity.id}
                                    sx={{
                                        cursor: "pointer",
                                        "&:hover": {
                                            backgroundColor: T.surfaceHover,
                                        },
                                        borderBottom: `1px solid ${T.border}`,
                                        borderLeft:
                                            selectedId === entity.id
                                                ? `2px solid ${typeColor(entity.type)}`
                                                : "2px solid transparent",
                                        backgroundColor:
                                            selectedId === entity.id
                                                ? "rgba(255,255,255,0.03)"
                                                : "transparent",
                                    }}
                                >
                                    {/* Name/ID Column */}
                                    <TableCell
                                        sx={{
                                            padding: "6px 10px",
                                            borderBottom: "none",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 1,
                                            }}
                                        >
                                            <Avatar
                                                sx={{
                                                    width: 24,
                                                    height: 24,
                                                    backgroundColor: `${typeColor(entity.type)}22`,
                                                    color: typeColor(entity.type),
                                                    fontSize: "10px",
                                                    fontWeight: 700,
                                                    border: `1px solid ${typeColor(entity.type)}44`,
                                                }}
                                            >
                                                <NodeIcon
                                                    type={entity.type}
                                                    size={7}
                                                    background={false}
                                                />
                                            </Avatar>
                                            <Box sx={{ minWidth: 0, flex: 1 }}>
                                                <Typography
                                                    sx={{
                                                        fontSize: "14px",
                                                        fontWeight: 500,
                                                        color: T.text,
                                                        overflow: "hidden",
                                                        textOverflow: "ellipsis",
                                                        whiteSpace: "nowrap",
                                                        fontFamily: T.sans,
                                                        lineHeight: 1.3,
                                                    }}
                                                >
                                                    {entity.label}
                                                </Typography>
                                                <Typography
                                                    sx={{
                                                        fontSize: "11px",
                                                        color: T.textFaint,
                                                        fontFamily: T.mono,
                                                        fontWeight: 500,
                                                        lineHeight: 1.2,
                                                    }}
                                                >
                                                    #{entity.id.substring(0, 8)}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>

                                    {/* Type Column */}
                                    <TableCell
                                        sx={{
                                            padding: "6px 10px",
                                            borderBottom: "none",
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: "10px",
                                                color: T.textDim,
                                                fontWeight: 700,
                                                textTransform: "uppercase",
                                                fontFamily: T.mono,
                                                letterSpacing: "0.05em",
                                            }}
                                        >
                                            {entity.type}
                                        </Typography>
                                    </TableCell>

                                    {/* Risk Level Column */}
                                    <TableCell
                                        sx={{
                                            padding: "6px 10px",
                                            borderBottom: "none",
                                        }}
                                    >
                                        <Chip
                                            label={risk.label}
                                            size="small"
                                            sx={{
                                                backgroundColor: risk.bg,
                                                color: risk.color,
                                                fontSize: "9px",
                                                fontWeight: 800,
                                                letterSpacing: "0.06em",
                                                height: "18px",
                                                "& .MuiChip-label": {
                                                    px: 0.5,
                                                },
                                            }}
                                        />
                                    </TableCell>

                                    {/* References Column */}
                                    <TableCell
                                        sx={{
                                            padding: "6px 10px",
                                            borderBottom: "none",
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: "11px",
                                                color: T.textDim,
                                                fontFamily: T.mono,
                                            }}
                                        >
                                            {refCount}
                                        </Typography>
                                    </TableCell>

                                    {/* Actions Column */}
                                    <TableCell
                                        sx={{
                                            padding: "6px 4px",
                                            borderBottom: "none",
                                        }}
                                    >
                                        <IconButton
                                            size="small"
                                            onClick={(e) =>
                                                handleMenuOpen(e, entity)
                                            }
                                            sx={{
                                                color: T.textFaint,
                                                padding: "3px",
                                                "&:hover": {
                                                    backgroundColor:
                                                        "rgba(255,255,255,0.05)",
                                                    color: T.textDim,
                                                },
                                            }}
                                        >
                                            <MoreVertIcon
                                                sx={{ fontSize: 14 }}
                                            />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                </TableBody>
            </Table>

            {/* Context Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                PaperProps={{
                    sx: {
                        backgroundColor: T.surface,
                        border: `1px solid ${T.border}`,
                        borderRadius: T.radius,
                        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                    },
                }}
            >
                <MenuItem
                    onClick={handleMenuClose}
                    sx={{ fontSize: "12px", color: T.text, fontFamily: T.sans }}
                >
                    <LinkIcon sx={{ mr: 1, fontSize: 14, color: T.accent }} />
                    Link
                </MenuItem>
                <MenuItem
                    onClick={handleMenuClose}
                    sx={{ fontSize: "12px", color: T.text, fontFamily: T.sans }}
                >
                    <EditIcon sx={{ mr: 1, fontSize: 14, color: T.textDim }} />
                    Edit
                </MenuItem>
                <MenuItem
                    onClick={handleMenuClose}
                    sx={{ fontSize: "12px", color: T.text, fontFamily: T.sans }}
                >
                    <DeleteForeverIcon
                        sx={{ mr: 1, fontSize: 14, color: T.red }}
                    />
                    Delete
                </MenuItem>
            </Menu>
        </TableContainer>
    );
}
