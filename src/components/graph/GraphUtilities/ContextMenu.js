import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Badge from "@mui/material/Badge";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { generateUUID } from "../utils.js";
import useGraphStore from '../../../stores/store';


export const handleContextMenu = (event, setContextMenu, contextMenu) => {
  const clickClass = event.nativeEvent.target.className;

  if (
    typeof clickClass !== "object" &&
    event.target.className !== "react-flow__nodesselection-rect"
  ) {
    event.preventDefault();
    return;
  }
  event.preventDefault();
  setContextMenu(
    contextMenu === null
      ? {
          mouseX: event.clientX + 20,
          mouseY: event.clientY - 15
        }
      : null
  );
  event.stopPropagation();
  event.preventDefault();
};

export const ContextMenu = ({
  handleClose,
  onHistorySave,
  contextMenu,
  lastHoveredNode
}) => {
  const addNodes = useGraphStore((state) => state.addNodes);
  const nodes = useGraphStore((state) => state.nodes);

  return (
    <Menu
      open={contextMenu !== null}
      onClose={handleClose}
      anchorReference="anchorPosition"
      anchorPosition={
        contextMenu !== null
          ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
          : undefined
      }
      PaperProps={{
        style: {
          backgroundColor: "#1F1B24",
          color: "white"
        }
      }}
    >
      <MenuItem
        onClick={() => {
          const nodeSample = [
            "PERSON",
            "EMAIL",
            "PHONE",
            "FACEBOOK",
            "INVESTIGATION",
            "COMPANY",
            "CRYPTOCURRENCY"
          ];

          let selectedNodes = nodes.filter(node => node.selected);
          if (selectedNodes.length == 0 && lastHoveredNode !== null) {
            selectedNodes = nodes.filter(node => node.id == lastHoveredNode);
          }
          const NoNewNodes = 9;
          const NodesPerRow = Math.ceil(Math.sqrt(NoNewNodes))+1;
          const newNodes = [...Array(NoNewNodes).keys()]
            .map(i => generateUUID().slice(0, 8))
            .map((id, count) => {
              return {
                id: id,
                position: {
                  x: selectedNodes[0].position.x + (((count % NodesPerRow)  - (Math.min(NoNewNodes, NodesPerRow) / 2)+0.5)  * 100),
                  y: selectedNodes[0].position.y + (100 * Math.floor(count / NodesPerRow)) + 120 // 100 below the selected node and an additional 100 for each row
                },
                data: {
                  name: id,
                  type:
                    nodeSample[Math.floor(Math.random() * nodeSample.length)]
                },
                selected: true
              };
            });

          const newEdges = [...Array(NoNewNodes).keys()]
            .map(i => generateUUID().slice(0, 8))
            .map((uuid, count) => {
              return {
                id: uuid,
                source: selectedNodes[0].id,
                target: newNodes[count].id,
                label: "COMMUNICATES USING"
              };
            });
          addNodes(newNodes, newEdges, selectedNodes);

          onHistorySave(true);
          handleClose();
        }}
        style={{
          justifyContent: "Center",
          alignItems: "center",
          width: "100%"
        }}
        divider
      >
        <Stack direction="row" spacing={2}>
          <span>Open all links</span>
        </Stack>
      </MenuItem>
      <MenuItem
        onClick={handleClose}
        style={{
          width: "100%"
        }}
      >
        <Stack direction="row" spacing={2}>
          <span>
            COMMUNICATES WITH
            <ArrowForwardIcon style={{ verticalAlign: "middle" }} />
            <Badge badgeContent={20} color="primary">
              Phone
            </Badge>
          </span>
        </Stack>
      </MenuItem>
      <MenuItem
        onClick={handleClose}
        style={{
          width: "100%"
        }}
      >
        <Stack direction="row" spacing={2}>
          <span>
            COMMUNICATES USING{" "}
            <ArrowForwardIcon style={{ verticalAlign: "middle" }} /> Phone
          </span>
        </Stack>
      </MenuItem>
      <MenuItem
        onClick={handleClose}
        style={{
          width: "100%"
        }}
      >
        <Stack direction="row" spacing={2}>
          <span>
            OWNER OF <ArrowForwardIcon style={{ verticalAlign: "middle" }} />{" "}
            CryptoCurrency
          </span>
        </Stack>
      </MenuItem>
    </Menu>
  );
};
