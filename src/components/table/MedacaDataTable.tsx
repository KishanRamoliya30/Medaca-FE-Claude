import React from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import { DoctorPagination } from '@/features/doctors/DoctorPagination';
import { ExportDropdown } from '@/components/common/ExportDropdown';

export interface MedacaColumn<T> {
  key: string;
  title: React.ReactNode;
  render: (item: T, index: number) => React.ReactNode;
  headerStyle?: React.CSSProperties;
  cellStyle?: React.CSSProperties;
  className?: string;
}

export interface MedacaExportOptions {
  onExportSelected?: (format: 'csv' | 'xlsx') => void;
  onExportAll?: (format: 'csv' | 'xlsx') => void;
  isExporting?: boolean;
  selectedLabel?: string;
  allLabel?: string;
}

export interface MedacaDataTableProps<T> {
  columns: MedacaColumn<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  selectable?: boolean;
  selectedKeys?: string[];
  onSelectKey?: (key: string) => void;
  onSelectAll?: () => void;
  onDeselectAll?: () => void;
  isLoading?: boolean;
  loadingText?: string;
  emptyText?: string;
  mobileCardRender?: (
    item: T,
    isSelected: boolean,
    onSelectKey: () => void,
  ) => React.ReactNode;
  totalCount?: number;
  currentPage?: number;
  totalPages?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (newPageSize: number) => void;
  exportOptions?: MedacaExportOptions;
  className?: string;
}

export function MedacaDataTable<T>({
  columns,
  data,
  keyExtractor,
  selectable = false,
  selectedKeys = [],
  onSelectKey,
  onSelectAll,
  onDeselectAll,
  isLoading = false,
  loadingText,
  emptyText,
  mobileCardRender,
  totalCount = 0,
  currentPage = 1,
  totalPages = 1,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
  exportOptions,
}: MedacaDataTableProps<T>) {
  const { t } = useTranslation();

  const isAllSelected =
    data.length > 0 &&
    data.every((item) => selectedKeys.includes(keyExtractor(item)));

  const handleMasterCheckboxChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (e.target.checked) {
      if (onSelectAll) onSelectAll();
    } else {
      if (onDeselectAll) onDeselectAll();
    }
  };

  const selectedCount = selectedKeys.length;

  return (
    <Box sx={{ width: '100%' }}>
      {/* Top Action Bar (Selected count + Export dropdowns) */}
      {(selectedCount > 0 || exportOptions?.onExportAll) && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 1.5,
            gap: 1.5,
            flexWrap: 'wrap',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {selectedCount > 0 && (
              <Chip
                label={t('doctorTable.selectedCount', { count: selectedCount })}
                size="small"
                sx={{
                  backgroundColor: '#f0f6fc',
                  borderColor: '#d5e4f5',
                  color: '#102d4e',
                  fontWeight: 750,
                  fontSize: '0.82rem',
                  borderStyle: 'solid',
                  borderWidth: 1,
                }}
              />
            )}
          </Box>

          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto' }}
          >
            {selectedCount > 0 && exportOptions?.onExportSelected && (
              <ExportDropdown
                label={
                  exportOptions.selectedLabel ||
                  t('doctorTable.exportSelected', { count: selectedCount })
                }
                variant="export-selected"
                onExport={exportOptions.onExportSelected}
                isExporting={exportOptions.isExporting}
              />
            )}

            {exportOptions?.onExportAll && (
              <ExportDropdown
                label={
                  exportOptions.allLabel ||
                  t('doctorTable.exportAll', { total: totalCount })
                }
                variant="export"
                onExport={exportOptions.onExportAll}
                disabled={data.length === 0}
                isExporting={exportOptions.isExporting}
              />
            )}
          </Box>
        </Box>
      )}

      {/* Desktop / Tablet Grid View */}
      <Paper
        variant="outlined"
        sx={{
          borderRadius: '0.75rem',
          borderColor: '#d9e4ee',
          overflow: 'hidden',
          display: { xs: 'none', md: 'block' },
        }}
      >
        <TableContainer sx={{ maxWidth: '100%' }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f4f8fc' }}>
                {selectable && (
                  <TableCell
                    padding="checkbox"
                    sx={{
                      width: 44,
                      minWidth: 44,
                      textAlign: 'center',
                      verticalAlign: 'middle',
                    }}
                  >
                    <Checkbox
                      size="small"
                      checked={isAllSelected}
                      onChange={handleMasterCheckboxChange}
                      disabled={data.length === 0 || isLoading}
                      sx={{
                        color: '#0878f9',
                        '&.Mui-checked': { color: '#0878f9' },
                      }}
                    />
                  </TableCell>
                )}
                {columns.map((col) => (
                  <TableCell
                    key={col.key}
                    style={col.headerStyle}
                    sx={{
                      fontWeight: 750,
                      color: '#102d4e',
                      fontSize: '0.8rem',
                      letterSpacing: '0.02em',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {col.title}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={columns.length + (selectable ? 1 : 0)}
                    align="center"
                    sx={{ py: 4, color: 'text.secondary' }}
                  >
                    {loadingText || t('common.loading')}
                  </TableCell>
                </TableRow>
              ) : data.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={columns.length + (selectable ? 1 : 0)}
                    align="center"
                    sx={{ py: 4, color: 'text.secondary' }}
                  >
                    {emptyText || t('common.empty')}
                  </TableCell>
                </TableRow>
              ) : (
                data.map((item, idx) => {
                  const key = keyExtractor(item);
                  const isSelected = selectedKeys.includes(key);

                  return (
                    <TableRow
                      key={key}
                      hover
                      sx={{
                        backgroundColor: isSelected
                          ? '#eaf4ff !important'
                          : 'inherit',
                        transition: 'background-color 140ms ease',
                      }}
                    >
                      {selectable && (
                        <TableCell
                          padding="checkbox"
                          sx={{
                            width: 44,
                            minWidth: 44,
                            textAlign: 'center',
                            verticalAlign: 'middle',
                          }}
                        >
                          <Checkbox
                            size="small"
                            checked={isSelected}
                            onChange={() => onSelectKey && onSelectKey(key)}
                            sx={{
                              color: '#0878f9',
                              '&.Mui-checked': { color: '#0878f9' },
                            }}
                          />
                        </TableCell>
                      )}
                      {columns.map((col) => (
                        <TableCell
                          key={col.key}
                          style={col.cellStyle}
                          sx={{ fontSize: '0.84rem', whiteSpace: 'nowrap' }}
                        >
                          {col.render(item, idx)}
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Mobile Card List View */}
      {mobileCardRender && (
        <Box
          sx={{
            display: { xs: 'flex', md: 'none' },
            flexDirection: 'column',
            gap: 1.5,
          }}
        >
          {isLoading ? (
            <Typography
              sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}
            >
              {loadingText || t('common.loading')}
            </Typography>
          ) : data.length === 0 ? (
            <Typography
              sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}
            >
              {emptyText || t('common.empty')}
            </Typography>
          ) : (
            data.map((item) => {
              const key = keyExtractor(item);
              const isSelected = selectedKeys.includes(key);
              return (
                <React.Fragment key={key}>
                  {mobileCardRender(item, isSelected, () =>
                    onSelectKey ? onSelectKey(key) : undefined,
                  )}
                </React.Fragment>
              );
            })
          )}
        </Box>
      )}

      {/* Pagination Footer */}
      {onPageChange && (
        <Box sx={{ mt: 1.5 }}>
          <DoctorPagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalCount={totalCount}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange || (() => {})}
            isLoading={isLoading}
          />
        </Box>
      )}
    </Box>
  );
}
