import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { PaginationMeta } from '@/types/api';
import { Button } from '@/components/common/Button';
import { Select } from '@/components/forms/Select';

export interface PaginationProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  pageSizes?: readonly number[];
  disabled?: boolean;
}

export function Pagination({
  meta,
  onPageChange,
  onPageSizeChange,
  pageSizes = [10, 25, 50],
  disabled = false,
}: PaginationProps) {
  const { t } = useTranslation();
  const totalPages = Math.max(1, meta.totalPages);

  return (
    <Box
      component="nav"
      aria-label={t('pagination.label')}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        flexWrap: 'wrap',
        p: 2,
      }}
    >
      <Box sx={{ minWidth: 140 }}>
        <Select
          label={t('pagination.pageSize')}
          value={String(meta.pageSize)}
          disabled={disabled}
          options={[...new Set([...pageSizes, meta.pageSize])]
            .sort((a, b) => a - b)
            .map((size) => ({ value: String(size), label: String(size) }))}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
        />
      </Box>

      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {t('pagination.summary', { ...meta, totalPages })}
      </Typography>

      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button
          variant="secondary"
          size="sm"
          disabled={disabled || meta.page <= 1}
          onClick={() => onPageChange(meta.page - 1)}
        >
          {t('pagination.previous')}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={disabled || meta.page >= totalPages}
          onClick={() => onPageChange(meta.page + 1)}
        >
          {t('pagination.next')}
        </Button>
      </Box>
    </Box>
  );
}
