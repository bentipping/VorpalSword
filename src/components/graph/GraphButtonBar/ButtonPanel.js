import React from "react";
import StickyNote2Icon from "@mui/icons-material/StickyNote2";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import SaveIcon from "@mui/icons-material/Save";
import DownloadIcon from "@mui/icons-material/CloudDownload";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import RedoIcon from "@mui/icons-material/Redo";
import UnfoldLessIcon from "@mui/icons-material/UnfoldLess";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import CameraEnhanceIcon from "@mui/icons-material/CameraEnhance";
import UndoIcon from "@mui/icons-material/Undo";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";
import CardActions from "@mui/material/CardActions";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { styled } from "@mui/material/styles";
import Collapse from "@mui/material/Collapse";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import onSnapshotClick from "./DownloadFile";
import HubIcon from "@mui/icons-material/Hub";
import SchemaIcon from "@mui/icons-material/Schema";
import { DARK_MODE } from "../settings";
import { createNode } from "../GraphController/Interactions";
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import AlignVerticalCenterIcon from '@mui/icons-material/AlignVerticalCenter';
import AlignHorizontalCenterIcon from '@mui/icons-material/AlignHorizontalCenter';
import CenterFocusWeakIcon from '@mui/icons-material/CenterFocusWeak';
import InvertColorsIcon from '@mui/icons-material/InvertColors';
import BubbleChartIcon from '@mui/icons-material/BubbleChart';
import useGraphStore from '../../../stores/store';
import PropertiesAccordions from "./PropertiesAccordions";
import { T } from "../../../theme/designTokens";

const ExpandMore = styled(props => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  transform: !expand ? "rotate(0deg)" : "rotate(180deg)",
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest
  })
}));

const bannerWidth = "450px";

export const ButtonPanel = ({
  onHierarchyRearrange,
  onForceLayoutRearrange,
  onGridLayoutRearrange,
  scaleNodes,
  nodeName,
  setAddNodeOpen,
  onRestore,
  onHistorySave,
  onSave,
  setSnackpackOpen,
  setSnackpackText,
  getNeighbours,
  verticalAlign,
  horizontalAlign,
  zoomToSelection,
  invertSelection
}) => {
  const {
    history,
    undoCount,
    setUndoCount
  } = useGraphStore.getState();

  const [expanded, setExpanded] = React.useState(false);
  nodeName = nodeName || "Select a node for more information";
  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };
  return (
    <Stack spacing={1} style={{ width: bannerWidth }}>
      <Box
        sx={{
          borderRadius: "4px",
          width: bannerWidth,
          backgroundColor: T.surfaceAlt,
          border: `1px solid ${T.border}`,
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          overflow: 'hidden'
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            borderBottom: `1px solid ${T.border}`,
            justifyContent: "space-around",
            px: 0.5
          }}
        >
          <Tooltip title="Create Node">
            <IconButton
              onClick={(e) => setAddNodeOpen(true)}
              sx={{ color: T.accent }}
              draggable
              size="small"
            >
              <PersonAddIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Add Textbox">
            <IconButton
              onClick={(e) => createNode(e, null, true)}
              onDragStart={event => onDragStart(event, "ResizableNodeSelected")}
              sx={{ color: T.text }}
              draggable
              size="small"
            >
              <StickyNote2Icon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Divider orientation="vertical" flexItem sx={{ borderColor: T.border, my: 1 }} />
          <Tooltip title="Save Investigation">
            <IconButton onClick={onSave} sx={{ color: T.text }} size="small">
              <SaveIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Download Investigation">
            <IconButton onClick={onRestore} sx={{ color: T.text }} size="small">
              <DownloadIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Divider orientation="vertical" flexItem sx={{ borderColor: T.border, my: 1 }} />
          <Tooltip
            title="Rearrange Nodes - Hierarchy - Vertical"
            onClick={() => onHierarchyRearrange("TB")}
          >
            <IconButton sx={{ color: T.text }} size="small">
              <SchemaIcon
                fontSize="small"
                style={{
                  transform: "rotate(270deg)"
                }}
              />
            </IconButton>
          </Tooltip>
          <Tooltip
            title="Rearrange Nodes - Hierarchy - Horizontal"
            onClick={() => onHierarchyRearrange("LR")}
          >
            <IconButton sx={{ color: T.text }} size="small">
              <AccountTreeIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip
            title="Rearrange Nodes - Force Layout"
            onClick={onForceLayoutRearrange}
          >
            <IconButton sx={{ color: T.text }} size="small">
              <HubIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip
            title="Rearrange Nodes - Grid Layout"
            onClick={onGridLayoutRearrange}
          >
            <IconButton sx={{ color: T.text }} size="small">
              <ViewModuleIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Divider orientation="vertical" flexItem sx={{ borderColor: T.border, my: 1 }} />
          <Tooltip
            title="Invert Selection"
            onClick={invertSelection}
          >
            <IconButton sx={{ color: T.text }} size="small">
              <InvertColorsIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            borderBottom: `1px solid ${T.border}`,
            justifyContent: "space-around",
            px: 0.5
          }}
        >
          <Tooltip title="Zoom to Selection">
            <span>
              <IconButton
                sx={{ color: T.text }}
                onClick={zoomToSelection}
                size="small"
              >
                <CenterFocusWeakIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Divider orientation="vertical" flexItem sx={{ borderColor: T.border, my: 1 }} />
          <Tooltip title="Align Vertically">
            <span>
              <IconButton
                sx={{ color: T.text }}
                onClick={verticalAlign}
                size="small"
              >
                <AlignHorizontalCenterIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="Align Horizontally">
            <span>
              <IconButton
                sx={{ color: T.text }}
                onClick={horizontalAlign}
                size="small"
              >
                <AlignVerticalCenterIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Divider orientation="vertical" flexItem sx={{ borderColor: T.border, my: 1 }} />
          <Tooltip title="Select Neighbours - 1 hop out">
            <span>
              <IconButton
                sx={{ color: T.text }}
                onClick={getNeighbours}
                size="small"
              >
                <BubbleChartIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Divider orientation="vertical" flexItem sx={{ borderColor: T.border, my: 1 }} />
          <Tooltip title="Undo">
            <span>
              <IconButton
                sx={{ color: T.text }}
                disabled={history.length == 0 || undoCount == 0}
                size="small"
                onClick={() => {
                  if (undoCount == history.length) {
                    onHistorySave(setSnackpackOpen, setSnackpackText, true);
                  }
                  setUndoCount(undoCount - 1);
                }}
              >
                <UndoIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>

          <Tooltip title="Redo">
            <span>
              <IconButton
                sx={{ color: T.text }}
                disabled={history.length == 0 || undoCount == history.length}
                size="small"
                onClick={() => setUndoCount(undoCount + 1)}
              >
                <RedoIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Divider orientation="vertical" flexItem sx={{ borderColor: T.border, my: 1 }} />
          <Tooltip title="Contract">
            <span>
              <IconButton sx={{ color: T.text }} onClick={() => scaleNodes(0.95)} size="small">
                <UnfoldLessIcon fontSize="small" style={{ transform: "rotate(45deg)" }} />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="Expand">
            <span>
              <IconButton sx={{ color: T.text }} onClick={() => scaleNodes(1.05)} size="small">
                <UnfoldMoreIcon fontSize="small" style={{ transform: "rotate(45deg)" }} />
              </IconButton>
            </span>
          </Tooltip>
          <Divider orientation="vertical" flexItem sx={{ borderColor: T.border, my: 1 }} />
          <Tooltip title="Snapshot">
            <span>
              <IconButton sx={{ color: T.text }} onClick={onSnapshotClick} size="small">
                <CameraEnhanceIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 1.5,
            py: 0.5,
            minHeight: '40px'
          }}
        >
          <Typography
            sx={{
              flex: 1,
              fontSize: "11px",
              fontWeight: 600,
              fontFamily: 'monospace',
              wordBreak: "break-all",
              color: T.textDim,
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            {nodeName}
          </Typography>
          <ExpandMore
            expand={expanded}
            onClick={handleExpandClick}
            aria-expanded={expanded}
            aria-label="show more"
            sx={{ color: T.textDim, p: 0.5 }}
          >
            <ExpandMoreIcon fontSize="small" />
          </ExpandMore>
        </Box>

        <Collapse
          in={expanded}
          timeout="auto"
          sx={{
            width: "100%",
            borderTop: `1px solid ${T.border}`
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "70vh",
              maxHeight: '600px',
              overflowY: "auto",
              color: T.text
            }}
          >
            <PropertiesAccordions />
          </Box>
        </Collapse>
      </Box>
    </Stack>
  );
};
