import * as React from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { styled } from "@mui/system";
import { T } from "../../../../theme/designTokens";

const GroupHeader = styled("div")(({ theme }) => ({
  position: "sticky",
  top: "-8px",
  padding: "4px 10px",
  color: T.textDim,
  backgroundColor: T.surface,
  fontSize: '11px',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.08em'
}));

const GroupItems = styled("ul")({
  padding: 0,
  backgroundColor: T.surfaceAlt,
});

const StyledAutocomplete = styled(Autocomplete)({
  backgroundColor: "transparent",
  color: T.text,
  margin: '0px',
  "& .MuiAutocomplete-listbox": {
    backgroundColor: T.surfaceAlt,
    color: T.text,
    padding: 0,
    "& .MuiAutocomplete-option": {
      fontSize: '13px',
      color: T.text,
      "&:hover": {
        backgroundColor: T.surfaceHover,
      },
      "&[aria-selected='true']": {
        backgroundColor: T.accentDim,
        color: T.accent
      }
    },
  },
});

export default function ConnectDialogSelect({ value, onChange, options }) {
  const optionsList = options.map((option) => {
    return {
      group: option.name.toUpperCase(),
      ...option,
    };
  });

  return (
    <StyledAutocomplete
      options={optionsList}
      groupBy={(option) => option.type.toUpperCase()}
      getOptionLabel={(option) =>
        typeof option === "string" ? option : option.name
      }
      fullWidth
      value={value}
      onChange={onChange}
      isOptionEqualToValue={(option, value) => option.name === value.name}
      renderOption={(props, option) => (
        <li {...props} key={option.name}>
          {option.name}
        </li>
      )}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Connection type"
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
      renderGroup={(params) => (
        <li key={params.key}>
          <GroupHeader>{params.group}</GroupHeader>
          <GroupItems>{params.children}</GroupItems>
        </li>
      )}
      ListboxProps={{
        sx: {
          backgroundColor: T.surfaceAlt,
          color: T.text,
          "& .MuiAutocomplete-option:hover": {
            backgroundColor: T.surfaceHover,
          },
        },
      }}
    />
  );
}
