import {
  Navigate,
  Outlet,
  useLocation,
} from 'react-router';
import { useAuth } from '../hooks/useAuth';

// Coordina la vista; la seguridad real sigue en la API.
export function ProtectedRoute() {
  const location = useLocation();
  const { status, loggedOut, retrySession, logout } = useAuth();

  if (status === 'checking') {
    return (
      <p className="request-status" role="status">
        Validando la sesión...
      </p>
    );
  }

  if (status === 'error') {
    return (
      <section className="panel" role="alert">
        <h2>No fue posible validar la sesión</h2>
        <p>Comprueba la API e intenta nuevamente.</p>
        <div className="auth-actions">
          <button type="button" onClick={() => void retrySession()}>
            Reintentar
          </button>
          <button type="button" onClick={logout}>
            Cerrar sesión local
          </button>
        </div>
      </section>
    );
  }

  if (status !== 'authenticated') {
    // La ruta solicitada se guarda para regresar a ella después del login,
    // salvo cuando la persona cerró sesión: el siguiente login va a /tasks.
    return (
      <Navigate
        to="/login"
        replace
        state={loggedOut ? undefined : { from: location }}
      />
    );
  }

  return <Outlet />;
}
