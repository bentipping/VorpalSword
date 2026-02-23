import * as React from 'react';
import Autocomplete, {
  AutocompleteProps,
  AutocompleteRenderOptionState,
  AutocompleteOwnerState
} from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Popper from '@mui/material/Popper';
import { styled } from '@mui/material/styles';
import { T } from '../../theme/designTokens';

// Type alias for renderOption
type RenderOptionType = (
  props: React.HTMLAttributes<HTMLLIElement>,
  option: string,
  state: AutocompleteRenderOptionState,
  ownerState: AutocompleteOwnerState<string, false, false, false>
) => React.ReactNode;

interface BaseAutocompleteProps extends Omit<
  AutocompleteProps<string, false, false, false>,
  'renderInput' | 'onInputChange' | 'options'
> {
  id: string;
  name: string;
  setName: Function;
  options: string[];
  label: string;
  renderOption?: RenderOptionType;
  style?: React.CSSProperties;
  fullWidth?: boolean;
}

// Styled Popper for dropdown
const StyledPopper = styled(Popper)(({ theme }) => ({
  '& .MuiAutocomplete-paper': {
    backgroundColor: T.surfaceAlt,
    color: T.text,
    border: `1px solid ${T.border}`,
    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
  },
  '& .MuiAutocomplete-option': {
    fontSize: '13px',
    '&[aria-selected="true"]': {
      backgroundColor: T.accentDim,
      color: T.accent,
    },
    '&.Mui-focused': {
      backgroundColor: T.surfaceHover,
    },
    '&:hover': {
      backgroundColor: T.surfaceHover,
    },
  },
}));

const BaseAutocomplete: React.FC<BaseAutocompleteProps> = ({
  id,
  name,
  setName,
  options,
  label,
  renderOption,
  style,
  fullWidth,
  ...autocompleteProps
}) => {
  return (
    <Autocomplete<string, false, false, false>
      id={id}
      options={options}
      value={name || null}
      isOptionEqualToValue={(option, value) => option === value}
      autoHighlight
      style={{ width: '100%', ...style }}
      PopperComponent={StyledPopper}
      getOptionLabel={(option) => option}
      renderOption={(renderProps, option, state, ownerState) => {
        const { key, ...rest } = renderProps;
        return (
          <Box
            key={key}
            component="li"
            sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
            {...rest}
          >
            {renderOption
              ? renderOption(rest, option, state, ownerState)
              : <span style={{ marginLeft: '10px' }}>{option}</span>}
          </Box>
        );
      }}
      onInputChange={(event, value) => setName(id, value)}
      filterOptions={(opts, state) =>
        opts.filter(opt =>
          opt.toLowerCase().includes(state.inputValue.toLowerCase()) || name === ''
        )
      }
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          inputProps={{
            ...params.inputProps,
            autoComplete: 'off', // Disable browser autocomplete
          }}
          fullWidth
          sx={{
            width: '100%',
            "& .MuiOutlinedInput-root": {
              color: T.text,
              backgroundColor: "rgba(255,255,255,0.03)",
              fontSize: '14px',
              display: "flex",
              alignItems: "center",

              "& .MuiOutlinedInput-input": {
                padding: '8px 14px !important',
                flex: 1,
              },

              "& .MuiAutocomplete-endAdornment": {
                display: "flex",
                alignItems: "center",
                marginRight: '8px',
              },

              "& fieldset": { borderColor: T.border },
              "&:hover fieldset": { borderColor: T.textFaint },
              "&.Mui-focused fieldset": { borderColor: T.accent },
            },

            "& .MuiInputLabel-root": {
              color: T.textDim,
              fontSize: '14px',
            },

            "& .MuiInputLabel-root.Mui-focused": {
              color: T.accent,
            }
          }}
        />
      )}
      {...autocompleteProps}
      fullWidth={fullWidth}
    />
  );
};

export default BaseAutocomplete;