import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import { Button } from '@/components/common/Button';
import type { DoctorSearchFilters } from '@/types/doctors';

interface DoctorSearchFilterFormProps {
  initialFilters: DoctorSearchFilters;
  onSearch: (filters: DoctorSearchFilters) => void;
  onClear: () => void;
  isLoading?: boolean;
}

const PREFECTURE_KEYS = [
  { value: '', labelKey: 'doctorFilter.allPrefectures' },
  { value: 'Tokyo', labelKey: 'prefectures.Tokyo' },
  { value: 'Kyoto', labelKey: 'prefectures.Kyoto' },
  { value: 'Osaka', labelKey: 'prefectures.Osaka' },
  { value: 'Hiroshima', labelKey: 'prefectures.Hiroshima' },
  { value: 'Aichi', labelKey: 'prefectures.Aichi' },
  { value: 'Hokkaido', labelKey: 'prefectures.Hokkaido' },
  { value: 'Kanagawa', labelKey: 'prefectures.Kanagawa' },
  { value: 'Saitama', labelKey: 'prefectures.Saitama' },
  { value: 'Chiba', labelKey: 'prefectures.Chiba' },
  { value: 'Fukuoka', labelKey: 'prefectures.Fukuoka' },
  { value: 'Hyogo', labelKey: 'prefectures.Hyogo' },
  { value: 'Shizuoka', labelKey: 'prefectures.Shizuoka' },
];

export const DoctorSearchFilterForm: React.FC<DoctorSearchFilterFormProps> = ({
  initialFilters,
  onSearch,
  onClear,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<DoctorSearchFilters>(initialFilters);

  const handleChange = (
    field: keyof DoctorSearchFilters,
    value: string | boolean,
  ) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ ...filters, page: 1 });
  };

  const handleClear = () => {
    const cleared: DoctorSearchFilters = {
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
      pageSize: initialFilters.pageSize || 10,
      sort: initialFilters.sort || 'doctorCode',
      order: initialFilters.order || 'asc',
    };
    setFilters(cleared);
    onClear();
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
          gap: 2,
        }}
      >
        {/* Field 1: Doctor Code */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="doctorCode"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.doctorCode')}
          </FormLabel>
          <TextField
            id="doctorCode"
            size="small"
            value={filters.doctorCode || ''}
            onChange={(e) => handleChange('doctorCode', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 2: Doctor Name Kanji */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="doctorNameKanji"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.doctorNameKanji')}
          </FormLabel>
          <TextField
            id="doctorNameKanji"
            size="small"
            value={filters.doctorNameKanji || ''}
            onChange={(e) => handleChange('doctorNameKanji', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 3: Facility Name Kanji */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="facilityNameKanji"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.facilityNameKanji')}
          </FormLabel>
          <TextField
            id="facilityNameKanji"
            size="small"
            value={filters.facilityNameKanji || ''}
            onChange={(e) => handleChange('facilityNameKanji', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 4: Facility Code */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="facilityCode"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.facilityCode')}
          </FormLabel>
          <TextField
            id="facilityCode"
            size="small"
            value={filters.facilityCode || ''}
            onChange={(e) => handleChange('facilityCode', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 5: Doctor Name Kana */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="doctorNameKana"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.doctorNameKana')}
          </FormLabel>
          <TextField
            id="doctorNameKana"
            size="small"
            value={filters.doctorNameKana || ''}
            onChange={(e) => handleChange('doctorNameKana', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 6: Facility Name Kana */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="facilityNameKana"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.facilityNameKana')}
          </FormLabel>
          <TextField
            id="facilityNameKana"
            size="small"
            value={filters.facilityNameKana || ''}
            onChange={(e) => handleChange('facilityNameKana', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 7: Prefecture */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="prefecture"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.prefecture')}
          </FormLabel>
          <Select
            id="prefecture"
            size="small"
            value={filters.prefecture || ''}
            onChange={(e) =>
              handleChange('prefecture', e.target.value as string)
            }
            sx={{
              borderRadius: '0.6rem',
              backgroundColor: '#fbfdff',
              minHeight: 38,
              height: 38,
            }}
          >
            {PREFECTURE_KEYS.map((pref) => (
              <MenuItem
                key={pref.value}
                value={pref.value}
                sx={{ fontSize: '0.85rem' }}
              >
                {t(pref.labelKey)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Field 8: Specialty */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="specialty"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.specialty')}
          </FormLabel>
          <TextField
            id="specialty"
            size="small"
            value={filters.specialty || ''}
            onChange={(e) => handleChange('specialty', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 9: Clinical Department */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="clinicalDepartment"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.clinicalDepartment')}
          </FormLabel>
          <TextField
            id="clinicalDepartment"
            size="small"
            value={filters.clinicalDepartment || ''}
            onChange={(e) => handleChange('clinicalDepartment', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 10: Graduation University */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="graduationUniversity"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.graduationUniversity')}
          </FormLabel>
          <TextField
            id="graduationUniversity"
            size="small"
            value={filters.graduationUniversity || ''}
            onChange={(e) =>
              handleChange('graduationUniversity', e.target.value)
            }
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 11: Position */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="position"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('doctorFilter.position')}
          </FormLabel>
          <TextField
            id="position"
            size="small"
            value={filters.position || ''}
            onChange={(e) => handleChange('position', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>
      </Box>

      {/* Form Action Footer Bar */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
          mt: 2.5,
          pt: 2,
          borderTop: '1px solid #eaf1f8',
          flexWrap: 'wrap',
        }}
      >
        <FormControlLabel
          control={
            <Checkbox
              checked={filters.includeRetired || false}
              onChange={(e) => handleChange('includeRetired', e.target.checked)}
              sx={{ color: '#0878f9', '&.Mui-checked': { color: '#0878f9' } }}
            />
          }
          label={
            <Typography
              variant="body2"
              sx={{ fontSize: '0.85rem', fontWeight: 650, color: '#102d4e' }}
            >
              {t('doctorFilter.includeRetired')}
            </Typography>
          }
        />

        <Box
          sx={{ display: 'flex', gap: 1.25, width: { xs: '100%', sm: 'auto' } }}
        >
          <Button
            type="button"
            variant="clear"
            onClick={handleClear}
            disabled={isLoading}
            sx={{ flex: { xs: 1, sm: 'none' }, minWidth: 96 }}
          >
            {t('doctorFilter.clearBtn')}
          </Button>
          <Button
            type="submit"
            variant="search"
            isLoading={isLoading}
            disabled={isLoading}
            sx={{ flex: { xs: 1, sm: 'none' }, minWidth: 96 }}
          >
            {isLoading
              ? t('doctorFilter.searchingBtn')
              : t('doctorFilter.searchBtn')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
