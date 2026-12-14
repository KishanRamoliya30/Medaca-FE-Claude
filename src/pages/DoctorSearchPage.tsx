import React, { useState } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { Button } from '@/components/common/Button';
import { searchDoctors } from '@/api/doctors';
import { DoctorSearchFilterForm } from '@/features/doctors/DoctorSearchFilterForm';
import { DoctorTable } from '@/features/doctors/DoctorTable';
import { ROUTES } from '@/routes/paths';
import type { DoctorSearchFilters } from '@/types/doctors';

const DEFAULT_FILTERS: DoctorSearchFilters = {
  doctorCode: '',
  doctorNameKanji: '',
  doctorNameKana: '',
  facilityCode: '',
  facilityNameKanji: '',
  facilityNameKana: '',
  prefecture: '',
  specialty: '',
  clinicalDepartment: '',
  position: '',
  graduationUniversity: '',
  includeRetired: false,
  page: 1,
  pageSize: 10,
  sort: 'doctorCode',
  order: 'asc',
};

export const DoctorSearchPage: React.FC = () => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<DoctorSearchFilters>(DEFAULT_FILTERS);
  const [selectedRowCodes, setSelectedRowCodes] = useState<string[]>([]);

  const { data: searchData, isFetching } = useQuery({
    queryKey: ['doctors', filters],
    queryFn: () => searchDoctors(filters),
    placeholderData: keepPreviousData,
  });

  const doctors = searchData?.data || [];
  const pagination = searchData?.pagination || {
    page: filters.page || 1,
    pageSize: filters.pageSize || 10,
    totalCount: 0,
    totalPages: 1,
  };

  const handleSearch = (newFilters: DoctorSearchFilters) => {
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
    setSelectedRowCodes(doctors.map((d) => d.doctorCode));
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
            label={t('doctorSearch.eyebrow')}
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
            {t('doctorSearch.title')}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: '#60758a', mt: 0.5, fontSize: '0.92rem' }}
          >
            {t('doctorSearch.subtitle')}
          </Typography>
        </Box>

        <Button component={RouterLink} to={ROUTES.menu} variant="menu">
          {t('doctorSearch.menuBtn')}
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
        <DoctorSearchFilterForm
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
        <DoctorTable
          doctors={doctors}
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
