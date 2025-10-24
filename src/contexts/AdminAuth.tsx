import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext'; 
import { useNavigate } from 'react-router-dom';

type AdminAuthContextType = {
  isAdmin: boolean;
  loading: boolean;
};

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const { teamId, isLoading: authLoading } = useAuth(); 
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Wait for AuthContext to finish loading
    if (authLoading) return;

    const adminTeamIds = ['ADMIN-001'];

    if (!teamId) {
      navigate('/login');
      return;
    }

    if (adminTeamIds.includes(teamId)) {
      setIsAdmin(true);
    } else {
      navigate('/login');
    }
    setLoading(false);
  }, [teamId, authLoading, navigate]);

  if (authLoading || loading) {
    return <div>Loading...</div>;
  }

  return (
    <AdminAuthContext.Provider value={{ isAdmin, loading: false }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return context;
}