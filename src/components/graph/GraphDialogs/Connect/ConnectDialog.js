import * as React from "react";
import { T } from "../../../../theme/designTokens";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import ConnectDialogSelect from "./ConnectDialogType";
import ConnectMultipleSelect from "./ConnectMultipleSelect";
import Stack from "@mui/material/Stack";
import AddLinkIcon from "@mui/icons-material/AddLink";
import Slide from "@mui/material/Slide";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import { NodeIcon } from "../../Elements/NodeTypes.js";
import MultipleStopIcon from "@mui/icons-material/MultipleStop";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Paper from "@mui/material/Paper";
import { Grid, Typography } from "@mui/material";
import ConnectDateTimePicker from "./ConnectDateTimePicker";
import Checkbox from "@mui/material/Checkbox";
import Alert from "@mui/material/Alert";
const dayjs = require("dayjs");
var utc = require("dayjs/plugin/utc");
var timezone = require("dayjs/plugin/timezone"); // dependent on utc plugin
import {
  connectionTypeOptions,
  connectionClassificationsOptions,
  connectionRestrictionsOptions
} from '../../../../app/settings.js'

dayjs.extend(utc);
dayjs.extend(timezone);



const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const CustomPaper = props => {
  return <Paper elevation={20} {...props} />;
};


export default function ConnectDialog({
  connectionOpen,
  connectionSetOpen,
  edgeParams,
  addConnection
}) {
  if (!edgeParams) return null;

  const [enableTime, setEnableTime] = React.useState(false);
  const [direction, setDirection] = React.useState("to");
  const [linkValue, setLinkValue] = React.useState(
    connectionTypeOptions[0].name
  );
  const [classificationValue, setClassificationValue] = React.useState(
    connectionClassificationsOptions[0].name
  );
  const [restrictionValue, setRestrictionValue] = React.useState([]);
  const [startDate, setStartDate] = React.useState(
    dayjs()
      .tz("UTC")
      .format()
  );
  const [endDate, setEndDate] = React.useState(
    dayjs()
      .tz("UTC")
      .format()
  );
  const handleClose = () => connectionSetOpen(false);

  const source = edgeParams.source;
  const target = edgeParams.target;
  if (source == null || target == null) {
    return null;
  }
  return (
    <div>
      <Dialog
        open={connectionOpen}
        onClose={handleClose}
        TransitionComponent={Transition}
        hideBackdrop={true}
        PaperComponent={CustomPaper}
        fullWidth={true}
        maxWidth={false}
        style={{ borderRadius: T.radius }}
        className="connectDialog"
        sx={{
          "& .MuiDialog-container": {
            "& .MuiPaper-root": {
              width: "100%",
              maxWidth: "600px",
              minWidth: "600px",
              backgroundColor: T.surface,
              border: `1px solid ${T.border}`,
              backgroundImage: "none"
            }
          }
        }}
      >
        <DialogTitle
          style={{ color: T.text, padding: "12px 16px", borderBottom: `1px solid ${T.border}` }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <AddLinkIcon style={{ color: T.accent, fontSize: 18 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Add New Link
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent style={{ padding: "0px" }}>
          <Box sx={{ p: 2, width: '100%' }}>
            {/* Discovery Header - Compact */}
            <Stack
              direction="row"
              justifyContent="center"
              alignItems="center"
              spacing={3}
              sx={{ color: T.text, mb: 1.5, width: '100%' }}
            >
              <NodeIcon type={source.data.type} size={18} />

              <FormControl size="small" sx={{ minWidth: 100 }}>
                <InputLabel
                  id="direction-input"
                  sx={{ color: T.accent, textAlign: "center", fontSize: '12px' }}
                >
                  Direction
                </InputLabel>
                <Select
                  labelId="direction-input"
                  value={direction}
                  label="Direction"
                  size="small"
                  onChange={change => {
                    setDirection(change.target.value);
                  }}
                  sx={{ height: 32 }}
                >
                  <MenuItem value={"to"} sx={{ justifyContent: "center" }}>
                    <ArrowForwardIcon sx={{ fontSize: 18 }} />
                  </MenuItem>
                  <MenuItem value={"from"} sx={{ justifyContent: "center" }}>
                    <ArrowBackIcon sx={{ fontSize: 18 }} />
                  </MenuItem>
                  <MenuItem value={"both"} sx={{ justifyContent: "center" }}>
                    <MultipleStopIcon sx={{ fontSize: 18 }} />
                  </MenuItem>
                </Select>
              </FormControl>

              <NodeIcon type={target.data.type} size={18} />
            </Stack>

            <Stack
              direction="row"
              justifyContent="center"
              alignItems="center"
              spacing={1.5}
              sx={{
                color: T.textDim,
                mb: 2.5,
                display: "flex",
                alignItems: "center",
                width: "100%"
              }}
            >
              <Typography
                sx={{
                  color: "white",
                  textAlign: "right",
                  fontSize: 13,
                  fontWeight: 600,
                  flex: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              >
                {source.data.name}
              </Typography>

              <Typography
                sx={{
                  fontStyle: "italic",
                  color: T.accent,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  fontSize: '10px',
                  letterSpacing: '0.08em',
                  px: 1,
                  bgcolor: T.accentDim,
                  borderRadius: '4px',
                  py: 0.25
                }}
              >
                {linkValue}
              </Typography>

              <Typography
                sx={{
                  color: "white",
                  textAlign: "left",
                  fontSize: 13,
                  fontWeight: 600,
                  flex: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              >
                {target.data.name}
              </Typography>
            </Stack>

            <Stack spacing={1}>
              <Grid container spacing={1.5} alignItems="center" sx={{ width: '100%', margin: 0 }}>
                <Grid item xs={3}>
                  <Typography sx={{ color: T.textFaint, fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>Link Type</Typography>
                </Grid>
                <Grid item xs={9}>
                  <ConnectDialogSelect
                    value={linkValue}
                    onChange={(change, val) => {
                      setLinkValue(val.name);
                    }}
                    options={connectionTypeOptions}
                    multiple={false}
                  />
                </Grid>
              </Grid>

              <Grid container spacing={1.5} alignItems="center" sx={{ width: '100%', margin: 0 }}>
                <Grid item xs={3}>
                  <Typography sx={{ color: T.textFaint, fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>Classification</Typography>
                </Grid>
                <Grid item xs={9}>
                  <ConnectDialogSelect
                    value={classificationValue}
                    onChange={(change, val) => {
                      setClassificationValue(val.name);
                    }}
                    options={connectionClassificationsOptions}
                    multiple={false}
                  />
                </Grid>
              </Grid>

              <Grid container spacing={1.5} alignItems="center" sx={{ width: '100%', margin: 0 }}>
                <Grid item xs={3}>
                  <Typography sx={{ color: T.textFaint, fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>Restrictions</Typography>
                </Grid>
                <Grid item xs={9}>
                  <ConnectMultipleSelect
                    value={restrictionValue}
                    onChange={(change, val) => {
                      setRestrictionValue(val);
                    }}
                    options={connectionRestrictionsOptions}
                  />
                </Grid>
              </Grid>

              <Grid container spacing={1.5} alignItems="center" sx={{ width: '100%', margin: 0 }}>
                <Grid item xs={3}>
                  <Typography sx={{ color: T.textFaint, fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>Time Enabled</Typography>
                </Grid>
                <Grid item xs={9}>
                  <Checkbox
                    color="primary"
                    checked={enableTime}
                    onChange={() => setEnableTime(!enableTime)}
                    sx={{ p: 0.5, color: T.border }}
                  />
                </Grid>
              </Grid>
            </Stack>

            {enableTime && (
              <Stack spacing={1} sx={{ mt: 1.5 }}>
                <Grid container spacing={1.5} alignItems="center" sx={{ width: '100%', margin: 0 }}>
                  <Grid item xs={3}>
                    <Typography sx={{ color: T.textFaint, fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>Start Date</Typography>
                  </Grid>
                  <Grid item xs={9}>
                    <ConnectDateTimePicker
                      inputFormat="dd/MM/yyyy"
                      disabled={!enableTime}
                      onChange={val =>
                        setStartDate(
                          dayjs(val)
                            .tz("UTC")
                            .format()
                        )
                      }
                    />
                  </Grid>
                </Grid>
                <Grid container spacing={1.5} alignItems="center" sx={{ width: '100%', margin: 0 }}>
                  <Grid item xs={3}>
                    <Typography sx={{ color: T.textFaint, fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>End Date</Typography>
                  </Grid>
                  <Grid item xs={9}>
                    <ConnectDateTimePicker
                      inputFormat="dd/MM/yyyy"
                      disabled={!enableTime}
                      onChange={val =>
                        setEndDate(
                          dayjs(val)
                            .tz("UTC")
                            .format()
                        )
                      }
                    />
                  </Grid>
                </Grid>
              </Stack>
            )}

            {/* Warning - Compact */}
            <Box sx={{ mt: 2 }}>
              <Alert
                severity="warning"
                sx={{
                  bgcolor: 'rgba(255, 171, 0, 0.05)',
                  color: '#FFAB00',
                  border: `1px solid rgba(255, 171, 0, 0.2)`,
                  '& .MuiAlert-icon': { color: '#FFAB00' },
                  fontSize: '11px',
                  py: 0
                }}
              >
                Relationship type discrepancy: check investigative policy.
              </Alert>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 2, py: 1, borderTop: `1px solid ${T.border}`, minHeight: '48px' }}>
          <Button
            variant="outlined"
            size="small"
            sx={{ color: T.textDim, borderColor: T.border, textTransform: 'none', fontSize: '13px' }}
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            size="small"
            sx={{ bgcolor: T.accent, textTransform: 'none', px: 2, fontSize: '13px', "&:hover": { bgcolor: "#3a64b3" } }}
            onClick={() => {
              let sourceId = edgeParams.source.id;
              let targetId = edgeParams.target.id;
              const edge = {
                label: linkValue,
                source: sourceId,
                target: targetId,
                type: "floating",
                classification: classificationValue,
                restrictions: restrictionValue
              };
              if (direction == "from") {
                edge.target = edgeParams.source.id;
                edge.source = edgeParams.target.id;
              }
              if (enableTime) {
                edge.startDate = startDate;
                edge.endDate = endDate;
              }
              addConnection(edge);
              if (direction == "both") {
                let temp = edge.target;
                edge.target = edge.source;
                edge.source = temp;
                addConnection(edge);
              }
              handleClose();
            }}
          >
            Add Link
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
