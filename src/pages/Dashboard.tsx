import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { fetchEventConfig } from '../services/eventConfig';
import supabase from '../services/supabaseClient';
import { useNavigate } from 'react-router-dom';
import BackToHome from '../components/BackToHome';
import EventFooter from '../components/EventFooter';
import VideoBackground from '../components/VideoBackground';
import LogoutButton from '../components/LogoutButton';

// Enhanced Countdown Display Component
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
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(0, 255, 0, 0.15) 0%, rgba(57, 255, 20, 0.15) 100%)',
        border: '2px solid rgba(57, 255, 20, 0.5)',
        borderRadius: '12px',
        padding: '1.5rem',
        boxShadow: '0 0 30px rgba(57, 255, 20, 0.4), inset 0 0 20px rgba(57, 255, 20, 0.1)',
        animation: 'pulse 2s ease-in-out infinite'
      }}>
        <div style={{ 
          color: '#39FF14',
          fontSize: '1.8rem',
          fontWeight: 'bold',
          textShadow: '0 0 15px rgba(57, 255, 20, 0.8), 0 0 30px rgba(57, 255, 20, 0.5)',
          marginBottom: '0.5rem',
          fontFamily: 'var(--font-sans)',
          letterSpacing: '2px'
        }}>
          🎃 EVENT IS LIVE! 🎃
        </div>
        <div style={{ 
          color: '#88ff88',
          fontSize: '1.1rem',
          fontStyle: 'italic'
        }}>
          The haunted house awaits your arrival...
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      gap: '0.75rem', 
      flexWrap: 'wrap',
      padding: '1.25rem',
      background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.5) 0%, rgba(26, 10, 10, 0.5) 100%)',
      borderRadius: '10px',
      border: '2px solid rgba(255, 127, 0, 0.3)',
      boxShadow: '0 6px 24px rgba(255, 127, 0, 0.2)'
    }}>
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} style={{ textAlign: 'center', minWidth: '60px' }}>
          <div style={{ 
            fontSize: '2rem', 
            fontWeight: 'bold', 
            color: '#FF7F00',
            background: 'linear-gradient(135deg, rgba(255, 127, 0, 0.2) 0%, rgba(255, 153, 51, 0.2) 100%)',
            padding: '0.4rem 0.6rem',
            borderRadius: '8px',
            border: '2px solid rgba(255, 127, 0, 0.4)',
            boxShadow: '0 4px 12px rgba(255, 127, 0, 0.3)',
            marginBottom: '0.4rem',
            fontFamily: 'monospace',
            textShadow: '0 0 10px rgba(255, 127, 0, 0.8)',
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            {String(value).padStart(2, '0')}
          </div>
          <div style={{ 
            fontSize: '0.75rem', 
            color: '#aaa', 
            textTransform: 'uppercase',
            fontWeight: '600',
            letterSpacing: '1px'
          }}>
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
        <div className="loading-spinner"></div>
        <p style={{ marginTop: '1rem', color: '#FF7F00', fontSize: '1.1rem' }}>
          Loading your haunted chamber...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <p style={{ 
          color: '#ff6666',
          fontSize: '1.2rem',
          padding: '1.5rem',
          background: 'rgba(139, 0, 0, 0.2)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 0, 0, 0.3)'
        }}>
          ⚠️ {error}
        </p>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <VideoBackground />
      
      {/* Navigation Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <BackToHome />
        <LogoutButton />
      </div>

      <h1 className="spooky-title" style={{ marginBottom: '2rem' }}>
        🎃 BYTE-O-LANTERN 🎃
      </h1>

      <div className="spooky-card fade-in-up" style={{ 
        padding: '2.5rem', 
        borderRadius: '16px',
        maxWidth: '750px',
        margin: '0 auto',
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(26, 10, 10, 0.95) 100%)',
        border: '2px solid rgba(255, 127, 0, 0.4)',
        boxShadow: '0 12px 40px rgba(255, 127, 0, 0.3), inset 0 0 30px rgba(255, 127, 0, 0.05)'
      }}>
        {/* Welcome Header */}
        <h2 className="section-header" style={{ 
          marginBottom: '2rem',
          fontSize: '1.8rem'
        }}>
          👻 Welcome, Team <span style={{ 
            color: '#39FF14',
            textShadow: '0 0 10px rgba(57, 255, 20, 0.6)'
          }}>{teamId}</span>! 👻
        </h2>

        {/* Rules Card */}
        <div style={{ 
          background: 'linear-gradient(135deg, rgba(26, 10, 10, 0.6) 0%, rgba(0, 0, 0, 0.6) 100%)',
          padding: '1.75rem', 
          borderRadius: '12px',
          marginBottom: '2rem',
          border: '2px solid rgba(255, 215, 0, 0.3)',
          boxShadow: '0 4px 16px rgba(255, 215, 0, 0.2)'
        }}>
          <h3 style={{ 
            color: '#FFD700',
            marginBottom: '1rem',
            fontSize: '1.3rem',
            textShadow: '0 0 10px rgba(255, 215, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            📜 Sacred Event Rules
          </h3>
          <ul style={{ 
            textAlign: 'left',
            fontSize: '1rem',
            lineHeight: 2,
            paddingLeft: '1.5rem',
            color: '#ddd'
          }}>
            <li style={{ 
              marginBottom: '0.75rem',
              paddingLeft: '0.5rem',
              borderLeft: '3px solid rgba(255, 127, 0, 0.4)'
            }}>
              Team size: <strong style={{ color: '#FF7F00' }}>Exactly 2 participants</strong>
            </li>
            <li style={{ 
              marginBottom: '0.75rem',
              paddingLeft: '0.5rem',
              borderLeft: '3px solid rgba(255, 127, 0, 0.4)'
            }}>
              Duration: <strong style={{ color: '#FF7F00' }}>60 minutes</strong> once started
            </li>
            <li style={{ 
              marginBottom: '0.75rem',
              paddingLeft: '0.5rem',
              borderLeft: '3px solid rgba(255, 127, 0, 0.4)'
            }}>
              <strong style={{ color: '#FF7F00' }}>No full code submission</strong> — only logic answers
            </li>
            <li style={{ 
              paddingLeft: '0.5rem',
              borderLeft: '3px solid rgba(255, 127, 0, 0.4)'
            }}>
              Stay with your teammate <strong style={{ color: '#FF7F00' }}>throughout!</strong>
            </li>
          </ul>
        </div>

        {/* Countdown Section */}
        <div style={{ 
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <h3 style={{ 
            color: '#FF7F00',
            marginBottom: '1.25rem',
            fontSize: '1.4rem',
            fontFamily: 'var(--font-sans)',
            letterSpacing: '1px',
            textShadow: '0 0 10px rgba(255, 127, 0, 0.5)'
          }}>
            {canEnter ? '⚡ Event is LIVE! ⚡' : '⏳ Event Starts In ⏳'}
          </h3>
          {eventStartTime && <CountdownDisplay targetDate={eventStartTime} />}
        </div>

        {/* Enter Button */}
        <button
          className="btn"
          onClick={canEnter ? handleEnterEvent : undefined}
          disabled={!canEnter}
          style={{
            width: '100%',
            padding: '1.25rem',
            fontSize: '1.35rem',
            minHeight: '60px',
            opacity: canEnter ? 1 : 0.5,
            cursor: canEnter ? 'pointer' : 'not-allowed',
            position: 'relative',
            overflow: 'hidden',
            fontWeight: 'bold',
            letterSpacing: '1px',
            transition: 'all 0.3s ease'
          }}
        >
          {canEnter ? (
            <>
              🏚️ Enter the Haunted House 🏚️
            </>
          ) : (
            <>
              🕯️ Waiting for Event Start...
            </>
          )}
        </button>

        {/* Info Message */}
        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          background: 'rgba(255, 127, 0, 0.05)',
          borderRadius: '8px',
          border: '1px solid rgba(255, 127, 0, 0.2)'
        }}>
          <p style={{ 
            fontSize: '0.9rem', 
            color: '#bbb',
            fontStyle: 'italic',
            textAlign: 'center',
            margin: 0,
            lineHeight: '1.6'
          }}>
            🕯️ The button will <span style={{ color: '#39FF14', fontWeight: 'bold' }}>activate automatically</span> at the official start time. Keep this page open!
          </p>
        </div>

        {/* Spooky Decoration */}
        <div style={{
          textAlign: 'center',
          marginTop: '2rem',
          fontSize: '2rem',
          opacity: '0.3',
          animation: 'float 4s ease-in-out infinite'
        }}>
          🦇 👻 🕷️
        </div>
      </div>

      <EventFooter />
    </div>
  );
}