import * as React from "react";
import Box from "@mui/material/Box";
import { T, SEGMENTED_CONTROL, SEGMENT_BTN, SEGMENT_BTN_ACTIVE } from "../../theme/designTokens";
import EntityTable from "./taggerLists/EntityTable";
import RelList from "./taggerLists/RelationshipList";

export default function TaggedList({ entities, relationships }) {
  const [value, setValue] = React.useState(0);

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      {/* Segmented Control */}
      <Box sx={{ ...SEGMENTED_CONTROL, mx: 1.5, mt: 1, mb: 0.5 }}>
        <Box
          component="button"
          onClick={() => setValue(0)}
          sx={value === 0 ? SEGMENT_BTN_ACTIVE : SEGMENT_BTN}
        >
          Entities
        </Box>
        <Box
          component="button"
          onClick={() => setValue(1)}
          sx={value === 1 ? SEGMENT_BTN_ACTIVE : SEGMENT_BTN}
        >
          Relationships
        </Box>
      </Box>

      {/* Content */}
      {value === 0 && <EntityTable entities={entities} />}
      {value === 1 && <RelList relationships={relationships} />}
    </Box>
  );
}
