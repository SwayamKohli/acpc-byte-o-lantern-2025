import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

// Allowlist of admin emails (extend as needed)
const ADMIN_EMAILS = [
  'test123@gmail.com',
  // Add more as needed
];

type AdminAuthContextType = {
  isAdmin: boolean;
  loading: boolean;
};

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const { teamId } = useAuth(); // We'll map teamId to admin email later
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAdmin = async () => {
      // For now, simulate admin check via hardcoded teamId
      // In production, you'd fetch team email from byteo_teams
      const adminTeamIds = ['ADMIN-001']; // Reserved team IDs for admins

      if (teamId && adminTeamIds.includes(teamId)) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
        navigate('/login');
      }
      setLoading(false);
    };

    if (!teamId) {
      navigate('/login');
    } else {
      checkAdmin();
    }
  }, [teamId, navigate]);

  return (
    <AdminAuthContext.Provider value={{ isAdmin, loading }}>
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