import * as React from "react";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { styled } from "@mui/material/styles";
import MuiAppBar from "@mui/material/AppBar";

const drawerWidth = 240;

export const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open"
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen
    })
  })
}));

function ResponsiveAppBar(props) {
  return (
    <AppBar
      position="fixed"
      open={props.open}
      sx={{
        backgroundColor: "#161F2B",
        boxShadow: "none",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        backgroundImage: "none"
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
          minHeight: 64
        }}
      >
        {/* Menu Button */}
        <IconButton
          color="inherit"
          aria-label="open drawer"
          onClick={props.handleDrawerOpen}
          edge="start"
          sx={{
            marginRight: 2,
            ...(props.open && { display: "none" })
          }}
        >
          <MenuIcon />
        </IconButton>

        <div
          style={{
            display: "center",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px"
          }}
        >
          {/*<Image
            src="/images/logo-top.png"
            alt="Vorpalsword logo"
            width={40}
            height={40}
            style={{ marginLeft: '30px' }}
            priority
          />*/}

          <Typography
            variant="h6"
            component="div"
            sx={{
              fontFamily: `"Roboto","Helvetica","Arial",sans-serif`,
              fontWeight: 500,
              letterSpacing: 1
            }}
          >
            VORPAL SWORD
          </Typography>
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default ResponsiveAppBar;