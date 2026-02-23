import * as React from 'react';
import { styled } from '@mui/material/styles';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';
import MuiAccordionSummary, {
  AccordionSummaryProps,
  accordionSummaryClasses,
} from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import useGraphStore from '../../../stores/store';

import { T } from '../../../theme/designTokens';

const Accordion = styled((props: AccordionProps) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${T.border}`,
  backgroundColor: T.surfaceAlt,
  color: T.text,
  '&:not(:last-child)': {
    borderBottom: 0,
  },
  '&::before': {
    display: 'none',
  },
}));

const AccordionSummary = styled((props: AccordionSummaryProps) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: '0.7rem', color: T.textDim }} />}
    {...props}
  />
))(({ theme }) => ({
  flexDirection: 'row-reverse',
  color: T.text,
  minHeight: '36px',
  maxHeight: '36px',
  [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]:
  {
    transform: 'rotate(90deg)',
  },
  [`& .${accordionSummaryClasses.content}`]: {
    marginLeft: theme.spacing(1),
    margin: '4px 0',
  },
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: '12px 16px',
  borderTop: `1px solid ${T.border}`,
  backgroundColor: T.surface,
  color: T.textDim,
}));


export default function PropertiesAccordions() {
  const nodes = useGraphStore((state) => state.nodes);

  const selectedNodes = nodes
    .filter((node) => node.selected)
    .sort((a, b) =>
      String(a.data?.name || a.data?.label || "").localeCompare(String(b.data?.name || b.data?.label || ""))
    );

  const [expanded, setExpanded] = React.useState<string | false>(false);

  // Depend only on stable IDs to prevent infinite loop
  const selectedIds = React.useMemo(
    () => selectedNodes.map((n) => n.id).join(","),
    [selectedNodes]
  );

  React.useEffect(() => {
    if (selectedNodes.length > 0) {
      setExpanded(`panel-${selectedNodes[0].id || 0}`);
    } else {
      setExpanded(false);
    }
  }, [selectedIds]); // <- only re-run when IDs change

  const handleChange =
    (panel: string) => (_event: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded(newExpanded ? panel : false);
    };

  return (
    <div
      style={{
        backgroundColor: T.surfaceAlt,
        color: T.text,
        minHeight: '100%',
        padding: '0px',
      }}
    >
      {selectedNodes.length === 0 ? (
        <Typography
          sx={{
            p: 3,
            textAlign: 'center',
            color: T.textFaint,
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}
        >
          No nodes selected
        </Typography>
      ) : (
        selectedNodes.map((node, idx) => {
          const panelId = `panel-${node.id || idx}`;
          return (
            <Accordion
              key={panelId}
              expanded={expanded === panelId}
              onChange={handleChange(panelId)}
            >
              <AccordionSummary aria-controls={`${panelId}-content`} id={`${panelId}-header`}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>
                  {String(node.data?.name || node.data?.label || 'Untitled Node')}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography sx={{ fontSize: '13px', lineHeight: 1.6 }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.
                </Typography>
              </AccordionDetails>
            </Accordion>
          );
        })
      )}
    </div>
  );
}



