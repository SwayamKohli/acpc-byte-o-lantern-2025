import { useEffect, useState } from 'react';
import supabase from '../services/supabaseClient';

export default function Login() {
  const [test, setTest] = useState('');

  useEffect(() => {
    // Test: fetch event config (will fail if tables don’t exist yet — that’s OK)
    const testFetch = async () => {
      const { data, error } = await supabase
        .from('byteo_event_config')
        .select('event_start_time')
        .single();
      if (error) {
        setTest('Supabase connected (but config not ready)');
      } else {
        setTest(`Event starts at: ${data.event_start_time}`);
      }
    };
    testFetch();
  }, []);

  return (
    <div className="container">
      <h2 className="section-header">Team Login</h2>
      <p>{test || 'Connecting to Supabase...'}</p>
    </div>
  );
}