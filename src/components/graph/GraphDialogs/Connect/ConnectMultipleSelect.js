import * as React from "react";
import { T } from "../../../../theme/designTokens";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Paper from "@mui/material/Paper";


export default function ConnectMultipleSelect({ value, onChange, options }) {
  return (
    <Autocomplete
      multiple
      limitTags={2}
      options={options}
      fullWidth={true}
      value={value}
      onChange={onChange}
      sx={{
        padding: "10px",
        color: T.text,
        "& .MuiChip-root": {
          backgroundColor: T.accentDim,
          color: T.accent,
          border: `1px solid ${T.accentDim}`, // Slightly darker or same as dim
          fontSize: '11px',
          fontWeight: 600
        }
      }}
      className="connectMultipleSelect"
      ListboxProps={{
        sx: {
          backgroundColor: T.surfaceAlt,
          color: T.text,
          padding: 0,
          "& .MuiAutocomplete-option": {
            fontSize: '13px',
            "&:hover": {
              backgroundColor: T.surfaceHover,
            },
            "&[aria-selected='true']": {
              backgroundColor: T.accentDim,
              color: T.accent
            }
          },
        },
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Restriction"
          InputLabelProps={{
            style: {
              color: T.textDim,
              fontSize: '14px'
            },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              color: T.text,
              backgroundColor: "rgba(255,255,255,0.03)",
              "& fieldset": {
                borderColor: T.border,
              },
              "&:hover fieldset": {
                borderColor: T.textFaint,
              },
              "&.Mui-focused fieldset": {
                borderColor: T.accent,
              }
            },
            "& .MuiInputLabel-root.Mui-focused": { color: T.accent }
          }}
        />
      )}
    />
  );
}
