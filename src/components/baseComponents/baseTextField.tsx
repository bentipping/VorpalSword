import * as React from "react";
import TextField from '@mui/material/TextField';
import { T } from '../../theme/designTokens';

interface BaseTexFieldProps {
    id: string,
    name: string, // The input value
    setName: Function, // Function to set the input value 
    label: string, // The placeholder value and label
    style?: React.CSSProperties;
    fullWidth?: boolean;
}

const BaseTextField = (props: BaseTexFieldProps) => {
    return (
        <TextField
            id="node-label"
            value={props.name ?? ""}
            onChange={(event) => {
                props.setName(props.id, event.target.value)
            }
            }
            fullWidth
            variant="outlined"
            margin="normal"
            label={props.label}
            style={{ width: '100%', margin: '0px', marginBottom: '5px', ...props.style }}
            inputProps={{
                autoComplete: 'off',
            }}
            InputLabelProps={{
                style: {
                    fontSize: '14px',
                    color: T.textDim
                },
            }}
            sx={{
                width: '100%',
                "& .MuiOutlinedInput-root": {
                    color: "#E6EDF3",
                    backgroundColor: "rgba(255,255,255,0.03)",
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    "& input": {
                        padding: '8px 14px',
                        color: T.text
                    },
                    "& fieldset": { borderColor: T.border },
                    "&:hover fieldset": { borderColor: T.textFaint },
                    "&.Mui-focused fieldset": { borderColor: T.accent },
                },
                "& .MuiInputLabel-root": {
                    color: T.textDim,
                    fontSize: '14px',
                },
                "& .MuiInputLabel-root.Mui-focused": { color: T.accent }
            }}
        />
    )
}
export default BaseTextField;