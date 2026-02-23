"use client"

import Link from 'next/link'
import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Image from "next/image";
import Stack from "@mui/material/Stack";
import SourceIcon from '@mui/icons-material/Source';
import HubIcon from '@mui/icons-material/Hub';
import ResponsiveAppBar from "./Navbar.js";
import { useRouter, usePathname } from 'next/navigation'

import { DARK_MODE } from "../graph/settings.js";

const drawerWidth = 240;

const openedMixin = theme => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen
  }),
  overflowX: "hidden"
});

const closedMixin = theme => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`
  }
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: prop => prop !== "open"
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme)
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme)
  })
}));

// ClientOnly wrapper to avoid SSR hydration issues
const ClientOnly = ({ children }) => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return mounted ? children : null;
};

export default function MiniDrawer(props) {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  return (
    <Box
      sx={{
        display: "flex",
        backgroundColor: "black",
        height: "100vh",
        width: "100vw"
      }}
    >
      <CssBaseline />
      <ResponsiveAppBar open={open} handleDrawerOpen={handleDrawerOpen} />
      <Drawer
        variant="permanent"
        open={open}
        PaperProps={{
          sx: {
            backgroundColor: "#161F2B",
            color: "#E6EDF3",
            borderRight: "1px solid rgba(255,255,255,0.06)",
            boxShadow: "none",
          }
        }}
      >
        <DrawerHeader>
          <ClientOnly>
            {open && (
              <Stack alignItems="center" gap={1}>
                <Image
                  alt="Vorpalsword logo"
                  src="/images/logo-top.png"
                  width={100}
                  height={100}
                  style={{
                    borderRadius: "50%",
                    margin: "auto",
                    marginTop: "20px",
                    border: "4px solid white"
                  }}
                />
                <Typography
                  variant="h5"
                  component="h5"
                >
                  <strong>VORPALSWORD</strong>
                </Typography>
              </Stack>
            )}
          </ClientOnly>
          <IconButton
            onClick={handleDrawerClose}
            style={{ color: "white", padding: "0px" }}
          >
            {theme.direction === "rtl" ? (
              <ChevronRightIcon style={{ color: "white", padding: "0px" }} />
            ) : (
              <ChevronLeftIcon style={{ color: "white", padding: "0px" }} />
            )}
          </IconButton>
        </DrawerHeader>

        <ClientOnly>
          {!open && (
            <List sx={{ padding: "0px" }}>
              <ListItem key="logo" disablePadding sx={{ display: "block" }}>
                <ListItemButton
                  sx={{
                    minHeight: 48,
                    justifyContent: "center",
                    px: 2.5
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: "auto",
                      justifyContent: "center",
                      color: "white"
                    }}
                  >
                    <Image
                      alt="Vorpalsword logo"
                      src="/images/logo-top.png"
                      width={50}
                      height={50}
                      style={{
                        borderRadius: "50%",
                        marginTop: "20px"
                      }}
                    />
                  </ListItemIcon>
                </ListItemButton>
              </ListItem>
            </List>
          )}
        </ClientOnly>

        <List sx={{ padding: "0px", margin: "0px" }}>
          <Divider style={{ paddingTop: open ? "0px" : "10px" }} />
          {[
            { name: "Investigations", link: "/network", icon: <HubIcon sx={{ fontSize: 25, color: 'white' }} /> },
            { name: "Tagger", link: "/network/tagger", icon: <SourceIcon sx={{ fontSize: 25, color: 'white' }} /> }
          ].map((elem) => (
            <Link href={elem.link} style={{ textDecoration: 'none', color: 'white' }} key={elem.name}>
              <ListItem
                disablePadding
                sx={{ display: "block", marginTop: "4px" }}
              >
                <ListItemButton
                  sx={{
                    minHeight: 44,
                    justifyContent: open ? "initial" : "center",
                    px: 2,
                    mx: 1,
                    borderRadius: "4px",
                    transition: "all 0.2s ease",
                    background: pathname === elem.link ? "rgba(76, 123, 217, 0.15)" : "transparent",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.04)" },
                    "& .MuiListItemText-primary": {
                      fontSize: 13,
                      fontWeight: 600,
                      color: pathname === elem.link ? "#4C7BD9" : "#9BA7B4"
                    }
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 2 : "auto",
                      justifyContent: "center",
                      color: pathname === elem.link ? "#4C7BD9" : "#9BA7B4",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {elem.icon}
                  </ListItemIcon>
                  <ListItemText primary={elem.name} sx={{ opacity: open ? 1 : 0 }} />
                </ListItemButton>
              </ListItem>
            </Link>
          ))}
        </List>
      </Drawer>

      {props.children}
    </Box>
  );
}
