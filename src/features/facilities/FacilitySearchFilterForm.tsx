import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { Button } from '@/components/common/Button';
import type { FacilitySearchFilters } from '@/types/facilities';

interface FacilitySearchFilterFormProps {
  initialFilters: FacilitySearchFilters;
  onSearch: (filters: FacilitySearchFilters) => void;
  onClear: () => void;
  isLoading?: boolean;
}

const PREFECTURE_KEYS = [
  { value: '', labelKey: 'facilityFilter.allPrefectures' },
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

const CLASSIFICATION_KEYS = [
  { value: '', labelKey: 'facilityFilter.allClassifications' },
  { value: 'General', labelKey: 'facilityFilter.classGeneral' },
  { value: 'University', labelKey: 'facilityFilter.classUniversity' },
  { value: 'Public', labelKey: 'facilityFilter.classPublic' },
  { value: 'Research', labelKey: 'facilityFilter.classResearch' },
];

export const FacilitySearchFilterForm: React.FC<
  FacilitySearchFilterFormProps
> = ({ initialFilters, onSearch, onClear, isLoading = false }) => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<FacilitySearchFilters>(initialFilters);

  const handleChange = (field: keyof FacilitySearchFilters, value: string) => {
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
    const cleared: FacilitySearchFilters = {
      facilityCode: '',
      facilityName: '',
      postalCode: '',
      address: '',
      prefecture: '',
      phoneNumber: '',
      classification: '',
      page: 1,
      pageSize: initialFilters.pageSize || 10,
      sort: initialFilters.sort || 'facilityCode',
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
        {/* Field 1: Facility Code */}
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
            {t('facilityFilter.facilityCode')}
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

        {/* Field 2: Postal Code */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="postalCode"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('facilityFilter.postalCode')}
          </FormLabel>
          <TextField
            id="postalCode"
            size="small"
            value={filters.postalCode || ''}
            onChange={(e) => handleChange('postalCode', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 3: Facility Name */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="facilityName"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('facilityFilter.facilityName')}
          </FormLabel>
          <TextField
            id="facilityName"
            size="small"
            value={filters.facilityName || ''}
            onChange={(e) => handleChange('facilityName', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 4: Address */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="address"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('facilityFilter.address')}
          </FormLabel>
          <TextField
            id="address"
            size="small"
            value={filters.address || ''}
            onChange={(e) => handleChange('address', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 5: Prefecture */}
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
            {t('facilityFilter.prefecture')}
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

        {/* Field 6: Phone Number */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="phoneNumber"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('facilityFilter.phoneNumber')}
          </FormLabel>
          <TextField
            id="phoneNumber"
            size="small"
            value={filters.phoneNumber || ''}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 7: Classification */}
        <FormControl fullWidth size="small">
          <FormLabel
            htmlFor="classification"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              mb: 0.3,
            }}
          >
            {t('facilityFilter.classification')}
          </FormLabel>
          <Select
            id="classification"
            size="small"
            value={filters.classification || ''}
            onChange={(e) =>
              handleChange('classification', e.target.value as string)
            }
            sx={{
              borderRadius: '0.6rem',
              backgroundColor: '#fbfdff',
              minHeight: 38,
              height: 38,
            }}
          >
            {CLASSIFICATION_KEYS.map((cls) => (
              <MenuItem
                key={cls.value}
                value={cls.value}
                sx={{ fontSize: '0.85rem' }}
              >
                {t(cls.labelKey)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Form Action Footer Bar */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: 1.25,
          mt: 2.5,
          pt: 2,
          borderTop: '1px solid #eaf1f8',
        }}
      >
        <Button
          type="button"
          variant="clear"
          onClick={handleClear}
          disabled={isLoading}
          sx={{ minWidth: 96 }}
        >
          {t('facilityFilter.clearBtn')}
        </Button>
        <Button
          type="submit"
          variant="search"
          isLoading={isLoading}
          disabled={isLoading}
          sx={{ minWidth: 96 }}
        >
          {isLoading
            ? t('facilityFilter.searchingBtn')
            : t('facilityFilter.searchBtn')}
        </Button>
      </Box>
    </Box>
  );
};
