import React from 'react';
import { Navigate } from 'react-router';
import { useAuth } from '@/features/auth/AuthContext';
import { ROUTES } from '@/routes/paths';

interface RequireAuthProps {
  children: React.ReactNode;
}

export const RequireAuth: React.FC<RequireAuthProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return <>{children}</>;
};
