import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

interface TableData {
  entityName: string;
  entityType: string;
}

interface BaseTableProps {
  headers?: string[];
  rows?: TableData[];
}


const BaseTable: React.FC<BaseTableProps> = ({
  headers = [],
  rows = []
}) => {
  return (
    <TableContainer component={Paper} className="baseTable">
      <Table sx={{ color: 'white' }} aria-label="Similar Entities">
        <TableHead>
          <TableRow>
            {headers.map((header, index) => (
              <TableCell key={index} sx={{ color: 'white' }}>
                {header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.entityName}
              sx={{
                '&:last-child td, &:last-child th': { border: 0 },
                color: 'white',
                '&:hover': {
                  backgroundColor: 'darkgrey',
                },
              }}
            >
              <TableCell component="th" scope="row" sx={{ color: 'white' }}>
                {row.entityName}
              </TableCell>
              <TableCell sx={{ color: 'white' }}>
                {row.entityType}
              </TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default BaseTable;
