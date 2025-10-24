import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { fetchEventConfig } from '../services/eventConfig';
import supabase from '../services/supabaseClient';
import { useNavigate } from 'react-router-dom';
import BackToHome from '../components/BackToHome';
import EventFooter from '../components/EventFooter';
import VideoBackground from '../components/VideoBackground';
import LogoutButton from '../components/LogoutButton';

// Countdown Timer Component (reusable)
const CountdownDisplay = ({ targetDate }: { targetDate: Date }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculate = () => {
      const now = new Date().getTime();
      const diff = targetDate.getTime() - now;
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculate());
    const timer = setInterval(() => setTimeLeft(calculate()), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const now = new Date();
  const isLive = now >= targetDate;

  if (isLive) {
    return (
      <div style={{ color: '#00FF00', fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
        🎃 EVENT IS LIVE! 🎃
      </div>
    );
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      gap: '0.5rem', 
      marginBottom: '1.5rem',
      flexWrap: 'wrap'
    }}>
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} style={{ textAlign: 'center', minWidth: '50px' }}>
          <div style={{ 
            fontSize: '1.5rem', 
            fontWeight: 'bold', 
            color: '#FF7F00',
            backgroundColor: 'rgba(0,0,0,0.3)',
            padding: '0.25rem 0.5rem',
            borderRadius: '6px'
          }}>
            {String(value).padStart(2, '0')}
          </div>
          <div style={{ fontSize: '0.7rem', color: '#aaa', textTransform: 'uppercase' }}>
            {unit}
          </div>
        </div>
      ))}
    </div>
  );
};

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
        setError('Failed to load event start time');
      } finally {
        setIsLoading(false);
      }
    };
    loadConfig();
  }, []);

  const handleEnterEvent = async () => {
    if (!teamId) return;
    try {
      const { error } = await supabase.rpc('start_team_event', { input_team_id: teamId });
      if (error) throw error;
      navigate('/event');
    } catch (err) {
      alert('Failed to start event. Please try again.');
    }
  };

  const now = new Date();
  const canEnter = eventStartTime && now >= eventStartTime;

  if (isLoading) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <p>Loading your haunted chamber...</p>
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
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <VideoBackground />
      <BackToHome />
      <LogoutButton /> 

      <h1 className="spooky-title">BYTE-O-LANTERN</h1>

      <div style={{ 
        backgroundColor: '#000000', 
        padding: '2rem', 
        borderRadius: '12px',
        maxWidth: '700px',
        margin: '0 auto'
      }}>
        <h2 className="section-header">Welcome, Team {teamId}!</h2>

        <div style={{ 
          backgroundColor: '#1A0A0A', 
          padding: '1.25rem', 
          borderRadius: '8px',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{ color: '#FFD700', marginBottom: '0.5rem' }}>📜 Event Rules</h3>
          <ul style={{ textAlign: 'left', fontSize: '0.95rem', lineHeight: 1.6, paddingLeft: '1.25rem' }}>
            <li>Team size: <strong>Exactly 2 participants</strong></li>
            <li>Duration: <strong>60 minutes</strong> once started</li>
            <li>No full code submission — only logic answers</li>
            <li>Stay with your teammate throughout!</li>
          </ul>
        </div>

        <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          <h3 style={{ color: '#FF7F00', marginBottom: '0.75rem' }}>
            {canEnter ? 'Event is LIVE!' : 'Event starts in:'}
          </h3>
          {eventStartTime && <CountdownDisplay targetDate={eventStartTime} />}
        </div>

        <button
          className="btn"
          onClick={canEnter ? handleEnterEvent : undefined}
          disabled={!canEnter}
          style={{
            width: '100%',
            padding: '1rem',
            fontSize: '1.25rem',
            minHeight: '56px',
            opacity: canEnter ? 1 : 0.6,
            cursor: canEnter ? 'pointer' : 'not-allowed',
          }}
        >
          {canEnter ? 'Enter the Haunted House' : 'Waiting for Event Start...'}
        </button>

        <p style={{ 
          marginTop: '1.25rem', 
          fontSize: '0.85rem', 
          color: '#aaa',
          fontStyle: 'italic'
        }}>
          🕯️ The button will activate automatically at the official start time.
        </p>
      </div>
      <EventFooter />
    </div>
  );
}