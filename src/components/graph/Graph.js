import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import {GraphFlow} from "./App";
import Box from "@mui/material/Box";


const Graph = () => {
  return (
    <Box sx={{ width: "100%" }}>
      <Stack>
        <Paper
          elevation={5}
          style={{
            height: "93.5vh",
            marginTop: "60px"
          }}
        >
          <GraphFlow/>
        </Paper>
      </Stack>
    </Box>
  );
}
export default Graph;
