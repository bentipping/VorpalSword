import React from "react";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import Stack from "@mui/material/Stack";
import Collapse from "@mui/material/Collapse";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import BusinessIcon from "@mui/icons-material/Business";
import { ImportList } from "./ImportList.js";
import ExploreIcon from "@mui/icons-material/Explore";
import ArticleIcon from "@mui/icons-material/Article";
import { styled } from "@mui/material/styles";
import { memo } from "react";
import useGraphStore from '../../../stores/store';
import { T } from "../../../theme/designTokens.js";



const testData = [
  {
    id: "1234",
    data: { name: "Bhadreshkumar Chetanbhai PATEL", type: "PERSON" }
  },
  { id: "4321", data: { name: "Alexandro CASTILLO", type: "PERSON" } },
  { id: "5678", data: { name: "Ruja IGNATOVA", type: "PERSON" } },
  { id: "8765", data: { name: "Mario FLORES", type: "PERSON" } },
  {
    id: "12341",
    data: { name: "Bhadreshkumar Chetanbhai PATEL - 2", type: "PERSON" }
  },
  { id: "43212", data: { name: "Alexandro CASTILLO - 2", type: "PERSON" } }
];

const testCompanies = [
  { id: "abc", data: { name: "Apple", type: "COMPANY" } },
  { id: "bcd", data: { name: "Google", type: "COMPANY" } },
  { id: "cde", data: { name: "Tesla", type: "COMPANY" } },
  { id: "abcd", data: { name: "Apple", type: "COMPANY" } }
];

const ExpandMore = styled(props => {
  const { expand, ...other } = props;
  return <Collapse {...other} />;
})(({ theme, expand }) => ({
  transform: !expand ? "rotate(0deg)" : "rotate(180deg)",
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest
  })
}));


const SearchPanel = () => {
  const [checked, setChecked] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [checkedImports, setcheckedImports] = React.useState([]);
  const addNodes = useGraphStore((state) => state.addNodes);

  const toggleChecked = id => {
    if (checkedImports.includes(id)) {
      setcheckedImports(checkedImports.filter(check => check != id));
    } else {
      setcheckedImports([...checkedImports, id]);
    }
  };

  return (
    <ClickAwayListener
      onClickAway={() => {
        setChecked(false);
      }}
    >
      <Stack
        spacing={2}
        sx={{
          alignItems: "center",
          width: 450,
          position: "absolute",
          zIndex: 1000,
          marginTop: "20px",
          marginLeft: "35%"
        }}
      >
        <Box
          sx={{
            alignItems: "center",
            width: 450,
            borderRadius: "4px",
            backgroundColor: T.surfaceAlt,
            border: `1px solid ${T.border}`,
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
            overflow: 'hidden'
          }}
        >
          <TextField
            sx={{
              width: "100%",
              "& .MuiInputBase-root": {
                fontSize: "13px",
                color: T.text,
                backgroundColor: T.surfaceAlt,
              },
              "& .MuiOutlinedInput-notchedOutline": {
                border: 'none',
              },
            }}
            size="small"
            margin="none"
            placeholder="Search investigative records..."
            autoComplete="off"
            inputProps={{ "aria-label": "search" }}
            onFocus={() => {
              if (searchTerm.length > 0) setChecked(true);
            }}
            onChange={event => {
              const searchTerm = event.target.value;
              searchTerm.length > 0 ? setChecked(true) : setChecked(false);
              setSearchTerm(searchTerm);
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: T.accent, fontSize: 18 }} />
                </InputAdornment>
              )
            }}
          />
          <Collapse in={checked} timeout="auto">
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                width: 450,
                backgroundColor: T.surface,
                borderTop: `1px solid ${T.border}`,
                minHeight: "150px"
              }}
            >
              <Stack spacing={0} sx={{ width: "100%", backgroundColor: T.surface }}>
                <Stack
                  spacing={0}
                  sx={{
                    width: "100%",
                    height: "60vh",
                    overflowY: "auto",
                    backgroundColor: T.surface,
                    color: T.text
                  }}
                >
                  <ImportList
                    heading="Entities"
                    data={testData}
                    icon={<PersonAddIcon sx={{ color: T.textDim, fontSize: 18 }} />}
                    toggleChecked={toggleChecked}
                    checked={checkedImports}
                  />
                  <ImportList
                    heading="Companies"
                    data={testCompanies}
                    icon={<BusinessIcon sx={{ color: T.textDim, fontSize: 18 }} />}
                    toggleChecked={toggleChecked}
                    checked={checkedImports}
                  />
                </Stack>
                <Divider sx={{ borderColor: T.border }} />
                <Stack
                  spacing={1}
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  sx={{ p: 1.5, borderTop: `1px solid ${T.border}` }}
                >
                  <Button
                    variant="contained"
                    fullWidth
                    size="small"
                    sx={{
                      bgcolor: T.accent,
                      textTransform: 'none',
                      fontSize: '13px',
                      "&:hover": { bgcolor: "#3a64b3" }
                    }}
                    onClick={() => {
                      setChecked(false);
                      addNodes(testCompanies
                        .concat(testData)
                        .filter(node => checkedImports.includes(node.id)));
                      setcheckedImports([]);
                    }}
                  >
                    Import Selected
                  </Button>
                  <Button
                    variant="outlined"
                    fullWidth
                    size="small"
                    sx={{
                      color: T.textDim,
                      borderColor: T.border,
                      textTransform: 'none',
                      fontSize: '13px'
                    }}
                    onClick={() => {
                      setChecked(false);
                      addNodes(testData.concat(testCompanies));
                      setcheckedImports([]);
                    }}
                  >
                    Add All
                  </Button>
                </Stack>
              </Stack>
            </Box>
          </Collapse>
        </Box>
      </Stack>
    </ClickAwayListener>
  );
};
export default memo(SearchPanel);
