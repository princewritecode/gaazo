import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth';

export default function PrivateRoute() {
  const { userInfo } = useAuth();
  const location = useLocation();

  if (!userInfo) {
    const target =
      location.pathname === '/'
        ? '/login'
        : `/login?redirect=${encodeURIComponent(location.pathname)}`;
    return <Navigate to={target} replace />;
  }

  return <Outlet />;
}
