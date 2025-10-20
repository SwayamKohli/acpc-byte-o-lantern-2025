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
    // Check if already logged in (from localStorage)
    const saved = localStorage.getItem('byteo_team_id');
    if (saved) {
      setTeamId(saved);
    }
    setIsLoading(false);
  }, []);

  const login = async (id: string, password: string): Promise<boolean> => {
    // Call Supabase to verify credentials
    const { data, error } = await supabase
      .rpc('validate_team_credentials', { 
        input_team_id: id, 
        input_password: password 
      });

    if (error || !data?.valid) {
      return false;
    }

    setTeamId(id);
    localStorage.setItem('byteo_team_id', id);
    return true;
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