import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { fetchEventConfig } from '../services/eventConfig';

export default function Dashboard() {
  const { teamId } = useAuth();
  const [eventStartTime, setEventStartTime] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const config = await fetchEventConfig();
        setEventStartTime(new Date(config.event_start_time));
      } catch (err) {
        setError('Failed to load event start time');
      } finally {
        setIsLoading(false);
      }
    };
    loadConfig();
  }, []);

  const now = new Date();
  const canEnter = eventStartTime && now >= eventStartTime;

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
    <div className="container" style={{ 
      paddingTop: '2.5rem', 
      paddingBottom: '2.5rem',
      textAlign: 'center'
    }}>
      <h1 className="spooky-title">BYTE-O-LANTERN</h1>
      
      <div style={{ 
        backgroundColor: '#000000', 
        padding: '1.75rem', 
        borderRadius: '12px',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <h2 className="section-header">Welcome, Team {teamId}!</h2>
        
        <p style={{ marginBottom: '1.5rem', lineHeight: 1.6, color: '#ddd' }}>
          Get ready for the challenge. The event will begin shortly.  
          Please ensure you are logged in and ready with your teammate.
        </p>

        {eventStartTime && (
          <div style={{ marginBottom: '1.75rem' }}>
            {/* Countdown or "Event has started" */}
            {now < eventStartTime ? (
              <div style={{ color: '#FF7F00', fontSize: '1.1rem', marginBottom: '1rem' }}>
                Event starts in:
              </div>
            ) : (
              <div style={{ color: '#00FF00', fontSize: '1.1rem', marginBottom: '1rem' }}>
                Event is LIVE!
              </div>
            )}
            {/* You can re-add CountdownTimer here if desired */}
          </div>
        )}

        <button 
          className="btn"
          style={{ 
            width: '100%',
            padding: '0.9rem',
            fontSize: '1.2rem',
            minHeight: '54px',
            opacity: canEnter ? 1 : 0.6,
            cursor: canEnter ? 'pointer' : 'not-allowed'
          }}
          disabled={!canEnter}
          onClick={() => {
            if (canEnter) {
              // Will navigate in Issue #25
              alert('Navigation to /event will be implemented next!');
            }
          }}
        >
          {canEnter ? 'Enter the Haunted House' : 'Waiting for Event Start...'}
        </button>

        <p style={{ 
          marginTop: '1.25rem', 
          fontSize: '0.9rem', 
          color: '#aaa'
        }}>
          {eventStartTime ? `Start time: ${eventStartTime.toLocaleString()}` : ''}
        </p>
      </div>
    </div>
  );
}