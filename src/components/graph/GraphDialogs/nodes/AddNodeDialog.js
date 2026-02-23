import { useEffect, useState } from "react";
import BaseDialog from "../BaseDialog";
import {
  DialogContent,
  Stack,
  Typography,
  IconButton,
  Tooltip,
  DialogActions,
  Button,
  Box,
} from "@mui/material";
import { nodeColors, NodeIcon } from "../../Elements/NodeTypes";
import AddBoxIcon from "@mui/icons-material/AddBox";
import BaseAutocomplete from "../../../baseComponents/BaseAutoComplete";
import BaseTextField from "../../../baseComponents/baseTextField";
import BaseSelect from "../../../baseComponents/BaseSelect.tsx";
import { generateUUID } from "../../utils";
import NodeProperty from "./NodeProperty";
import { T } from "../../../../theme/designTokens";

export default function AddNodeDialog({
  connectionOpen,
  setConnectionOpen,
  nodeCallback,
  nodeName,
  tag = false,
}) {
  const nodeTypes = Object.keys(nodeColors);

  const [node, setNode] = useState(nodeTypes[0]);
  const [nodeLabel, setNodeLabel] = useState(nodeName || "");
  const [entityProperties, setEntityProperties] = useState([]);

  useEffect(() => {
    setNodeLabel(nodeName || "");
    setEntityProperties([
      {
        id: generateUUID(),
        property: tag ? "Tagged Value" : "",
        valueType: "textField",
        value: nodeName || "",
      },
    ]);
  }, [nodeName, tag]);

  const addProperty = () => {
    setEntityProperties((prev) => [
      ...prev,
      {
        id: generateUUID(),
        property: "",
        valueType: "textField",
        value: "",
      },
    ]);
  };

  const updateProperty = (id, newProperty) => {
    setEntityProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, property: newProperty } : p))
    );
  };

  const updateValue = (id, newValue) => {
    setEntityProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, value: newValue } : p))
    );
  };

  const deleteProperty = (id) => {
    setEntityProperties((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSubmit = () => {
    nodeCallback([
      {
        id: generateUUID(),
        data: {
          type: node,
          name: nodeLabel,
          properties: entityProperties,
        },
        type: "selectorNode",
      },
    ]);

    setConnectionOpen(false);
  };

  return (
    <BaseDialog
      title="Create New Entity"
      open={connectionOpen}
      setOpen={setConnectionOpen}
      sx={{
        width: 600,
        maxWidth: "92vw",
      }}
    >
      <DialogContent sx={{ p: 2 }}>

        {/* Centered Header - More Compact */}
        <Stack alignItems="center" spacing={0.5} mb={2}>
          <NodeIcon type={node} size={20} />
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 700,
              color: T.accent,
              textAlign: "center",
              textTransform: 'uppercase',
              letterSpacing: '0.02em'
            }}
          >
            {nodeLabel || "New Entity"}
          </Typography>
        </Stack>

        <Stack spacing={1.5}>

          <Stack direction="row" spacing={1.5} width="100%" alignItems="center">
            <Box sx={{ flex: 1 }}>
              <BaseTextField
                fullWidth
                label="Name"
                name={nodeLabel}
                setName={(id, val) => setNodeLabel(val)}
              />
            </Box>

            <Box sx={{ flex: 1 }}>
              <BaseAutocomplete
                id="entity-type-autocomplete"
                name={node}
                setName={(id, val) => setNode(val)}
                options={nodeTypes}
                fullWidth
                label="Type"
                sx={{
                  "& .MuiInputBase-root": {
                    alignItems: "center",
                  },
                }}
                renderOption={(props, option) => (
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    sx={{ width: "100%" }}
                  >
                    <NodeIcon type={option} size={14} />
                    <span style={{ fontSize: '12px' }}>{option}</span>
                  </Stack>
                )}
              />
            </Box>
          </Stack>

          {tag && (
            <Stack
              alignItems="center"
              spacing={0.5}
              sx={{ textAlign: "center", mt: 1 }}
            >
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: T.textDim,
                }}
              >
                Similar Entities
              </Typography>

              <Box width="100%">
                <BaseSelect
                  fullWidth
                  type={node}
                  defaultValue={nodeLabel}
                  options={[
                    `${nodeLabel}123`,
                    `${nodeLabel}_2024`,
                    `${nodeLabel} Online Account`,
                    `${nodeLabel} Document`,
                  ]}
                />
              </Box>
            </Stack>
          )}

          {/* Properties Header - Tagger Style */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mt={1}
            sx={{ borderBottom: `1px solid ${T.border}`, pb: 0.5 }}
          >
            <Typography
              sx={{
                color: T.textFaint,
                fontWeight: 700,
                textTransform: "uppercase",
                fontSize: 11,
                letterSpacing: '0.05em'
              }}
            >
              Properties
            </Typography>

            <Tooltip title="Add Property">
              <IconButton onClick={addProperty} size="small" sx={{ color: T.accent, p: 0.5 }}>
                <AddBoxIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
          </Stack>

          <Box sx={{ maxHeight: '200px', overflowY: 'auto', pr: 0.5, pt: 1.5 }}>
            {entityProperties.map((prop) => (
              <NodeProperty
                key={prop.id}
                property={prop}
                updateProperty={updateProperty}
                updateValue={updateValue}
                deleteProperty={deleteProperty}
              />
            ))}
          </Box>

        </Stack>
      </DialogContent>

      <DialogActions
        sx={{
          px: 2,
          py: 1,
          borderTop: `1px solid ${T.border}`,
          minHeight: '48px'
        }}
      >
        <Button
          onClick={() => setConnectionOpen(false)}
          variant="outlined"
          size="small"
          sx={{
            color: T.textDim,
            borderColor: T.border,
            textTransform: "none",
            fontSize: '13px'
          }}
        >
          Close
        </Button>

        <Button
          onClick={handleSubmit}
          variant="contained"
          size="small"
          sx={{
            bgcolor: T.accent,
            textTransform: "none",
            px: 2,
            fontSize: '13px',
            "&:hover": { bgcolor: "#3a64b3" },
          }}
        >
          Add Entity
        </Button>
      </DialogActions>
    </BaseDialog>
  );
}