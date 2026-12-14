import { Route, Routes } from 'react-router';
import { AppLayout } from '@/layouts/AppLayout';
import { HomePage } from '@/pages/HomePage';
import { LoginPage } from '@/pages/LoginPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { BiologicalDataSearchPage } from '@/pages/BiologicalDataSearchPage';
import { DoctorDetailPage } from '@/pages/DoctorDetailPage';
import { DoctorSearchPage } from '@/pages/DoctorSearchPage';
import { FacilityDetailPage } from '@/pages/FacilityDetailPage';
import { FacilitySearchPage } from '@/pages/FacilitySearchPage';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { RequireAuth } from '@/components/common/RequireAuth';
import { ROUTES } from './paths';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route
          index
          element={
            <RequireAuth>
              <HomePage />
            </RequireAuth>
          }
        />
        <Route
          path={ROUTES.doctorsSurvey}
          element={
            <RequireAuth>
              <ProtectedRoute permission="doctors:view">
                <DoctorSearchPage />
              </ProtectedRoute>
            </RequireAuth>
          }
        />
        <Route
          path={ROUTES.doctorDetail}
          element={
            <RequireAuth>
              <ProtectedRoute permission="doctors:view">
                <DoctorDetailPage />
              </ProtectedRoute>
            </RequireAuth>
          }
        />
        <Route
          path={ROUTES.facilitiesSurvey}
          element={
            <RequireAuth>
              <ProtectedRoute permission="facilities:view">
                <FacilitySearchPage />
              </ProtectedRoute>
            </RequireAuth>
          }
        />
        <Route
          path={ROUTES.facilityDetail}
          element={
            <RequireAuth>
              <ProtectedRoute permission="facilities:view">
                <FacilityDetailPage />
              </ProtectedRoute>
            </RequireAuth>
          }
        />
        <Route
          path={ROUTES.biologicalData}
          element={
            <RequireAuth>
              <ProtectedRoute permission="biological_data:view">
                <BiologicalDataSearchPage />
              </ProtectedRoute>
            </RequireAuth>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
