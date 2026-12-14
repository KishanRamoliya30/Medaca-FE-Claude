import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import Chip from '@mui/material/Chip';
import {
  MedacaDataTable,
  type MedacaColumn,
} from '@/components/table/MedacaDataTable';
import { getDoctorDetailPath } from '@/routes/paths';
import { exportDoctorsApi } from '@/api/doctors';
import type { DoctorListItem, DoctorSearchFilters } from '@/types/doctors';
import { downloadBlob, getExportFilename } from '@/utils/file';
import { isClinicalCategory } from '@/utils/format';
import { useAuth } from '@/features/auth/AuthContext';

interface DoctorTableProps {
  doctors: DoctorListItem[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  selectedCodes: string[];
  filters?: DoctorSearchFilters;
  onSelectCode: (code: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (newPageSize: number) => void;
  isLoading?: boolean;
}

export const DoctorTable: React.FC<DoctorTableProps> = ({
  doctors,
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

  const renderUsageCategory = (category?: string) => {
    if (!category) return '';
    if (isClinicalCategory(category)) {
      return t('doctorTable.catClinical');
    }
    const lower = category.toLowerCase();
    if (lower === 'research' || category === '研究') {
      return t('doctorTable.catResearch');
    }
    return category;
  };

  const handleExportSelected = async (format: 'csv' | 'xlsx' = 'csv') => {
    if (selectedCodes.length === 0 || isExporting) return;
    try {
      setIsExporting(true);
      const activeFilters = filters || {
        page: 1,
        pageSize: 10,
        sort: 'doctorCode',
        order: 'asc',
      };
      const currentLang = (i18n.language as 'en' | 'ja') || 'en';
      const blob = await exportDoctorsApi(
        activeFilters,
        selectedCodes,
        currentLang,
        format,
      );
      const filename = getExportFilename(
        'doctors',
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
        sort: 'doctorCode',
        order: 'asc',
      };
      const currentLang = (i18n.language as 'en' | 'ja') || 'en';
      const blob = await exportDoctorsApi(
        activeFilters,
        undefined,
        currentLang,
        format,
      );
      const filename = getExportFilename('doctors', 'all', currentLang, format);
      downloadBlob(blob, filename);
    } catch (err) {
      console.error('Export all error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const columns: MedacaColumn<DoctorListItem>[] = [
    {
      key: 'doctorCode',
      title: t('doctorTable.thCode'),
      render: (doctor) => (
        <Link
          to={getDoctorDetailPath(doctor.doctorCode)}
          className="doc-code-badge"
          title={t('doctorTable.thCode')}
        >
          {doctor.doctorCode}
        </Link>
      ),
    },
    {
      key: 'doctorName',
      title: t('doctorTable.thName'),
      render: (doctor) => doctor.doctorName,
    },
    {
      key: 'doctorNameKana',
      title: t('doctorTable.thNameKana'),
      render: (doctor) => doctor.doctorNameKana,
    },
    {
      key: 'affiliatedDepartment',
      title: t('doctorTable.thAffiliated'),
      render: (doctor) => doctor.affiliatedDepartment,
    },
    {
      key: 'clinicalDepartment',
      title: t('doctorTable.thClinical'),
      render: (doctor) => doctor.clinicalDepartment,
    },
    {
      key: 'position',
      title: t('doctorTable.thPosition'),
      render: (doctor) => doctor.position,
    },
    {
      key: 'graduationUniversity',
      title: t('doctorTable.thUniversity'),
      render: (doctor) => doctor.graduationUniversity,
    },
    {
      key: 'graduationYear',
      title: t('doctorTable.thGradYear'),
      render: (doctor) => doctor.graduationYear,
    },
    {
      key: 'usageCategory',
      title: t('doctorTable.thUsageCat'),
      render: (doctor) => {
        const isClinical = isClinicalCategory(doctor.usageCategory);
        return (
          <Chip
            label={renderUsageCategory(doctor.usageCategory)}
            size="small"
            sx={{
              color: isClinical ? '#028485' : '#075ec5',
              backgroundColor: isClinical ? '#e6f7f8' : '#eff4ff',
              border: `1px solid ${isClinical ? '#bfe8ea' : '#cbe4ff'}`,
              borderRadius: '999px',
              fontSize: '0.75rem',
              fontWeight: 650,
              height: 24,
              px: 0.5,
            }}
          />
        );
      },
    },
  ];

  const mobileCardRender = (
    doctor: DoctorListItem,
    isSelected: boolean,
    onSelectKey: () => void,
  ) => {
    const isClinical = isClinicalCategory(doctor.usageCategory);
    return (
      <div
        className={`doc-mobile-card ${
          isSelected ? 'doc-mobile-card--selected' : ''
        }`}
      >
        <div className="doc-mobile-card__header">
          <label className="doc-mobile-card__checkbox">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={onSelectKey}
            />
          </label>

          <Link
            to={getDoctorDetailPath(doctor.doctorCode)}
            className="doc-code-badge"
            title={t('doctorTable.thCode')}
          >
            {doctor.doctorCode}
          </Link>

          <Chip
            label={renderUsageCategory(doctor.usageCategory)}
            size="small"
            sx={{
              color: isClinical ? '#028485' : '#075ec5',
              backgroundColor: isClinical ? '#e6f7f8' : '#eff4ff',
              border: `1px solid ${isClinical ? '#bfe8ea' : '#cbe4ff'}`,
              borderRadius: '999px',
              fontSize: '0.75rem',
              fontWeight: 650,
              height: 24,
              px: 0.5,
            }}
          />
        </div>

        <div className="doc-mobile-card__body">
          <div className="doc-mobile-card__row">
            <span className="doc-mobile-card__label">
              {t('doctorTable.mobileLabelName')}
            </span>
            <span className="doc-mobile-card__val">
              <strong>{doctor.doctorName}</strong> ({doctor.doctorNameKana})
            </span>
          </div>

          <div className="doc-mobile-card__row">
            <span className="doc-mobile-card__label">
              {t('doctorTable.mobileLabelAffiliated')}
            </span>
            <span className="doc-mobile-card__val">
              {doctor.affiliatedDepartment}
            </span>
          </div>

          <div className="doc-mobile-card__row">
            <span className="doc-mobile-card__label">
              {t('doctorTable.mobileLabelClinical')}
            </span>
            <span className="doc-mobile-card__val">
              {doctor.clinicalDepartment}
            </span>
          </div>

          <div className="doc-mobile-card__row">
            <span className="doc-mobile-card__label">
              {t('doctorTable.mobileLabelPosition')}
            </span>
            <span className="doc-mobile-card__val">{doctor.position}</span>
          </div>

          <div className="doc-mobile-card__row">
            <span className="doc-mobile-card__label">
              {t('doctorTable.mobileLabelGraduation')}
            </span>
            <span className="doc-mobile-card__val">
              {doctor.graduationUniversity} ({doctor.graduationYear})
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <MedacaDataTable<DoctorListItem>
      columns={columns}
      data={doctors}
      keyExtractor={(d) => d.doctorCode}
      selectable
      selectedKeys={selectedCodes}
      onSelectKey={onSelectCode}
      onSelectAll={onSelectAll}
      onDeselectAll={onDeselectAll}
      isLoading={isLoading}
      loadingText={t('doctorTable.loading')}
      emptyText={t('doctorTable.empty')}
      mobileCardRender={mobileCardRender}
      totalCount={totalCount}
      currentPage={currentPage}
      totalPages={totalPages}
      pageSize={pageSize}
      onPageChange={onPageChange}
      onPageSizeChange={onPageSizeChange}
      exportOptions={
        canExport('doctors')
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
