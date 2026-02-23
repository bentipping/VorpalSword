import React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Checkbox from "@mui/material/Checkbox";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { T } from "../../../theme/designTokens.js";

export const ImportList = ({ heading, data, icon, toggleChecked, checked }) => {
  return (
    <List
      sx={{ width: "100%", p: 0 }}
      component="nav"
      aria-labelledby="nested-list-subheader"
      subheader={
        <ListSubheader
          component="div"
          id="nested-list-subheader"
          sx={{
            backgroundColor: T.surfaceAlt,
            lineHeight: '32px',
            borderBottom: `1px solid ${T.border}`
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
          >
            <Typography
              sx={{
                color: T.textDim,
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              {heading}
            </Typography>

            <DoneAllIcon sx={{ color: T.textFaint, fontSize: 16 }} />
          </Stack>
        </ListSubheader>
      }
    >
      {data.map((item) => {
        const isChecked = checked.includes(item.id);
        return (
          <ListItem
            key={item.id}
            disablePadding
            dense
            secondaryAction={
              <Checkbox
                edge="end"
                size="small"
                onChange={() => toggleChecked(item.id)}
                checked={isChecked}
                sx={{ color: T.border, '&.Mui-checked': { color: T.accent } }}
              />
            }
            sx={{
              borderBottom: `1px solid ${T.border}`,
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.02)' }
            }}
          >
            <ListItemButton onClick={() => toggleChecked(item.id)} sx={{ py: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 32, color: isChecked ? T.accent : T.textDim }}>
                {icon}
              </ListItemIcon>
              <ListItemText
                primary={item.data.name}
                primaryTypographyProps={{
                  sx: {
                    fontSize: '13px',
                    color: isChecked ? T.text : T.textDim,
                    fontWeight: isChecked ? 600 : 400
                  }
                }}
              />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
};
