import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../hooks/useAuth';

export default function AdminRoute() {
  const { userInfo } = useAuth();

  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  if (!userInfo.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
