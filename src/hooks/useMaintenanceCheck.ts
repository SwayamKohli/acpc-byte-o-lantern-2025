import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../services/supabaseClient';

export function useMaintenanceCheck(isAdminRoute = false) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const check = async () => {
      const { data } = await supabase
        .from('byteo_maintenance')
        .select('is_active')
        .eq('id', 1)
        .single();

      if (data?.is_active && !isAdminRoute) {
        navigate('/maintenance');
      }
      setLoading(false);
    };

    check();
  }, [navigate, isAdminRoute]);

  return { loading };
}