import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import {
  MedacaDataTable,
  type MedacaColumn,
} from '@/components/table/MedacaDataTable';
import { getFacilityDetailPath } from '@/routes/paths';
import { exportFacilitiesApi } from '@/api/facilities';
import type {
  FacilityListItem,
  FacilitySearchFilters,
} from '@/types/facilities';
import { downloadBlob, getExportFilename } from '@/utils/file';
import { useAuth } from '@/features/auth/AuthContext';

interface FacilityTableProps {
  facilities: FacilityListItem[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  selectedCodes: string[];
  filters?: FacilitySearchFilters;
  onSelectCode: (code: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (newPageSize: number) => void;
  isLoading?: boolean;
}

export const FacilityTable: React.FC<FacilityTableProps> = ({
  facilities,
  totalCount,
  currentPage,
  totalPages,
  pageSize,
  selectedCodes,
  filters,
  onSelectCode,
  onSelectAll,
  onDeselectAll,
  onPageChange,
  onPageSizeChange,
  isLoading = false,
}) => {
  const { t, i18n } = useTranslation();
  const { canExport } = useAuth();
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const handleExportSelected = async (format: 'csv' | 'xlsx' = 'csv') => {
    if (selectedCodes.length === 0 || isExporting) return;
    try {
      setIsExporting(true);
      const activeFilters = filters || {
        page: 1,
        pageSize: 10,
        sort: 'facilityCode',
        order: 'asc',
      };
      const currentLang = (i18n.language as 'en' | 'ja') || 'en';
      const blob = await exportFacilitiesApi(
        activeFilters,
        selectedCodes,
        currentLang,
        format,
      );
      const filename = getExportFilename(
        'facilities',
        'selected',
        currentLang,
        format,
      );
      downloadBlob(blob, filename);
    } catch (err) {
      console.error('Export selected error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportAll = async (format: 'csv' | 'xlsx' = 'csv') => {
    if (totalCount === 0 || isExporting) return;
    try {
      setIsExporting(true);
      const activeFilters = filters || {
        page: 1,
        pageSize: 10,
        sort: 'facilityCode',
        order: 'asc',
      };
      const currentLang = (i18n.language as 'en' | 'ja') || 'en';
      const blob = await exportFacilitiesApi(
        activeFilters,
        undefined,
        currentLang,
        format,
      );
      const filename = getExportFilename(
        'facilities',
        'all',
        currentLang,
        format,
      );
      downloadBlob(blob, filename);
    } catch (err) {
      console.error('Export all error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const columns: MedacaColumn<FacilityListItem>[] = [
    {
      key: 'facilityCode',
      title: t('facilityTable.thCode'),
      render: (facility) => (
        <Link
          to={getFacilityDetailPath(facility.facilityCode)}
          className="doc-code-badge"
          title={t('facilityTable.thCode')}
        >
          {facility.facilityCode}
        </Link>
      ),
    },
    {
      key: 'facilityName',
      title: t('facilityTable.thName'),
      render: (facility) => facility.facilityName,
    },
    {
      key: 'prefecture',
      title: t('facilityTable.thPrefecture'),
      render: (facility) => facility.prefecture,
    },
    {
      key: 'address',
      title: t('facilityTable.thAddress'),
      render: (facility) => facility.address,
    },
    {
      key: 'phoneNumber',
      title: t('facilityTable.thPhone'),
      render: (facility) => facility.phoneNumber,
    },
    {
      key: 'classification',
      title: t('facilityTable.thClassification'),
      render: (facility) => facility.classification,
    },
    {
      key: 'beds',
      title: t('facilityTable.thBeds'),
      render: (facility) => facility.beds,
    },
  ];

  return (
    <MedacaDataTable<FacilityListItem>
      columns={columns}
      data={facilities}
      keyExtractor={(f) => f.facilityCode}
      selectable
      selectedKeys={selectedCodes}
      onSelectKey={onSelectCode}
      onSelectAll={onSelectAll}
      onDeselectAll={onDeselectAll}
      isLoading={isLoading}
      loadingText={t('facilityTable.loading')}
      emptyText={t('facilityTable.empty')}
      totalCount={totalCount}
      currentPage={currentPage}
      totalPages={totalPages}
      pageSize={pageSize}
      onPageChange={onPageChange}
      onPageSizeChange={onPageSizeChange}
      exportOptions={
        canExport('facilities')
          ? {
              onExportSelected: handleExportSelected,
              onExportAll: handleExportAll,
              isExporting,
            }
          : undefined
      }
    />
  );
};
