import * as React from "react";
import { Box, Typography } from "@mui/material";
import RelItem from "../RelItem";
import { T } from "../../../theme/designTokens";

export default function RelList({ relationships }) {
  return (
    <Box
      sx={{
        height: "100%",
        overflowY: "auto",
        p: 1.5,
        pt: 0.75,
      }}
    >
      {relationships && relationships.length > 0 ? (
        relationships
          .sort((a, b) => {
            if (a.label > b.label) return -1;
            else if (a.label === b.label) return 0;
            else if (a.label > b.label) return 1;
            return 0;
          })
          .map((relationship) => {
            return (
              <RelItem
                relationship={relationship}
                key={
                  relationship.source.label +
                  "_" +
                  relationship.destination.label
                }
              />
            );
          })
      ) : (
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
              letterSpacing: "0.03em",
            }}
          >
            No relationships defined.
            <br />
            Tag entities first to create relationships.
          </Typography>
        </Box>
      )}
    </Box>
  );
}
