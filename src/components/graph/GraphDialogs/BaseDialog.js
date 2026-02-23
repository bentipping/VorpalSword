import * as React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import Paper from "@mui/material/Paper";
import { T } from "../../../theme/designTokens";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const CustomPaper = props => {
  return <Paper elevation={20} {...props} />;
};

export default function BaseDialog({ title, open, setOpen, children, sx = {} }) {

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      PaperComponent={CustomPaper}
      maxWidth={false}
      fullWidth={true}
      style={{ borderRadius: T.radius }}
      className="addNodeDialog"
      sx={{
        "& .MuiDialog-container": {
          "& .MuiPaper-root": {
            width: "100%",
            maxWidth: "600px",
            minWidth: "600px",
            backgroundColor: T.surface,
            border: `1px solid ${T.border}`,
            backgroundImage: "none",
            ...sx
          }
        }
      }}
    >
      <DialogTitle
        style={{ color: T.text, padding: "20px 24px", borderBottom: `1px solid ${T.border}` }}
      >
        <strong>
          {title}
        </strong>
      </DialogTitle>
      {children}
    </Dialog>
  )
};