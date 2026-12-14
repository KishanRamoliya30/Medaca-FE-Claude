import React from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

interface DoctorPaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (newPageSize: number) => void;
  isLoading?: boolean;
}

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

export const DoctorPagination: React.FC<DoctorPaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  totalCount,
  onPageChange,
  onPageSizeChange,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  const startIndex = totalCount > 0 ? (currentPage - 1) * pageSize + 1 : 0;
  const endIndex = Math.min(currentPage * pageSize, totalCount);

  const pages: number[] = [];
  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 2,
        flexWrap: 'wrap',
        pt: 2,
        borderTop: '1px solid #e6f0fa',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          flexWrap: 'wrap',
        }}
      >
        <Typography variant="body2" sx={{ color: '#102d4e', fontWeight: 700 }}>
          {t('doctorPagination.rowsPerPage')}
        </Typography>

        <Select
          id="doc-rows-per-page"
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          disabled={isLoading}
          size="small"
          sx={{
            minWidth: 70,
            height: 36,
            borderRadius: '0.65rem',
            backgroundColor: '#ffffff',
            fontSize: '0.85rem',
            fontWeight: 750,
            color: '#102d4e',
            '& fieldset': { borderColor: '#cce0f5' },
          }}
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <MenuItem key={size} value={size} sx={{ fontSize: '0.85rem' }}>
              {size}
            </MenuItem>
          ))}
        </Select>

        <Typography
          variant="body2"
          sx={{ color: 'text.secondary', fontSize: '0.84rem' }}
        >
          {t('doctorPagination.summary', {
            start: startIndex,
            end: endIndex,
            total: totalCount,
          })}
        </Typography>
      </Box>

      <Box
        component="nav"
        aria-label="Pagination Navigation"
        sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
      >
        <Button
          type="button"
          size="small"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1 || isLoading}
          title={t('doctorPagination.prev')}
          aria-label={t('doctorPagination.prev')}
          sx={{
            minWidth: 36,
            height: 36,
            p: 0,
            borderRadius: '0.65rem',
            border: '1px solid #d0dfef',
            color: '#1d3e61',
            backgroundColor: '#ffffff',
            '&:hover': {
              backgroundColor: '#f0f7ff',
              borderColor: '#9dcbfb',
              color: '#075ec5',
            },
          }}
        >
          <ChevronLeftIcon fontSize="small" />
        </Button>

        {startPage > 1 && (
          <>
            <Button
              type="button"
              size="small"
              onClick={() => onPageChange(1)}
              disabled={isLoading}
              sx={{
                minWidth: 36,
                height: 36,
                borderRadius: '0.65rem',
                border: '1px solid #d0dfef',
                color: '#1d3e61',
                backgroundColor: '#ffffff',
                fontWeight: 700,
              }}
            >
              1
            </Button>
            {startPage > 2 && (
              <Typography
                variant="body2"
                sx={{ px: 0.5, color: 'text.secondary', fontWeight: 700 }}
              >
                …
              </Typography>
            )}
          </>
        )}

        {pages.map((page) => {
          const isActive = page === currentPage;
          return (
            <Button
              key={page}
              type="button"
              size="small"
              onClick={() => onPageChange(page)}
              disabled={isLoading}
              sx={{
                minWidth: 36,
                height: 36,
                borderRadius: '0.65rem',
                fontWeight: 700,
                border: isActive ? '1px solid #0878f9' : '1px solid #d0dfef',
                color: isActive ? '#ffffff' : '#1d3e61',
                background: isActive
                  ? 'linear-gradient(135deg, #0878f9, #075ec5)'
                  : '#ffffff',
                boxShadow: isActive
                  ? '0 4px 14px rgba(8, 120, 249, 0.3)'
                  : 'none',
                '&:hover': {
                  background: isActive
                    ? 'linear-gradient(135deg, #0878f9, #075ec5)'
                    : '#f0f7ff',
                },
              }}
            >
              {page}
            </Button>
          );
        })}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && (
              <Typography
                variant="body2"
                sx={{ px: 0.5, color: 'text.secondary', fontWeight: 700 }}
              >
                …
              </Typography>
            )}
            <Button
              type="button"
              size="small"
              onClick={() => onPageChange(totalPages)}
              disabled={isLoading}
              sx={{
                minWidth: 36,
                height: 36,
                borderRadius: '0.65rem',
                border: '1px solid #d0dfef',
                color: '#1d3e61',
                backgroundColor: '#ffffff',
                fontWeight: 700,
              }}
            >
              {totalPages}
            </Button>
          </>
        )}

        <Button
          type="button"
          size="small"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages || totalPages <= 1 || isLoading}
          title={t('doctorPagination.next')}
          aria-label={t('doctorPagination.next')}
          sx={{
            minWidth: 36,
            height: 36,
            p: 0,
            borderRadius: '0.65rem',
            border: '1px solid #d0dfef',
            color: '#1d3e61',
            backgroundColor: '#ffffff',
            '&:hover': {
              backgroundColor: '#f0f7ff',
              borderColor: '#9dcbfb',
              color: '#075ec5',
            },
          }}
        >
          <ChevronRightIcon fontSize="small" />
        </Button>
      </Box>
    </Box>
  );
};
