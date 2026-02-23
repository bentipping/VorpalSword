import * as React from "react";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import BaseAutocomplete from "../../../baseComponents/BaseAutoComplete";
import ClearIcon from "@mui/icons-material/Clear";
import NodePropertyFactory from "./NodePropertyFactory";
import { Box } from "@mui/material";
import { NodePropertyProps } from "./utils/Types";
import { T } from "../../../../theme/designTokens";

const NodeProperty: React.FC<NodePropertyProps> = ({
    property,
    updateProperty,
    updateValue,
    deleteProperty,
}) => {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 1,
                width: "100%",
            }}
        >
            {/* 40% */}
            <Box sx={{ width: "40%" }}>
                <BaseAutocomplete
                    id={property.id}
                    name={property.property}
                    setName={updateProperty}
                    options={[
                        "Date of Birth",
                        "Place of Birth",
                        "Country of Residence",
                    ]}
                    label="Property Name"
                    fullWidth
                />
            </Box>

            {/* 50% */}
            <Box sx={{ width: "50%" }}>
                <NodePropertyFactory
                    property={property}
                    updateValue={updateValue}
                />
            </Box>

            {/* 10% */}
            <Box
                sx={{
                    width: "10%",
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                <Tooltip title="Delete Property">
                    <IconButton
                        onClick={() => deleteProperty(property.id)}
                        size="small"
                        sx={{
                            color: T.textFaint,
                            "&:hover": { color: T.red },
                        }}
                    >
                        <ClearIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                </Tooltip>
            </Box>
        </Box>
    );
};

export default NodeProperty;