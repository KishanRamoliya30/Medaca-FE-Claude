import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  MedacaDataTable,
  type MedacaColumn,
} from '@/components/table/MedacaDataTable';
import { exportBiologicalDataApi } from '@/api/biologicalData';
import type {
  BiologicalDataItem,
  BiologicalDataSearchFilters,
} from '@/types/biologicalData';
import { downloadBlob, getExportFilename } from '@/utils/file';
import { useAuth } from '@/features/auth/AuthContext';

interface BiologicalDataTableProps {
  records: BiologicalDataItem[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  selectedManagementNos: string[];
  filters?: BiologicalDataSearchFilters;
  onSelectManagementNo: (no: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (newPageSize: number) => void;
  isLoading?: boolean;
}

export const BiologicalDataTable: React.FC<BiologicalDataTableProps> = ({
  records,
  totalCount,
  currentPage,
  totalPages,
  pageSize,
  selectedManagementNos,
  filters,
  onSelectManagementNo,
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
    if (selectedManagementNos.length === 0 || isExporting) return;
    try {
      setIsExporting(true);
      const activeFilters = filters || {
        page: 1,
        pageSize: 10,
        sort: 'managementNo',
        order: 'asc',
      };
      const currentLang = (i18n.language as 'en' | 'ja') || 'en';
      const blob = await exportBiologicalDataApi(
        activeFilters,
        selectedManagementNos,
        currentLang,
        format,
      );
      const filename = getExportFilename(
        'biological-data',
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
        sort: 'managementNo',
        order: 'asc',
      };
      const currentLang = (i18n.language as 'en' | 'ja') || 'en';
      const blob = await exportBiologicalDataApi(
        activeFilters,
        undefined,
        currentLang,
        format,
      );
      const filename = getExportFilename(
        'biological-data',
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

  const columns: MedacaColumn<BiologicalDataItem>[] = [
    {
      key: 'inputType',
      title: t('biologicalTable.thInputType', 'Input Type'),
      render: (item) => item.inputType,
    },
    {
      key: 'inputDate',
      title: t('biologicalTable.thInputDate', 'Input Date'),
      render: (item) => item.inputDate,
    },
    {
      key: 'managementNo',
      title: t('biologicalTable.thManagementNo', 'Management No.'),
      render: (item) => item.managementNo,
    },
    {
      key: 'notificationDate',
      title: t('biologicalTable.thNotificationDate', 'Notification Date'),
      render: (item) => item.notificationDate,
    },
    {
      key: 'productCode',
      title: t('biologicalTable.thProductCode', 'Product Code'),
      render: (item) => item.productCode,
    },
    {
      key: 'division',
      title: t('biologicalTable.thDivision', 'Division'),
      render: (item) => item.division,
    },
    {
      key: 'divisionName',
      title: t('biologicalTable.thDivisionName', 'Division'),
      render: (item) => item.divisionName,
    },
    {
      key: 'testItemCode',
      title: t('biologicalTable.thTestItemCode', 'Test Item Code'),
      render: (item) => item.testItemCode,
    },
    {
      key: 'lotNumber',
      title: t('biologicalTable.thLotNumber', 'Lot Number'),
      render: (item) => item.lotNumber,
    },
    {
      key: 'processing',
      title: t('biologicalTable.thProcessing', 'Processing'),
      render: (item) => item.processing,
    },
    {
      key: 'testCategory',
      title: t('biologicalTable.thTestCategory', 'Test Category'),
      render: (item) => item.testCategory,
    },
    {
      key: 'janProductCode',
      title: t('biologicalTable.thJanProductCode', 'Product Code'),
      render: (item) => item.janProductCode || '-',
    },
    {
      key: 'unifiedProductCode',
      title: t('biologicalTable.thUnifiedProductCode', 'Unified Product Code'),
      render: (item) => item.unifiedProductCode || '-',
    },
    {
      key: 'productName',
      title: t('biologicalTable.thProductName', 'Product Name'),
      render: (item) => item.productName,
    },
    {
      key: 'importCode',
      title: t('biologicalTable.thImportCode', 'Import Code'),
      render: (item) => item.importCode,
    },
    {
      key: 'importSource',
      title: t('biologicalTable.thImportSource', 'Import Source'),
      render: (item) => item.importSource,
    },
    {
      key: 'lotCount',
      title: t('biologicalTable.thLotCount', 'Lot Count'),
      render: (item) => item.lotCount,
    },
    {
      key: 'quantity',
      title: t('biologicalTable.thQuantity', 'Quantity'),
      render: (item) => item.quantity,
    },
  ];

  return (
    <MedacaDataTable<BiologicalDataItem>
      columns={columns}
      data={records}
      keyExtractor={(r) => r.managementNo}
      selectable
      selectedKeys={selectedManagementNos}
      onSelectKey={onSelectManagementNo}
      onSelectAll={onSelectAll}
      onDeselectAll={onDeselectAll}
      isLoading={isLoading}
      loadingText={t(
        'biologicalTable.loading',
        'Loading biological records...',
      )}
      emptyText={t(
        'biologicalTable.empty',
        'No biological data records found.',
      )}
      totalCount={totalCount}
      currentPage={currentPage}
      totalPages={totalPages}
      pageSize={pageSize}
      onPageChange={onPageChange}
      onPageSizeChange={onPageSizeChange}
      exportOptions={
        canExport('biological_data')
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
