import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import { Button } from '@/components/common/Button';
import type { BiologicalDataSearchFilters } from '@/types/biologicalData';

interface BiologicalDataFilterFormProps {
  initialFilters: BiologicalDataSearchFilters;
  onSearch: (filters: BiologicalDataSearchFilters) => void;
  onClear: () => void;
  isLoading?: boolean;
}

export const BiologicalDataFilterForm: React.FC<
  BiologicalDataFilterFormProps
> = ({ initialFilters, onSearch, onClear, isLoading = false }) => {
  const { t } = useTranslation();
  const [filters, setFilters] =
    useState<BiologicalDataSearchFilters>(initialFilters);

  const handleChange = (
    field: keyof BiologicalDataSearchFilters,
    value: string,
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
    const cleared: BiologicalDataSearchFilters = {
      productCode: '',
      lotNumber: '',
      manufacturer: '',
      manufacturerCode: '',
      manufacturerName: '',
      testCategory: '',
      lotStatus: '',
      processingStatus: '',
      processingStatusFrom: '',
      processingStatusTo: '',
      productType: '',
      page: 1,
      pageSize: initialFilters.pageSize || 10,
      sort: initialFilters.sort || 'managementNo',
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
          gap: 2.2,
        }}
      >
        {/* Field 1: Product Code */}
        <FormControl fullWidth size="small">
          <FormLabel
            sx={{
              fontSize: '0.82rem',
              fontWeight: 750,
              color: '#102d4e',
              mb: 0.5,
            }}
          >
            {t('biologicalFilter.productCode', 'Product Code')}
          </FormLabel>
          <TextField
            id="bio-filter-product-code"
            value={filters.productCode || ''}
            onChange={(e) => handleChange('productCode', e.target.value)}
            placeholder="057-01 (Influenza vaccine)"
            size="small"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 2: Test Category */}
        <FormControl fullWidth size="small">
          <FormLabel
            sx={{
              fontSize: '0.82rem',
              fontWeight: 750,
              color: '#102d4e',
              mb: 0.5,
            }}
          >
            {t('biologicalFilter.testCategory', 'Test Category')}
          </FormLabel>
          <Select
            id="bio-filter-test-category"
            value={filters.testCategory || ''}
            onChange={(e) => handleChange('testCategory', e.target.value)}
            displayEmpty
            sx={{
              borderRadius: '0.6rem',
              backgroundColor: '#fbfdff',
              minHeight: 38,
              fontSize: '0.85rem',
            }}
          >
            <MenuItem value="">
              <em>{t('biologicalFilter.allCategories', 'All Categories')}</em>
            </MenuItem>
            <MenuItem value="F1990001">F1990001</MenuItem>
            <MenuItem value="F1990002">F1990002</MenuItem>
            <MenuItem value="F1990003">F1990003</MenuItem>
          </Select>
        </FormControl>

        {/* Field 3: Processing Status (From -> To) */}
        <FormControl fullWidth size="small">
          <FormLabel
            sx={{
              fontSize: '0.82rem',
              fontWeight: 750,
              color: '#102d4e',
              mb: 0.5,
            }}
          >
            {t('biologicalFilter.processingStatus', 'Processing Status')}
          </FormLabel>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TextField
              id="bio-filter-status-from"
              value={filters.processingStatusFrom || ''}
              onChange={(e) =>
                handleChange('processingStatusFrom', e.target.value)
              }
              placeholder="From"
              size="small"
              sx={{
                flex: 1,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '0.6rem',
                  backgroundColor: '#fbfdff',
                  minHeight: 38,
                },
              }}
            />
            <Typography variant="body2" sx={{ color: '#60758a', px: 0.2 }}>
              →
            </Typography>
            <TextField
              id="bio-filter-status-to"
              value={filters.processingStatusTo || ''}
              onChange={(e) =>
                handleChange('processingStatusTo', e.target.value)
              }
              placeholder="To"
              size="small"
              sx={{
                flex: 1,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '0.6rem',
                  backgroundColor: '#fbfdff',
                  minHeight: 38,
                },
              }}
            />
          </Box>
        </FormControl>

        {/* Field 4: Lot Number */}
        <FormControl fullWidth size="small">
          <FormLabel
            sx={{
              fontSize: '0.82rem',
              fontWeight: 750,
              color: '#102d4e',
              mb: 0.5,
            }}
          >
            {t('biologicalFilter.lotNumber', 'Lot Number')}
          </FormLabel>
          <TextField
            id="bio-filter-lot-number"
            value={filters.lotNumber || ''}
            onChange={(e) => handleChange('lotNumber', e.target.value)}
            placeholder="2016-01-18"
            size="small"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.6rem',
                backgroundColor: '#fbfdff',
                minHeight: 38,
              },
            }}
          />
        </FormControl>

        {/* Field 5: Lot Status */}
        <FormControl fullWidth size="small">
          <FormLabel
            sx={{
              fontSize: '0.82rem',
              fontWeight: 750,
              color: '#102d4e',
              mb: 0.5,
            }}
          >
            {t('biologicalFilter.lotStatus', 'Lot Status')}
          </FormLabel>
          <Select
            id="bio-filter-lot-status"
            value={filters.lotStatus || ''}
            onChange={(e) => handleChange('lotStatus', e.target.value)}
            displayEmpty
            sx={{
              borderRadius: '0.6rem',
              backgroundColor: '#fbfdff',
              minHeight: 38,
              fontSize: '0.85rem',
            }}
          >
            <MenuItem value="">
              <em>{t('biologicalFilter.allStatuses', 'All Statuses')}</em>
            </MenuItem>
            <MenuItem value="Approved">Approved</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Sales">Sales</MenuItem>
            <MenuItem value="Rejected">Rejected</MenuItem>
          </Select>
        </FormControl>

        {/* Field 6: Product Type */}
        <FormControl fullWidth size="small">
          <FormLabel
            sx={{
              fontSize: '0.82rem',
              fontWeight: 750,
              color: '#102d4e',
              mb: 0.5,
            }}
          >
            {t('biologicalFilter.productType', 'Product Type')}
          </FormLabel>
          <Select
            id="bio-filter-product-type"
            value={filters.productType || ''}
            onChange={(e) => handleChange('productType', e.target.value)}
            displayEmpty
            sx={{
              borderRadius: '0.6rem',
              backgroundColor: '#fbfdff',
              minHeight: 38,
              fontSize: '0.85rem',
            }}
          >
            <MenuItem value="">
              <em>{t('biologicalFilter.allTypes', 'All Product Types')}</em>
            </MenuItem>
            <MenuItem value="Vaccine">Vaccine</MenuItem>
            <MenuItem value="Serum">Serum</MenuItem>
            <MenuItem value="Blood Product">Blood Product</MenuItem>
            <MenuItem value="Biological">Biological Reference</MenuItem>
          </Select>
        </FormControl>

        {/* Field 7: Manufacturer (Code + Name) */}
        <FormControl fullWidth size="small">
          <FormLabel
            sx={{
              fontSize: '0.82rem',
              fontWeight: 750,
              color: '#102d4e',
              mb: 0.5,
            }}
          >
            {t('biologicalFilter.manufacturer', 'Manufacturer')}
          </FormLabel>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TextField
              id="bio-filter-manufacturer-code"
              value={filters.manufacturerCode || ''}
              onChange={(e) => handleChange('manufacturerCode', e.target.value)}
              placeholder="Code"
              size="small"
              sx={{
                width: 90,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '0.6rem',
                  backgroundColor: '#fbfdff',
                  minHeight: 38,
                },
              }}
            />
            <TextField
              id="bio-filter-manufacturer-name"
              value={filters.manufacturerName || filters.manufacturer || ''}
              onChange={(e) => handleChange('manufacturerName', e.target.value)}
              placeholder="Manufacturer Name"
              size="small"
              sx={{
                flex: 1,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '0.6rem',
                  backgroundColor: '#fbfdff',
                  minHeight: 38,
                },
              }}
            />
          </Box>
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
          {t('biologicalFilter.clearBtn', 'Clear')}
        </Button>
        <Button
          type="submit"
          variant="search"
          isLoading={isLoading}
          disabled={isLoading}
          sx={{ minWidth: 96 }}
        >
          {isLoading
            ? t('biologicalFilter.searchingBtn', 'Searching...')
            : t('biologicalFilter.searchBtn', 'Search')}
        </Button>
      </Box>
    </Box>
  );
};
