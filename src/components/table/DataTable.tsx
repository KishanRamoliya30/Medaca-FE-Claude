import type { Key, ReactNode } from 'react';
import TableContainer from '@mui/material/TableContainer';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import { Button } from '@/components/common/Button';
import { Loader } from '@/components/common/Loader';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { Pagination, type PaginationProps } from './Pagination';

export interface Column<T> {
  id: string;
  header: string;
  render: (row: T) => ReactNode;
  sortable?: boolean;
}

export interface Sort {
  columnId: string;
  direction: 'asc' | 'desc';
}

export interface DataTableProps<T> extends PaginationProps {
  rows: readonly T[];
  columns: readonly Column<T>[];
  rowKey: (row: T) => Key;
  caption: string;
  loading?: boolean;
  error?: boolean;
  onRetry?: () => void;
  sort?: Sort;
  onSort?: (sort: Sort) => void;
}

export function DataTable<T>({
  rows,
  columns,
  rowKey,
  caption,
  loading,
  error,
  onRetry,
  sort,
  onSort,
  ...pagination
}: DataTableProps<T>) {
  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: '1rem',
        borderColor: '#d9e4ee',
        overflow: 'hidden',
        backgroundColor: '#ffffff',
      }}
    >
      <TableContainer tabIndex={0} role="region" aria-label={caption}>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  aria-sort={
                    sort?.columnId === column.id
                      ? sort.direction === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : undefined
                  }
                >
                  {column.sortable && onSort ? (
                    <Button
                      variant="action"
                      size="sm"
                      disabled={loading}
                      onClick={() =>
                        onSort({
                          columnId: column.id,
                          direction:
                            sort?.columnId === column.id &&
                            sort.direction === 'asc'
                              ? 'desc'
                              : 'asc',
                        })
                      }
                    >
                      {column.header}
                    </Button>
                  ) : (
                    column.header
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading || error || rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  align="center"
                  sx={{ py: 4 }}
                >
                  {loading ? (
                    <Loader />
                  ) : error ? (
                    <ErrorMessage onRetry={onRetry} />
                  ) : (
                    <EmptyState />
                  )}
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow key={rowKey(row)} hover>
                  {columns.map((column) => (
                    <TableCell key={column.id}>{column.render(row)}</TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ borderTop: '1px solid #d9e4ee' }}>
        <Pagination {...pagination} disabled={loading || pagination.disabled} />
      </Box>
    </Paper>
  );
}
