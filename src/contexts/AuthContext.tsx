import { createContext, useContext, useEffect, useState } from 'react';
import supabase from '../services/supabaseClient';

type AuthContextType = {
  teamId: string | null;
  login: (teamId: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [teamId, setTeamId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Restore session from localStorage if present
    const saved = localStorage.getItem('byteo_team_id');
    if (saved) {
      setTeamId(saved);
    }
    setIsLoading(false);
  }, []);

  const login = async (id: string, password: string): Promise<boolean> => {
    try {
      // Call Supabase RPC to validate team credentials
      const { data, error } = await supabase.rpc('validate_team_credentials', {
        input_team_id: id,
        input_password: password,
      });

      // Supabase returns an array of rows (e.g., [{ valid: true }])
      const isValid = data?.[0]?.valid === true;

      if (error || !isValid) {
        return false;
      }

      // Save login state
      setTeamId(id);
      localStorage.setItem('byteo_team_id', id);
      return true;
    } catch (err) {
      console.error('Login error:', err);
      return false;
    }
  };

  const logout = () => {
    setTeamId(null);
    localStorage.removeItem('byteo_team_id');
  };

  return (
    <AuthContext.Provider value={{ teamId, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}