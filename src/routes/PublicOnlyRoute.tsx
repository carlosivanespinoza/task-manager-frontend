import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth';

interface FromState {
  from?: {
    pathname: string;
    search?: string;
  };
}

// Evita que una sesión activa vuelva a login o registro.
export function PublicOnlyRoute() {
  const location = useLocation();
  const { status } = useAuth();

  if (status === 'checking') {
    return (
      <p className="request-status" role="status">
        Validando la sesión...
      </p>
    );
  }

  if (status === 'authenticated') {
    // Al terminar el login esta guarda se vuelve a evaluar antes que el
    // navigate de LoginPage; por eso también respeta la ruta solicitada.
    const from = (location.state as FromState | null)?.from;
    const destination = from
      ? `${from.pathname}${from.search ?? ''}`
      : '/tasks';

    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
}
