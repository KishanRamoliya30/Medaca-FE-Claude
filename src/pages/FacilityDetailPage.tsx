import React from 'react';
import { useParams, Link as RouterLink } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Chip from '@mui/material/Chip';
import Checkbox from '@mui/material/Checkbox';
import CircularProgress from '@mui/material/CircularProgress';
import { getFacilityDetail } from '@/api/facilities';
import { ROUTES, getFacilityDetailPath } from '@/routes/paths';
import { Button } from '@/components/common/Button';

export const FacilityDetailPage: React.FC = () => {
  const { facilityCode } = useParams<{ facilityCode: string }>();
  const { t } = useTranslation();

  const {
    data: detailResponse,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['facility', facilityCode],
    queryFn: () => getFacilityDetail(facilityCode || ''),
    enabled: Boolean(facilityCode),
  });

  const facility = detailResponse?.data;

  const getPrevCode = (code?: string) => {
    if (!code || !code.startsWith('F')) return null;
    const num = parseInt(code.replace('F', ''), 10);
    if (isNaN(num) || num <= 1) return null;
    return `F${String(num - 1).padStart(3, '0')}`;
  };

  const getNextCode = (code?: string) => {
    if (!code || !code.startsWith('F')) return null;
    const num = parseInt(code.replace('F', ''), 10);
    if (isNaN(num)) return null;
    return `F${String(num + 1).padStart(3, '0')}`;
  };

  const prevCode = getPrevCode(facilityCode);
  const nextCode = getNextCode(facilityCode);

  if (isLoading) {
    return (
      <Paper
        variant="outlined"
        sx={{ p: 4, textAlign: 'center', color: 'text.secondary' }}
      >
        <CircularProgress size={28} sx={{ mb: 1 }} />
        <Typography variant="body1">{t('facilityDetail.loading')}</Typography>
      </Paper>
    );
  }

  if (isError || !facility) {
    return (
      <Paper
        variant="outlined"
        sx={{ p: 4, textAlign: 'center', color: 'text.secondary' }}
      >
        <Typography variant="h6" sx={{ mb: 2 }}>
          {t('facilityDetail.error', { code: facilityCode })}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
          <Button
            component={RouterLink}
            to={ROUTES.facilitiesSurvey}
            variant="menu"
          >
            {t('facilityDetail.backToSearch')}
          </Button>
          <Button variant="search" onClick={() => refetch()}>
            {t('facilityDetail.retry')}
          </Button>
        </Box>
      </Paper>
    );
  }

  const spec = facility.specializedTreatment || {};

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
        display: 'flex',
        flexDirection: 'column',
        gap: 2.5,
      }}
    >
      {/* Top Header & Toolbar Navigation */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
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
            {facility.facilityNameKanji || t('facilityDetail.title')}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: '#60758a', mt: 0.5, fontSize: '0.92rem' }}
          >
            {t('facilityDetail.subtitle', { code: facility.facilityCode })}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            flexWrap: 'wrap',
          }}
        >
          {prevCode ? (
            <Button
              component={RouterLink}
              to={getFacilityDetailPath(prevCode)}
              variant="action"
            >
              ← {t('facilityDetail.prevBtn')} ({prevCode})
            </Button>
          ) : (
            <Button variant="action" disabled>
              ← {t('facilityDetail.prevBtn')}
            </Button>
          )}

          {nextCode ? (
            <Button
              component={RouterLink}
              to={getFacilityDetailPath(nextCode)}
              variant="action"
            >
              {t('facilityDetail.nextBtn')} ({nextCode}) →
            </Button>
          ) : (
            <Button variant="action" disabled>
              {t('facilityDetail.nextBtn')} →
            </Button>
          )}

          <Typography
            variant="caption"
            sx={{ px: 1, color: '#60758a', fontWeight: 700 }}
          >
            1 / 1
          </Typography>

          <Button
            component={RouterLink}
            to={ROUTES.facilitiesSurvey}
            variant="search"
          >
            {t('facilityDetail.backToSearch')}
          </Button>
          <Button component={RouterLink} to={ROUTES.menu} variant="menu">
            {t('facilityDetail.menuBtn')}
          </Button>
        </Box>
      </Box>

      {/* Section 1: Facility Basic Details */}
      <Paper
        variant="outlined"
        sx={{
          borderRadius: '0.85rem',
          borderColor: '#cce0f5',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            background: 'linear-gradient(135deg, #eaf4ff, #f2f8ff)',
            p: '0.75rem 1.25rem',
            borderBottom: '1px solid #cce0f5',
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontSize: '1.05rem', fontWeight: 800, color: '#102d4e' }}
          >
            {t('facilityDetail.basicHeading')}
          </Typography>
        </Box>

        <TableContainer sx={{ maxWidth: '100%' }}>
          <Table
            size="small"
            sx={{
              borderCollapse: 'collapse',
              '& td': { border: '1px solid #d8e5f2', p: '0.85rem 1rem' },
            }}
          >
            <TableBody>
              {/* Row 1 */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                    width: '14%',
                    minWidth: 130,
                  }}
                >
                  {t('facilityDetail.facilityCode')}
                </TableCell>
                <TableCell>
                  <Chip
                    label={facility.facilityCode}
                    size="small"
                    sx={{
                      color: '#075ec5',
                      backgroundColor: '#f0f7ff',
                      border: '1px solid #9dcbfb',
                      borderRadius: '0.4rem',
                      fontWeight: 750,
                      fontSize: '0.85rem',
                    }}
                  />
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                    width: '14%',
                    minWidth: 130,
                  }}
                >
                  {t('facilityDetail.sourceFacilityCode')}
                </TableCell>
                <TableCell>
                  {facility.sourceFacilityCode || 'SRC-F001'}
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                    width: '14%',
                    minWidth: 130,
                  }}
                >
                  {t('facilityDetail.establishmentDate')}
                </TableCell>
                <TableCell>
                  {facility.establishmentDate || '1985-04-01'}
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                    width: '14%',
                    minWidth: 130,
                  }}
                >
                  {t('facilityDetail.closureDate')}
                </TableCell>
                <TableCell>
                  {facility.closureDate || t('facilityDetail.noClosureDate')}
                </TableCell>
              </TableRow>

              {/* Row 2 */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.classification')}
                </TableCell>
                <TableCell>{facility.classification}</TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.scheduledClosureDate')}
                </TableCell>
                <TableCell>
                  {facility.scheduledClosureDate ||
                    t('facilityDetail.noClosureDate')}
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.closureCategory')}
                </TableCell>
                <TableCell>
                  {facility.closureCategory ||
                    t('facilityDetail.noClosureDate')}
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.status')}
                </TableCell>
                <TableCell>{facility.status || 'Active'}</TableCell>
              </TableRow>

              {/* Row 3: Name Kanji */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.facilityNameKanji')}
                </TableCell>
                <TableCell colSpan={7}>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 750, color: '#075ec5' }}
                  >
                    {facility.facilityNameKanji}
                  </Typography>
                </TableCell>
              </TableRow>

              {/* Row 4: Name Kana */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.facilityNameKana')}
                </TableCell>
                <TableCell colSpan={7}>{facility.facilityNameKana}</TableCell>
              </TableRow>

              {/* Row 5: Affiliated & Type */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.affiliatedUniversityHospital')}
                </TableCell>
                <TableCell colSpan={3}>
                  {facility.affiliatedUniversityHospital ||
                    '学校法人東京大学医学部附属病院'}
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.type')}
                </TableCell>
                <TableCell colSpan={3}>
                  {facility.facilityType || 'Company / University Hospital'}
                </TableCell>
              </TableRow>

              {/* Row 6: Address & Building */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.addressKanji')}
                </TableCell>
                <TableCell colSpan={3}>{facility.address}</TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.buildingName')}
                </TableCell>
                <TableCell>{facility.buildingName || '432'}</TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.schoolFaculty')}
                </TableCell>
                <TableCell>
                  {facility.schoolFaculty || 'Medical Faculty'}
                </TableCell>
              </TableRow>

              {/* Row 7: Postal & Phone */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.postalCode')}
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {facility.postalCode}
                    </Typography>
                    <Box
                      sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}
                    >
                      <Checkbox
                        size="small"
                        checked={Boolean(facility.postalCodeUnknown)}
                        readOnly
                        sx={{ p: 0 }}
                      />
                      <Typography
                        variant="caption"
                        sx={{ color: '#3b5672', fontWeight: 650 }}
                      >
                        {t('facilityDetail.postalCodeUnknown')}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.phoneNumber')}
                </TableCell>
                <TableCell>{facility.phoneNumber}</TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.extension')}
                </TableCell>
                <TableCell colSpan={3}>
                  {facility.extension || t('facilityDetail.noExtension')}
                </TableCell>
              </TableRow>

              {/* Row 8 & 9: Kana & English address */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.addressKana')}
                </TableCell>
                <TableCell colSpan={7}>
                  {facility.addressKana || 'トウキョウトシブヤクヨヨギ 2-28-4'}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.addressEnglish')}
                </TableCell>
                <TableCell colSpan={7}>
                  {facility.addressEnglish ||
                    '2-28-4 Yoyogi, Shibuya-ku, Tokyo'}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Section 2: Department, Facilities & Capabilities */}
      <Paper
        variant="outlined"
        sx={{
          borderRadius: '0.85rem',
          borderColor: '#cce0f5',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            background: 'linear-gradient(135deg, #eaf4ff, #f2f8ff)',
            p: '0.75rem 1.25rem',
            borderBottom: '1px solid #cce0f5',
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontSize: '1.05rem', fontWeight: 800, color: '#102d4e' }}
          >
            {t('facilityDetail.departmentHeading')}
          </Typography>
        </Box>

        <TableContainer sx={{ maxWidth: '100%' }}>
          <Table
            size="small"
            sx={{
              borderCollapse: 'collapse',
              '& td': { border: '1px solid #d8e5f2', p: '0.85rem 1rem' },
            }}
          >
            <TableBody>
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.departmentCategory')}
                </TableCell>
                <TableCell>
                  {facility.departmentCategory || 'Clinical'}
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.department')}
                </TableCell>
                <TableCell>
                  {facility.department || 'Department of Surgery'}
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.universityDepartmentCode')}
                </TableCell>
                <TableCell>
                  {facility.universityDepartmentCode || '003704832'}
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.universityDepartmentName')}
                </TableCell>
                <TableCell>
                  {facility.universityDepartmentName ||
                    '学校法人東京大学医学部医学科'}
                </TableCell>
              </TableRow>

              {/* Clinical Departments Chips */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.clinicalDepartments')}
                </TableCell>
                <TableCell colSpan={7}>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {(
                      facility.clinicalDepartments || [
                        'General Surgery',
                        'Internal Medicine',
                        'Pediatrics',
                        'Cardiology',
                        'Radiology',
                      ]
                    ).map((dept) => (
                      <Chip
                        key={dept}
                        label={dept}
                        size="small"
                        sx={{
                          backgroundColor: '#e6f7f8',
                          borderColor: '#bfe8ea',
                          color: '#048b9a',
                          fontWeight: 700,
                          borderRadius: '0.5rem',
                        }}
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </TableCell>
              </TableRow>

              {/* In-house Facilities Chips */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.inHouseFacilities')}
                </TableCell>
                <TableCell colSpan={7}>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {(
                      facility.inHouseFacilities || [
                        'Operating Room',
                        'ICU',
                        'HCU',
                        'Emergency Room',
                        'Radiology',
                        'Pathology',
                      ]
                    ).map((fac) => (
                      <Chip
                        key={fac}
                        label={fac}
                        size="small"
                        sx={{
                          backgroundColor: '#eff4ff',
                          borderColor: '#cbe4ff',
                          color: '#075ec5',
                          fontWeight: 700,
                          borderRadius: '0.5rem',
                        }}
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </TableCell>
              </TableRow>

              {/* Specialized Treatment Grid */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.specializedTreatment')}
                </TableCell>
                <TableCell colSpan={7}>
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: {
                        xs: 'repeat(2, 1fr)',
                        sm: 'repeat(4, 1fr)',
                        md: 'repeat(8, 1fr)',
                      },
                      gap: 1,
                    }}
                  >
                    {[
                      {
                        name: t('facilityDetail.treatmentCancer'),
                        val: spec.cancerTreatment ?? 120,
                      },
                      {
                        name: t('facilityDetail.treatmentTransplant'),
                        val: spec.transplant ?? 15,
                      },
                      {
                        name: t('facilityDetail.treatmentGeneral'),
                        val: spec.general ?? 350,
                      },
                      {
                        name: t('facilityDetail.treatmentRespiratory'),
                        val: spec.respiratory ?? 45,
                      },
                      {
                        name: t('facilityDetail.treatmentCardiovascular'),
                        val: spec.cardiovascular ?? 80,
                      },
                      {
                        name: t('facilityDetail.treatmentNeurology'),
                        val: spec.neurology ?? 60,
                      },
                      {
                        name: t('facilityDetail.treatmentOthers'),
                        val: spec.others ?? 30,
                      },
                      {
                        name: t('facilityDetail.treatmentTotal'),
                        val: spec.total ?? 700,
                        total: true,
                      },
                    ].map((item, idx) => (
                      <Paper
                        key={idx}
                        variant="outlined"
                        sx={{
                          textAlign: 'center',
                          p: '0.85rem 0.6rem',
                          borderRadius: '0.5rem',
                          backgroundColor: item.total ? '#eaf4ff' : '#f8fbff',
                          borderColor: item.total ? '#9dcbfb' : '#d0e2f3',
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            color: '#506982',
                            fontWeight: 700,
                            display: 'block',
                            fontSize: '0.7rem',
                          }}
                        >
                          {item.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 800,
                            color: item.total ? '#075ec5' : '#0878f9',
                            fontSize: '0.9rem',
                          }}
                        >
                          {item.val}
                        </Typography>
                      </Paper>
                    ))}
                  </Box>
                </TableCell>
              </TableRow>

              {/* Row 5 */}
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.insuranceCoverage')}
                </TableCell>
                <TableCell colSpan={3}>
                  {facility.insuranceCoverage || 'Covered by public insurance'}
                </TableCell>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.memberRegistrationDate')}
                </TableCell>
                <TableCell colSpan={3}>
                  {facility.memberRegistrationDate || '20081210'}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Section 3: Representative Information */}
      <Paper
        variant="outlined"
        sx={{
          borderRadius: '0.85rem',
          borderColor: '#cce0f5',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            background: 'linear-gradient(135deg, #eaf4ff, #f2f8ff)',
            p: '0.75rem 1.25rem',
            borderBottom: '1px solid #cce0f5',
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontSize: '1.05rem', fontWeight: 800, color: '#102d4e' }}
          >
            {t('facilityDetail.representativeHeading')}
          </Typography>
        </Box>

        <TableContainer sx={{ maxWidth: '100%' }}>
          <Table
            size="small"
            sx={{
              borderCollapse: 'collapse',
              '& td': { border: '1px solid #d8e5f2', p: '0.85rem 1rem' },
            }}
          >
            <TableBody>
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                    width: '14%',
                    minWidth: 130,
                  }}
                >
                  {t('facilityDetail.representativeCode')}
                </TableCell>
                <TableCell colSpan={7}>
                  {facility.representativeCode || 'REP-001'}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.representativeNameKana')}
                </TableCell>
                <TableCell colSpan={7}>
                  {facility.representativeNameKana || 'サトウ タロウ'}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.representativeNameKanji')}
                </TableCell>
                <TableCell colSpan={7}>
                  {facility.representativeName || '佐藤 太郎'}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell
                  sx={{
                    backgroundColor: '#eaf2fa',
                    color: '#1a3c60',
                    fontWeight: 750,
                  }}
                >
                  {t('facilityDetail.representativeDob')}
                </TableCell>
                <TableCell colSpan={7}>
                  {facility.representativeDob || '2015-12-22'}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Paper>
  );
};
