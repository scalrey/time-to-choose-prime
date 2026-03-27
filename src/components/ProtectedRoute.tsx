import { Navigate } from 'react-router-dom';
import { useAppStore } from '@/stores/useAppStore';

type AllowedRole = 'admin' | 'staff' | 'client';

const isAllowed = (role: string | undefined, allowed?: AllowedRole[]) => {
  if (!allowed || allowed.length === 0) return true;
  if (!role) return false;
  return allowed.includes(role as AllowedRole);
};

const ProtectedRoute = ({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles?: AllowedRole[];
}) => {
  const { isAuthenticated, user } = useAppStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAllowed(user?.role, allowedRoles)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;

