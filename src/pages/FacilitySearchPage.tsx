import React, { useState } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { Button } from '@/components/common/Button';
import { searchFacilities } from '@/api/facilities';
import { FacilitySearchFilterForm } from '@/features/facilities/FacilitySearchFilterForm';
import { FacilityTable } from '@/features/facilities/FacilityTable';
import { ROUTES } from '@/routes/paths';
import type { FacilitySearchFilters } from '@/types/facilities';

const DEFAULT_FILTERS: FacilitySearchFilters = {
  facilityCode: '',
  facilityNameKanji: '',
  facilityNameKana: '',
  postalCode: '',
  address: '',
  prefecture: '',
  phoneNumber: '',
  classification: '',
  page: 1,
  pageSize: 10,
  sort: 'facilityCode',
  order: 'asc',
};

export const FacilitySearchPage: React.FC = () => {
  const { t } = useTranslation();
  const [filters, setFilters] =
    useState<FacilitySearchFilters>(DEFAULT_FILTERS);
  const [selectedRowCodes, setSelectedRowCodes] = useState<string[]>([]);

  const { data: searchData, isFetching } = useQuery({
    queryKey: ['facilities', filters],
    queryFn: () => searchFacilities(filters),
    placeholderData: keepPreviousData,
  });

  const facilities = searchData?.data || [];
  const pagination = searchData?.pagination || {
    page: filters.page || 1,
    pageSize: filters.pageSize || 10,
    totalCount: 0,
    totalPages: 1,
  };

  const handleSearch = (newFilters: FacilitySearchFilters) => {
    setFilters(newFilters);
    setSelectedRowCodes([]);
  };

  const handleClear = () => {
    setFilters(DEFAULT_FILTERS);
    setSelectedRowCodes([]);
  };

  const handlePageChange = (newPage: number) => {
    setFilters((prev) => ({ ...prev, page: newPage }));
  };

  const handleSelectCode = (code: string) => {
    setSelectedRowCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  };

  const handleSelectAll = () => {
    setSelectedRowCodes(facilities.map((f) => f.facilityCode));
  };

  const handleDeselectAll = () => {
    setSelectedRowCodes([]);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setFilters((prev) => ({ ...prev, pageSize: newPageSize, page: 1 }));
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        background: 'rgba(255, 255, 255, 0.92)',
        borderColor: '#d9e4ee',
        borderRadius: '1.5rem',
        p: { xs: 2, sm: 3, md: 3.5 },
        boxShadow: '0 18px 50px rgba(22, 67, 111, 0.12)',
        backdropFilter: 'blur(16px)',
        width: '100%',
      }}
    >
      {/* Header Bar */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          mb: 3,
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        <Box>
          <Chip
            label={t('facilitySearch.eyebrow')}
            size="small"
            sx={{
              color: '#075ec5',
              backgroundColor: '#e6f2ff',
              border: '1px solid #cbe4ff',
              borderRadius: '999px',
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              mb: 1,
            }}
          />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '1.5rem', sm: '2rem', md: '2.2rem' },
              fontWeight: 800,
              color: '#102d4e',
              letterSpacing: '-0.03em',
            }}
          >
            {t('facilitySearch.title')}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: '#60758a', mt: 0.5, fontSize: '0.92rem' }}
          >
            {t('facilitySearch.subtitle')}
          </Typography>
        </Box>

        <Button component={RouterLink} to={ROUTES.menu} variant="menu">
          {t('facilitySearch.menuBtn')}
        </Button>
      </Box>

      {/* Filter Form Card */}
      <Paper
        variant="outlined"
        sx={{
          backgroundColor: '#ffffff',
          borderColor: '#d9e4ee',
          borderRadius: '1.1rem',
          p: { xs: 2, sm: 2.5 },
          mb: 2.5,
          boxShadow: '0 8px 24px rgba(22, 67, 111, 0.04)',
        }}
      >
        <FacilitySearchFilterForm
          initialFilters={filters}
          onSearch={handleSearch}
          onClear={handleClear}
          isLoading={isFetching}
        />
      </Paper>

      {/* Table Card */}
      <Paper
        variant="outlined"
        sx={{
          backgroundColor: '#ffffff',
          borderColor: '#d9e4ee',
          borderRadius: '1.1rem',
          p: { xs: 2, sm: 2.5 },
          boxShadow: '0 8px 24px rgba(22, 67, 111, 0.04)',
        }}
      >
        <FacilityTable
          facilities={facilities}
          totalCount={pagination.totalCount}
          currentPage={filters.page || 1}
          totalPages={pagination.totalPages}
          pageSize={filters.pageSize || 10}
          selectedCodes={selectedRowCodes}
          filters={filters}
          onSelectCode={handleSelectCode}
          onSelectAll={handleSelectAll}
          onDeselectAll={handleDeselectAll}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          isLoading={isFetching}
        />
      </Paper>
    </Paper>
  );
};
