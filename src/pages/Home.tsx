import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import CountdownTimer from '../components/CountdownTimer';
import EventFooter from '../components/EventFooter';
import VideoBackground from '../components/VideoBackground';
import supabase from '../services/supabaseClient';

// Load Luma button script dynamically
const loadLumaScript = () => {
  if (document.getElementById('luma-checkout')) return;
  const script = document.createElement('script');
  script.id = 'luma-checkout';
  script.src = 'https://embed.lu.ma/checkout-button.js  ';
  script.async = true;
  document.body.appendChild(script);
};

// Initialize Luma button on mount
setTimeout(loadLumaScript, 500);

export default function Home() {
  const { teamId, isLoading } = useAuth();
  const navigate = useNavigate();
  const eventStartTime = new Date('2025-10-30T14:30:00+05:30'); // IST

  // Auto-redirect logged-in users
  useEffect(() => {
    if (!isLoading && teamId) {
      // Check if event already completed
      const checkCompletion = async () => {
        const { data, error } = await supabase
          .from('byteo_event_state')
          .select('event_completed_at')
          .eq('team_id', teamId)
          .single();

        if (error) {
          console.error('Error checking event completion:', error);
          navigate('/dashboard');
          return;
        }

        if (data?.event_completed_at) {
          navigate('/results');
        } else {
          navigate('/dashboard');
        }
      };

      checkCompletion();
    }
  }, [teamId, isLoading, navigate]);

  // Show loader while checking auth
  if (isLoading) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <p>Loading...</p>
      </div>
    );
  }

  // If not logged in, show normal Home page
  return (
    <div className="container" style={{ paddingTop: '0', paddingBottom: '3rem' }}>
      <VideoBackground />

      {/* Spooky Gotham-Style Navbar */}
      <nav style={{
        backgroundColor: '#0a0a0f',
        padding: '0.75rem 1rem',
        borderBottom: '1px solid #333',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: 'var(--font-body)'
      }}>
        <div className="spooky-title" style={{ fontSize: '1.8rem', margin: 0 }}>
          BYTE-O-LANTERN
        </div>
        <div>
          <Link 
            to="/login" 
            style={{ 
              color: '#FF7F00', 
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,127,0,0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            🔑 Team Login
          </Link>
        </div>
      </nav>

      <div style={{ paddingTop: '2rem' }}>
        {/* Countdown Timer */}
        <CountdownTimer targetDate={eventStartTime} />

        <p style={{ textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem', color: '#ddd' }}>
          Halloween Hack ‘n Solve by Amity Competitive Programming Club (ACPC)
        </p>

        {/* Action Section: Register or Login */}
        <div style={{ 
          backgroundColor: '#000000', 
          padding: '1.5rem', 
          borderRadius: '12px',
          maxWidth: '600px',
          margin: '0 auto 2rem',
          textAlign: 'center'
        }}>
          <h2 className="section-header">Ready to Join?</h2>
          
          {/* Luma Button (Official) */}
          <a
            href="https://luma.com/event/evt-vTXfBEGQ6R7bHqk  "
            className="luma-checkout--button"
            data-luma-action="checkout"
            data-luma-event-id="evt-vTXfBEGQ6R7bHqk"
            style={{ 
              display: 'inline-block',
              padding: '0.75rem 2rem',
              fontSize: '1.1rem',
              textDecoration: 'none',
              borderRadius: '8px',
              marginBottom: '1rem'
            }}
          >
            Register Now
          </a>

          <p style={{ fontSize: '0.95rem', color: '#aaa' }}>
            Already registered? <Link to="/login" style={{ color: '#FF7F00' }}>Go to Login</Link>
          </p>
        </div>

        {/* Overview, Details, Rounds */}
        <div style={{ 
          backgroundColor: '#000000', 
          padding: '1.5rem', 
          borderRadius: '12px',
          marginBottom: '2rem'
        }}>
          <h2 className="section-header">Event Overview</h2>
          <p style={{ textAlign: 'center', fontSize: '1rem', lineHeight: 1.6 }}>
            Byte-o-Lantern is a Halloween-inspired coding adventure featuring themed logic puzzles.
            Teams will solve algorithmic challenges in a spooky, interactive UI — no full code submission required!
          </p>
        </div>

        <div style={{ 
          backgroundColor: '#1A0A0A', 
          padding: '1.5rem', 
          borderRadius: '12px', 
          marginBottom: '2rem'
        }}>
          <h2 className="section-header">Key Details</h2>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '1.05rem', lineHeight: 1.8 }}>
            <li><strong>📅 Date:</strong> 30th October 2025</li>
            <li><strong>👥 Team Size:</strong> Exactly 2 participants</li>
            <li><strong>🎟️ Registration:</strong> Free of cost</li>
          </ul>
        </div>

        <div style={{ 
          backgroundColor: '#000000', 
          padding: '1.5rem', 
          borderRadius: '12px'
        }}>
          <h2 className="section-header">Rounds</h2>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '1.05rem', lineHeight: 1.8 }}>
            <li>• <strong>Spot the Curse:</strong> Find bugs in code snippets</li>
            <li>• <strong>Spell Sequence:</strong> Compose spooky function calls</li>
            <li>• <strong>Ghost Path:</strong> Solve visual algorithmic puzzles</li>
          </ul>
        </div>
      </div>

      <EventFooter />
    </div>
  );
}