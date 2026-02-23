import React from 'react';
import { Box, FormControl, InputLabel, Select, MenuItem, SelectChangeEvent, Typography, Tooltip } from '@mui/material';

interface BaseSelectProps {
  label: string;
  type: string;
  defaultValue: string;
  options: string[];
  onChange: (value: string) => void;
}

export default function BaseSelect({ label, type, defaultValue, options, onChange }: BaseSelectProps) {
  const [value, setValue] = React.useState<string>(defaultValue);

  React.useEffect(() => {
    if (options.length > 0 && options.includes(defaultValue)) {
      setValue(defaultValue);
    }
  }, [defaultValue, options]);

  const handleChange = (event: SelectChangeEvent<string>) => {
    const newValue = event.target.value as string;
    setValue(newValue);
    onChange(newValue);
  };

  const typeCapitalized = type ? type[0].toUpperCase() + type.slice(1).toLowerCase() : '';

  return (
    <Box sx={{ width: '80%', justifyContent: 'center' }}>
      <FormControl fullWidth>
        <InputLabel
          id="baseSelectLabel"
          sx={{
            color: "rgba(255,255,255,0.45)",
            fontSize: '14px',
            "&.Mui-focused": { color: "#4C7BD9" }
          }}
        >
          {label}
        </InputLabel>
        <Tooltip title={value} placement="right-start">
          <Select
            labelId="baseSelectLabel"
            id="baseSelect"
            value={value}
            label={label}
            onChange={handleChange}
            sx={{
              color: "#E6EDF3",
              backgroundColor: "rgba(255,255,255,0.03)",
              fontSize: '14px',
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "rgba(255,255,255,0.08)",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "rgba(255,255,255,0.15)",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4C7BD9",
              },
              "& .MuiSvgIcon-root": {
                color: "rgba(255,255,255,0.45)",
              },
              "& .MuiSelect-select": {
                padding: '8px 14px',
              }
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  backgroundColor: "#1B2635",
                  color: "#E6EDF3",
                  border: '1px solid rgba(255,255,255,0.08)',
                  "& .MuiMenuItem-root": {
                    fontSize: '13px',
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.05)",
                    },
                    "&.Mui-selected": {
                      backgroundColor: "rgba(76, 123, 217, 0.15)",
                      color: "#4C7BD9",
                      "&:hover": {
                        backgroundColor: "rgba(76, 123, 217, 0.25)",
                      }
                    }
                  }
                }
              }
            }}
          >
            <MenuItem key={'default'} value={defaultValue}>
              <Typography component="span" sx={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', fontSize: '13px' }}>
                Create new {typeCapitalized} "{defaultValue}"
              </Typography>
            </MenuItem>
            {options.map((option, index) => (
              <MenuItem key={index} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </Tooltip>
      </FormControl>
    </Box>
  );
}
