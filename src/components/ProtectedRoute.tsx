import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import supabase from '../services/supabaseClient';

export default function ProtectedRoute({
  children,
  requireEventAccess = false, 
}: {
  children: React.ReactElement;
  requireEventAccess?: boolean;
}) {
  const { teamId, isLoading } = useAuth();

  if (isLoading) {
    return <div className="container" style={{ textAlign: 'center', marginTop: '3rem' }}>
      <p>Restoring your session...</p>
    </div>;
  }

  if (!teamId) {
    return <Navigate to="/login" replace />;
  }

  // For event-sensitive routes, check completion
  if (requireEventAccess) {
    // This check will be done in the child component (e.g., EventHub)
  }
  return children;
}