import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactElement;
}) {
  const { teamId, isLoading } = useAuth();

  // Show loader while restoring session
  if (isLoading) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '3rem' }}>
        <p>Restoring your session...</p>
      </div>
    );
  }

  // Only redirect if truly unauthenticated
  if (!teamId) {
    return <Navigate to="/login" replace />;
  }

  return children;
}