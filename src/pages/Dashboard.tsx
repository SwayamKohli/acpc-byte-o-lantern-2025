import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { fetchEventConfig } from '../services/eventConfig';
import supabase from '../services/supabaseClient';
import { useNavigate } from 'react-router-dom';
import BackToHome from '../components/BackToHome';
import EventFooter from '../components/EventFooter';

export default function Dashboard() {
  const { teamId } = useAuth();
  const [eventStartTime, setEventStartTime] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const config = await fetchEventConfig();
        setEventStartTime(new Date(config.event_start_time));
      } catch (err) {
        console.error(err);
        setError('Failed to load event start time');
      } finally {
        setIsLoading(false);
      }
    };
    loadConfig();
  }, []);

  const now = new Date();
  const canEnter = eventStartTime && now >= eventStartTime;

  // Added RPC trigger + navigation
  const handleEnterEvent = async () => {
    if (!teamId) return;

    try {
      const { error } = await supabase.rpc('start_team_event', {
        input_team_id: teamId,
      });

      if (error) throw error;

      // Navigate to event hub
      navigate('/event');
    } catch (err) {
      alert('Failed to start event. Please try again.');
      console.error('Start event error:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <p>Loading event details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <p style={{ color: '#FF7F00' }}>{error}</p>
      </div>
    );
  }

  return (
    <div
      className="container"
      style={{
        paddingTop: '2.5rem',
        paddingBottom: '2.5rem',
        textAlign: 'center',
      }}
    >
    <BackToHome />
      <h1 className="spooky-title">BYTE-O-LANTERN</h1>

      <div
        style={{
          backgroundColor: '#000000',
          padding: '1.75rem',
          borderRadius: '12px',
          maxWidth: '600px',
          margin: '0 auto',
        }}
      >
        <h2 className="section-header">Welcome, Team {teamId}!</h2>

        <p style={{ marginBottom: '1.5rem', lineHeight: 1.6, color: '#ddd' }}>
          Get ready for the challenge. The event will begin shortly.  
          Please ensure you are logged in and ready with your teammate.
        </p>

        {eventStartTime && (
          <div style={{ marginBottom: '1.75rem' }}>
            {now < eventStartTime ? (
              <div style={{ color: '#FF7F00', fontSize: '1.1rem', marginBottom: '1rem' }}>
                Event starts in:
              </div>
            ) : (
              <div style={{ color: '#00FF00', fontSize: '1.1rem', marginBottom: '1rem' }}>
                Event is LIVE!
              </div>
            )}
          </div>
        )}

        <button
          className="btn"
          onClick={canEnter ? handleEnterEvent : undefined}
          disabled={!canEnter}
          style={{
            width: '100%',
            padding: '0.9rem',
            fontSize: '1.2rem',
            minHeight: '54px',
            opacity: canEnter ? 1 : 0.6,
            cursor: canEnter ? 'pointer' : 'not-allowed',
          }}
        >
          {canEnter ? 'Enter the Haunted House' : 'Waiting for Event Start...'}
        </button>

        <p
          style={{
            marginTop: '1.25rem',
            fontSize: '0.9rem',
            color: '#aaa',
          }}
        >
          {eventStartTime ? `Start time: ${eventStartTime.toLocaleString()}` : ''}
        </p>
      </div>
    <EventFooter />
    </div>
  );
}