import * as React from "react";
import { Typography, Paper, Box, Chip } from "@mui/material";
import { NodeIcon } from "../graph/Elements/NodeTypes.js";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { T } from "../../theme/designTokens";

export default function RelItem({ relationship }) {
  const [hoveredClick, setHoveredClick] = React.useState(
    relationship.source.id
  );
  const [hovered, setHovered] = React.useState(false);

  const handleClick = () => {
    const targetId = hoveredClick;
    const elem = document
      .getElementsByClassName(`documentTagger_${targetId}`)
      .item(0);
    if (elem) {
      elem.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
    }
    setHoveredClick(
      hoveredClick === relationship.source.id
        ? relationship.destination.id
        : relationship.source.id
    );
  };

  const handleMouseEnter = () => {
    const sourceElems = document.getElementsByClassName(
      `documentTagger_${relationship.source.id}`
    );
    const destElems = document.getElementsByClassName(
      `documentTagger_${relationship.destination.id}`
    );
    Array.from(sourceElems).forEach((el) => el.classList.add("markHovered"));
    Array.from(destElems).forEach((el) => el.classList.add("markHovered"));
    setHovered(true);
  };

  const handleMouseLeave = () => {
    Array.from(
      document.querySelectorAll("[class^='documentTagger']")
    ).forEach((el) => {
      el.classList.remove("markHovered");
    });
    setHovered(false);
  };

  const referenceCount =
    (relationship.properties?.length || 0) + 2;

  return (
    <Paper
      className={`entities_${relationship.source.id} entities_${relationship.destination.id}`}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      sx={{
        backgroundColor: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: T.radius,
        mb: 0.5,
        cursor: "pointer",
        transition: "border 0.15s ease",
        "&:hover": {
          border: `1px solid ${T.accent}`,
        },
      }}
    >
      {/* RELATIONSHIP STRUCTURE */}
      <Box sx={{ p: 1.25 }}>
        {/* SOURCE ENTITY */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            mb: 0.75,
          }}
        >
          <NodeIcon type={relationship.source.type} size={12} />
          <Typography
            sx={{
              fontFamily: T.sans,
              fontWeight: 600,
              fontSize: "12px",
              color: hovered ? T.accent : T.text,
              textDecoration:
                hoveredClick === relationship.destination.id
                  ? "underline"
                  : "none",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              flex: 1,
            }}
          >
            {relationship.source.label}
          </Typography>
        </Box>

        {/* RELATIONSHIP TYPE */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            my: 0.5,
          }}
        >
          <ArrowDownwardIcon
            sx={{
              fontSize: 14,
              color: T.textFaint,
              mr: 0.75,
            }}
          />
          <Chip
            label={relationship.type}
            size="small"
            sx={{
              backgroundColor: T.accentDim,
              color: T.accent,
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              height: "18px",
              "& .MuiChip-label": { px: 0.75 },
            }}
          />
        </Box>

        {/* DESTINATION ENTITY */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            mb: 0.5,
          }}
        >
          <NodeIcon type={relationship.destination.type} size={12} />
          <Typography
            sx={{
              fontFamily: T.sans,
              fontWeight: 600,
              fontSize: "12px",
              color: hovered ? T.accent : T.text,
              textDecoration:
                hoveredClick === relationship.source.id
                  ? "underline"
                  : "none",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              flex: 1,
            }}
          >
            {relationship.destination.label}
          </Typography>
        </Box>

        {/* CONTEXT/PROPERTIES SECTION */}
        {relationship.properties && relationship.properties.length > 0 && (
          <Box
            sx={{
              borderTop: `1px solid ${T.border}`,
              pt: 0.75,
              mt: 0.5,
            }}
          >
            <Typography
              sx={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: T.textFaint,
                mb: 0.25,
              }}
            >
              CONTEXT
            </Typography>

            {relationship.properties.map((prop, idx) => (
              <Box
                key={`${prop.key}_${prop.value}_${idx}`}
                sx={{
                  display: "flex",
                  gap: 0.5,
                  mb: 0.25,
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    color: T.textDim,
                    fontWeight: 600,
                    fontSize: "11px",
                  }}
                >
                  {prop.key}:
                </Typography>
                <Typography
                  component="span"
                  sx={{
                    color: T.text,
                    fontFamily: T.mono,
                    fontSize: "11px",
                  }}
                >
                  {prop.value}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {/* METADATA FOOTER */}
      <Box
        sx={{
          borderTop: `1px solid ${T.border}`,
          backgroundColor: T.surfaceAlt,
          px: 1.25,
          py: 0.5,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: "10px",
            color: T.textFaint,
            fontFamily: T.mono,
            fontWeight: 500,
          }}
        >
          REFS: {referenceCount}
        </Typography>
        <Typography
          sx={{
            fontSize: "10px",
            color: T.textFaint,
            fontFamily: T.mono,
            fontWeight: 500,
          }}
        >
          {relationship.type}
        </Typography>
      </Box>
    </Paper>
  );
}