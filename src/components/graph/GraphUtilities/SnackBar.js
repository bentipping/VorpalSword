import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import React from "react";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

export const SnackBar = ({
  snackpackOpen,
  handleSnackpackClose,
  snackpackText
}) => {
  return (
    <Snackbar
      open={snackpackOpen}
      autoHideDuration={6000}
      onClose={handleSnackpackClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert
        onClose={handleSnackpackClose}
        severity="success"
        sx={{ width: "100%", backgroundColor: "#3f51b5" }}
      >
        {snackpackText}
      </Alert>
    </Snackbar>
  );
};
