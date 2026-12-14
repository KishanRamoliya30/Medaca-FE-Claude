import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link as RouterLink, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Chip from '@mui/material/Chip';
import { Button } from '@/components/common/Button';
import { getDoctorDetail } from '@/api/doctors';
import { ROUTES } from '@/routes/paths';

export const DoctorDetailPage: React.FC = () => {
  const { t } = useTranslation();
  const { doctorCode } = useParams<{ doctorCode: string }>();

  const {
    data: detailResponse,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['doctor-detail-page', doctorCode],
    queryFn: () => getDoctorDetail(doctorCode || ''),
    enabled: Boolean(doctorCode),
  });

  const doctor = detailResponse?.data;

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
      {/* Header Section */}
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
            {t('doctorDetail.title')}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: '#60758a', mt: 0.5, fontSize: '0.92rem' }}
          >
            {t('doctorDetail.subtitle', { code: doctorCode })}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button
            component={RouterLink}
            to={ROUTES.doctorsSurvey}
            variant="action"
          >
            {t('doctorDetail.backToSearch')}
          </Button>
          <Button component={RouterLink} to={ROUTES.menu} variant="menu">
            {t('doctorDetail.menuBtn')}
          </Button>
        </Box>
      </Box>

      {isLoading ? (
        <Paper
          variant="outlined"
          sx={{ p: 4, textAlign: 'center', color: 'text.secondary' }}
        >
          {t('doctorDetail.loading')}
        </Paper>
      ) : isError || !doctor ? (
        <Paper
          variant="outlined"
          sx={{ p: 4, textAlign: 'center', color: 'text.secondary' }}
        >
          <Typography sx={{ mb: 2 }}>
            {t('doctorDetail.error', { code: doctorCode })}
          </Typography>
          <Button variant="search" onClick={() => refetch()}>
            {t('doctorDetail.retry')}
          </Button>
        </Paper>
      ) : (
        <>
          {/* Main Profile Info Card */}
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
            <Typography
              variant="h6"
              sx={{
                fontSize: '1.15rem',
                fontWeight: 800,
                color: '#102d4e',
                mb: 2,
              }}
            >
              {t('doctorDetail.profileHeading')}
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(3, 1fr)',
                },
                gap: 2.5,
                background: '#f8fbff',
                p: 2.5,
                borderRadius: '1rem',
                border: '1px solid #dce8f5',
              }}
            >
              {[
                { label: t('doctorDetail.doctorCode'), val: doctor.doctorCode },
                { label: t('doctorDetail.gender'), val: doctor.gender },
                {
                  label: t('doctorDetail.facilityName'),
                  val: doctor.facilityName,
                },
                {
                  label: t('doctorDetail.doctorNameKanji'),
                  val: doctor.doctorNameKanji,
                },
                {
                  label: t('doctorDetail.dateOfBirth'),
                  val: doctor.dateOfBirth,
                },
                {
                  label: t('doctorDetail.clinicalDepartment'),
                  val: doctor.clinicalDepartment,
                },
                {
                  label: t('doctorDetail.doctorNameKana'),
                  val: doctor.doctorNameKana,
                },
                { label: t('doctorDetail.age'), val: doctor.age },
                { label: t('doctorDetail.position'), val: doctor.position },
              ].map((item, idx) => (
                <Box
                  key={idx}
                  sx={{ display: 'flex', flexDirection: 'column', gap: 0.3 }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#60758a',
                      fontWeight: 750,
                      textTransform: 'uppercase',
                    }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#102d4e',
                      fontWeight: 700,
                      wordBreak: 'break-word',
                    }}
                  >
                    {item.val}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>

          {/* Subtables Card (Societies & Specialties) */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
              gap: 2.5,
              mb: 2.5,
            }}
          >
            <Paper
              variant="outlined"
              sx={{
                backgroundColor: '#ffffff',
                borderColor: '#d9e4ee',
                borderRadius: '1.1rem',
                p: { xs: 2, sm: 2.5 },
                height: '100%',
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  fontSize: '1rem',
                  fontWeight: 800,
                  color: '#102d4e',
                  mb: 1.5,
                }}
              >
                {t('doctorDetail.academicHeading')}
              </Typography>
              <TableContainer
                sx={{ border: '1px solid #d9e4ee', borderRadius: '0.75rem' }}
              >
                <Table size="small">
                  <TableHead sx={{ backgroundColor: '#f4f8fc' }}>
                    <TableRow>
                      <TableCell
                        sx={{
                          fontWeight: 750,
                          color: '#102d4e',
                          fontSize: '0.78rem',
                        }}
                      >
                        {t('doctorDetail.thCode')}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 750,
                          color: '#102d4e',
                          fontSize: '0.78rem',
                        }}
                      >
                        {t('doctorDetail.thSocietyName')}
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {doctor.academicSocieties.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={2}
                          align="center"
                          sx={{ color: 'text.secondary', py: 3 }}
                        >
                          {t('doctorDetail.emptySocieties')}
                        </TableCell>
                      </TableRow>
                    ) : (
                      doctor.academicSocieties.map((soc) => (
                        <TableRow key={soc.code} hover>
                          <TableCell sx={{ fontWeight: 700 }}>
                            {soc.code}
                          </TableCell>
                          <TableCell>{soc.societyName}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>

            <Paper
              variant="outlined"
              sx={{
                backgroundColor: '#ffffff',
                borderColor: '#d9e4ee',
                borderRadius: '1.1rem',
                p: { xs: 2, sm: 2.5 },
                height: '100%',
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  fontSize: '1rem',
                  fontWeight: 800,
                  color: '#102d4e',
                  mb: 1.5,
                }}
              >
                {t('doctorDetail.specialtyHeading')}
              </Typography>
              <TableContainer
                sx={{ border: '1px solid #d9e4ee', borderRadius: '0.75rem' }}
              >
                <Table size="small">
                  <TableHead sx={{ backgroundColor: '#f4f8fc' }}>
                    <TableRow>
                      <TableCell
                        sx={{
                          fontWeight: 750,
                          color: '#102d4e',
                          fontSize: '0.78rem',
                        }}
                      >
                        {t('doctorDetail.thCode')}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 750,
                          color: '#102d4e',
                          fontSize: '0.78rem',
                        }}
                      >
                        {t('doctorDetail.thSpecialtyName')}
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {doctor.specialties.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={2}
                          align="center"
                          sx={{ color: 'text.secondary', py: 3 }}
                        >
                          {t('doctorDetail.emptySpecialties')}
                        </TableCell>
                      </TableRow>
                    ) : (
                      doctor.specialties.map((spec) => (
                        <TableRow key={spec.code} hover>
                          <TableCell sx={{ fontWeight: 700 }}>
                            {spec.code}
                          </TableCell>
                          <TableCell>{spec.specialtyName}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Box>

          {/* Employment History Subtable Card */}
          <Paper
            variant="outlined"
            sx={{
              backgroundColor: '#ffffff',
              borderColor: '#d9e4ee',
              borderRadius: '1.1rem',
              p: { xs: 2, sm: 2.5 },
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: '1rem',
                fontWeight: 800,
                color: '#102d4e',
                mb: 1.5,
              }}
            >
              {t('doctorDetail.employmentHeading')}
            </Typography>
            <TableContainer
              sx={{ border: '1px solid #d9e4ee', borderRadius: '0.75rem' }}
            >
              <Table size="small">
                <TableHead sx={{ backgroundColor: '#f4f8fc' }}>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontWeight: 750,
                        color: '#102d4e',
                        fontSize: '0.78rem',
                      }}
                    >
                      {t('doctorDetail.thStartDate')}
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: 750,
                        color: '#102d4e',
                        fontSize: '0.78rem',
                      }}
                    >
                      {t('doctorDetail.thEndDate')}
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: 750,
                        color: '#102d4e',
                        fontSize: '0.78rem',
                      }}
                    >
                      {t('doctorDetail.thFacilityName')}
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: 750,
                        color: '#102d4e',
                        fontSize: '0.78rem',
                      }}
                    >
                      {t('doctorDetail.thDepartment')}
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: 750,
                        color: '#102d4e',
                        fontSize: '0.78rem',
                      }}
                    >
                      {t('doctorDetail.thPosition')}
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: 750,
                        color: '#102d4e',
                        fontSize: '0.78rem',
                      }}
                    >
                      {t('doctorDetail.thLocation')}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {doctor.employmentHistory.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        align="center"
                        sx={{ color: 'text.secondary', py: 3 }}
                      >
                        {t('doctorDetail.emptyEmployment')}
                      </TableCell>
                    </TableRow>
                  ) : (
                    doctor.employmentHistory.map((emp, idx) => (
                      <TableRow key={`${emp.facilityName}-${idx}`} hover>
                        <TableCell>{emp.startDate}</TableCell>
                        <TableCell>
                          {emp.endDate || t('doctorDetail.present')}
                        </TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>
                          {emp.facilityName}
                        </TableCell>
                        <TableCell>{emp.department}</TableCell>
                        <TableCell>{emp.position}</TableCell>
                        <TableCell>{emp.location}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </>
      )}
    </Paper>
  );
};
