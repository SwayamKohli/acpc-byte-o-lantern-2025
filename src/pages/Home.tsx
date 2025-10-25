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
  script.src = 'https://embed.lu.ma/checkout-button.js';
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
        <div className="loading-spinner"></div>
        <p style={{ marginTop: '1rem', color: '#FF7F00' }}>Summoning the spirits...</p>
      </div>
    );
  }

  // If not logged in, show normal Home page
  return (
    <div className="container" style={{ paddingTop: '0', paddingBottom: '3rem' }}>
      <VideoBackground />

      {/* Enhanced Spooky Gotham-Style Navbar */}
      <nav style={{
        background: 'linear-gradient(135deg, rgba(10, 10, 15, 0.95) 0%, rgba(26, 10, 10, 0.95) 100%)',
        padding: '1rem 1.5rem',
        borderBottom: '2px solid rgba(255, 127, 0, 0.3)',
        borderRadius: '0 0 12px 12px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: 'var(--font-body)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 127, 0, 0.2)',
        backdropFilter: 'blur(10px)'
      }}>
        <div className="spooky-title" style={{ 
          fontSize: '1.8rem', 
          margin: 0,
          textShadow: '0 0 10px rgba(255, 127, 0, 0.8), 0 0 20px rgba(255, 127, 0, 0.6)'
        }}>
          🎃 BYTE-O-LANTERN 🎃
        </div>
        <div>
          <Link 
            to="/login" 
            style={{ 
              color: '#FF7F00', 
              textDecoration: 'none',
              padding: '0.6rem 1.2rem',
              borderRadius: '8px',
              border: '2px solid rgba(255, 127, 0, 0.5)',
              transition: 'all 0.3s ease',
              fontWeight: 'bold',
              display: 'inline-block',
              background: 'rgba(255, 127, 0, 0.1)',
              boxShadow: '0 0 10px rgba(255, 127, 0, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 127, 0, 0.3)';
              e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.8)';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 127, 0, 0.6)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 127, 0, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.5)';
              e.currentTarget.style.boxShadow = '0 0 10px rgba(255, 127, 0, 0.3)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            🔑 Team Login
          </Link>
        </div>
      </nav>

      <div style={{ paddingTop: '2rem' }}>
        {/* Countdown Timer with enhanced styling */}
        <div style={{ marginBottom: '2rem' }}>
          <CountdownTimer targetDate={eventStartTime} />
        </div>

        <p style={{ 
          textAlign: 'center', 
          marginBottom: '2.5rem', 
          fontSize: '1.15rem', 
          color: '#ddd',
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)',
          lineHeight: '1.8',
          fontWeight: '300',
          letterSpacing: '0.5px'
        }}>
          👻 Halloween Hack 'n Solve by <span style={{ 
            color: '#FF7F00', 
            fontWeight: 'bold',
            textShadow: '0 0 10px rgba(255, 127, 0, 0.6)'
          }}>Amity Competitive Programming Club (ACPC)</span> 🕷️
        </p>

        {/* Action Section: Register or Login */}
        <div className="spooky-card" style={{ 
          padding: '2rem', 
          borderRadius: '16px',
          maxWidth: '650px',
          margin: '0 auto 2.5rem',
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(26, 10, 10, 0.9) 100%)',
          border: '2px solid rgba(255, 127, 0, 0.4)',
          boxShadow: '0 8px 32px rgba(255, 127, 0, 0.3), inset 0 0 30px rgba(255, 127, 0, 0.05)'
        }}>
          <h2 className="section-header" style={{ 
            marginBottom: '1.5rem',
            fontSize: '2rem'
          }}>
            🕸️ Ready to Join? 🕸️
          </h2>
          
          {/* Luma Button (Official) with enhanced styling */}
          <div style={{ marginBottom: '1.5rem' }}>
            <a
              href="https://luma.com/event/evt-vTXfBEGQ6R7bHqk"
              className="luma-checkout--button btn"
              data-luma-action="checkout"
              data-luma-event-id="evt-vTXfBEGQ6R7bHqk"
            >
              🎃 Register Now 🎃
            </a>
          </div>

          <p style={{ 
            fontSize: '1rem', 
            color: '#bbb',
            marginTop: '1rem'
          }}>
          </p>
        </div>

        {/* Overview with enhanced card */}
        <div className="spooky-card fade-in-up" style={{ 
          padding: '2rem', 
          borderRadius: '16px',
          marginBottom: '2rem',
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(26, 10, 10, 0.85) 100%)',
          border: '2px solid rgba(255, 127, 0, 0.3)',
          animationDelay: '0.1s'
        }}>
          <h2 className="section-header" style={{ marginBottom: '1.5rem' }}>
            🦇 Event Overview 🦇
          </h2>
          <p style={{ 
            textAlign: 'center', 
            fontSize: '1.05rem', 
            lineHeight: 1.8,
            color: '#e0e0e0',
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            <span style={{ color: '#FF7F00', fontWeight: 'bold' }}>Byte-o-Lantern</span> is a <span style={{ 
              background: 'linear-gradient(90deg, #FF7F00, #FF9933)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 'bold'
            }}>Halloween-inspired</span> coding adventure featuring themed logic puzzles.
            Teams will solve algorithmic challenges in a spooky, interactive UI — <span style={{ 
              color: '#39FF14', 
              fontWeight: 'bold',
              textShadow: '0 0 5px rgba(57, 255, 20, 0.5)'
            }}>no full code submission required!</span>
          </p>
        </div>

        {/* Key Details with icons and enhanced styling */}
        <div className="spooky-card fade-in-up" style={{ 
          padding: '2rem', 
          borderRadius: '16px', 
          marginBottom: '2rem',
          background: 'linear-gradient(135deg, rgba(26, 10, 10, 0.9) 0%, rgba(0, 0, 0, 0.9) 100%)',
          border: '2px solid rgba(255, 127, 0, 0.3)',
          animationDelay: '0.2s'
        }}>
          <h2 className="section-header" style={{ marginBottom: '1.5rem' }}>
            📜 Key Details 📜
          </h2>
          <ul className="spooky-list" style={{ 
            listStyle: 'none', 
            padding: 0, 
            fontSize: '1.1rem', 
            lineHeight: 2,
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            <li style={{ 
              padding: '0.5rem 0', 
              borderBottom: '1px solid rgba(255, 127, 0, 0.2)',
              transition: 'all 0.3s ease'
            }}>
              <strong style={{ color: '#FF7F00' }}>📅 Date:</strong> 30th October 2025
            </li>
            <li style={{ 
              padding: '0.5rem 0', 
              borderBottom: '1px solid rgba(255, 127, 0, 0.2)',
              transition: 'all 0.3s ease'
            }}>
              <strong style={{ color: '#FF7F00' }}>👥 Team Size:</strong> Exactly 2 participants
            </li>
            <li style={{ 
              padding: '0.5rem 0',
              transition: 'all 0.3s ease'
            }}>
              <strong style={{ color: '#FF7F00' }}>🎟️ Registration:</strong> <span style={{ 
                color: '#39FF14',
                fontWeight: 'bold',
                textShadow: '0 0 5px rgba(57, 255, 20, 0.5)'
              }}>Free of cost</span>
            </li>
          </ul>
        </div>

        {/* Rounds with enhanced styling */}
        <div className="spooky-card fade-in-up" style={{ 
          padding: '2rem', 
          borderRadius: '16px',
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(26, 10, 10, 0.9) 100%)',
          border: '2px solid rgba(255, 127, 0, 0.3)',
          animationDelay: '0.3s'
        }}>
          <h2 className="section-header" style={{ marginBottom: '1.5rem' }}>
            🎭 Challenge Rounds 🎭
          </h2>
          <ul style={{ 
            listStyle: 'none', 
            padding: 0, 
            fontSize: '1.05rem', 
            lineHeight: 2
          }}>
            <li style={{ 
              padding: '1rem',
              marginBottom: '1rem',
              background: 'rgba(255, 127, 0, 0.05)',
              borderRadius: '8px',
              borderLeft: '4px solid #FF7F00',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 127, 0, 0.15)';
              e.currentTarget.style.transform = 'translateX(10px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 127, 0, 0.05)';
              e.currentTarget.style.transform = 'translateX(0)';
            }}>
              <strong style={{ color: '#FF7F00', fontSize: '1.15rem' }}>🐛 Spot the Curse:</strong>
              <span style={{ display: 'block', marginTop: '0.3rem', color: '#ddd' }}>
                Find bugs in haunted code snippets
              </span>
            </li>
            <li style={{ 
              padding: '1rem',
              marginBottom: '1rem',
              background: 'rgba(255, 127, 0, 0.05)',
              borderRadius: '8px',
              borderLeft: '4px solid #FF7F00',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 127, 0, 0.15)';
              e.currentTarget.style.transform = 'translateX(10px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 127, 0, 0.05)';
              e.currentTarget.style.transform = 'translateX(0)';
            }}>
              <strong style={{ color: '#FF7F00', fontSize: '1.15rem' }}>✨ Spell Sequence:</strong>
              <span style={{ display: 'block', marginTop: '0.3rem', color: '#ddd' }}>
                Compose mysterious spooky function calls
              </span>
            </li>
            <li style={{ 
              padding: '1rem',
              background: 'rgba(255, 127, 0, 0.05)',
              borderRadius: '8px',
              borderLeft: '4px solid #FF7F00',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 127, 0, 0.15)';
              e.currentTarget.style.transform = 'translateX(10px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 127, 0, 0.05)';
              e.currentTarget.style.transform = 'translateX(0)';
            }}>
              <strong style={{ color: '#FF7F00', fontSize: '1.15rem' }}>👻 Ghost Path:</strong>
              <span style={{ display: 'block', marginTop: '0.3rem', color: '#ddd' }}>
                Solve visual algorithmic puzzles
              </span>
            </li>
          </ul>
        </div>
      </div>

      <EventFooter />
    </div>
  );
}