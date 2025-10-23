import { useEffect, useState } from 'react';
import supabase from '../services/supabaseClient';
import EventFooter from '../components/EventFooter';

export default function Maintenance() {
  const [message, setMessage] = useState('Event is temporarily paused.');

  useEffect(() => {
    const loadMessage = async () => {
      const { data } = await supabase
        .from('byteo_maintenance')
        .select('message')
        .eq('id', 1)
        .single();
      if (data) setMessage(data.message);
    };
    loadMessage();
  }, []);

  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
      <h1 className="spooky-title">⚠️ Maintenance</h1>
      <div style={{ 
        backgroundColor: '#000', 
        padding: '2rem', 
        borderRadius: '12px',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <p style={{ fontSize: '1.2rem', color: '#FF7F00' }}>{message}</p>
        <p style={{ marginTop: '1rem', color: '#aaa' }}>
          Please check back soon or contact ACPC organizers.
        </p>
      </div>
    <EventFooter />
    </div>
  );
}