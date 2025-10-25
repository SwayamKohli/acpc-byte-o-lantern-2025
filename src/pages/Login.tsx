import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import BackToHome from '../components/BackToHome';
import EventFooter from '../components/EventFooter';
import VideoBackground from '../components/VideoBackground';

export default function Login() {
  const [teamId, setTeamId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamId.trim() || !password) {
      setError('Please enter both Team ID and Password');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const success = await login(teamId.trim(), password);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid Team ID or Password. Check your credentials again.');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
      <VideoBackground />
      <BackToHome />
      
      <h1 className="spooky-title" style={{ marginBottom: '2rem' }}>
        🎃 BYTE-O-LANTERN 🎃
      </h1>
      
      <div className="fade-in-up" style={{ 
        padding: '2rem', 
        borderRadius: '16px',
        maxWidth: '550px',
        margin: '0 auto',
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(26, 10, 10, 0.95) 100%)',
        border: '2px solid rgba(255, 127, 0, 0.4)',
        boxShadow: '0 12px 40px rgba(255, 127, 0, 0.3), inset 0 0 30px rgba(255, 127, 0, 0.05)',
        position: 'relative',
        zIndex: 1
      }}>
        <h2 className="section-header" style={{ marginBottom: '1rem' }}>
          🔑 Team Login
        </h2>
        
        <p style={{ 
          textAlign: 'center', 
          marginBottom: '2rem', 
          color: '#ccc',
          fontSize: '0.95rem',
          lineHeight: '1.6'
        }}>
          Enter the <span style={{ color: '#FF7F00', fontWeight: 'bold' }}>sacred credentials</span> shared with your team
        </p>

        <form onSubmit={handleSubmit}>
          {/* Team ID Input */}
          <div style={{ marginBottom: '1.5rem', position: 'relative', zIndex: 2 }}>
            <label 
              htmlFor="teamId" 
              style={{ 
                display: 'block', 
                marginBottom: '0.6rem', 
                color: '#FF7F00',
                fontWeight: '600',
                fontSize: '0.95rem',
                letterSpacing: '0.5px'
              }}
            >
              👥 Team ID
            </label>
            <input
              id="teamId"
              type="text"
              value={teamId}
              onChange={(e) => setTeamId(e.target.value)}
              placeholder="e.g., BL-2025-001"
              style={{ 
                width: '100%',
                padding: '0.85rem 1rem',
                fontSize: '16px',
                minHeight: '50px',
                borderRadius: '8px',
                background: 'rgba(0, 0, 0, 0.5)',
                border: '2px solid rgba(255, 127, 0, 0.3)',
                color: '#fff',
                transition: 'all 0.3s ease',
                outline: 'none',
                fontFamily: 'monospace',
                position: 'relative',
                zIndex: 2
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.6)';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 127, 0, 0.4)';
                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.7)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.3)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.5)';
              }}
              required
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: '1.75rem', position: 'relative', zIndex: 2 }}>
            <label 
              htmlFor="password" 
              style={{ 
                display: 'block', 
                marginBottom: '0.6rem', 
                color: '#FF7F00',
                fontWeight: '600',
                fontSize: '0.95rem',
                letterSpacing: '0.5px'
              }}
            >
              🔐 Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ 
                width: '100%',
                padding: '0.85rem 1rem',
                fontSize: '16px',
                minHeight: '50px',
                borderRadius: '8px',
                background: 'rgba(0, 0, 0, 0.5)',
                border: '2px solid rgba(255, 127, 0, 0.3)',
                color: '#fff',
                transition: 'all 0.3s ease',
                outline: 'none',
                fontFamily: 'monospace',
                letterSpacing: '2px',
                position: 'relative',
                zIndex: 2
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.6)';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 127, 0, 0.4)';
                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.7)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.3)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.5)';
              }}
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <div style={{ 
              background: 'linear-gradient(135deg, rgba(139, 0, 0, 0.3) 0%, rgba(138, 3, 3, 0.3) 100%)',
              color: '#ff6666',
              padding: '1rem', 
              borderRadius: '8px',
              marginBottom: '1.5rem',
              textAlign: 'center',
              border: '1px solid rgba(255, 0, 0, 0.3)',
              fontSize: '0.9rem',
              fontWeight: '500',
              boxShadow: '0 4px 12px rgba(139, 0, 0, 0.3)',
              animation: 'shake 0.5s ease-in-out',
              position: 'relative',
              zIndex: 2
            }}>
              ⚠️ {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn"
            style={{ 
              width: '100%', 
              padding: '1rem', 
              fontSize: '1.15rem',
              minHeight: '54px',
              opacity: isSubmitting ? 0.7 : 1,
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              position: 'relative',
              overflow: 'hidden',
              zIndex: 2
            }}
          >
            {isSubmitting ? (
              <>
                <span style={{ opacity: 0.7 }}>👻 Authenticating...</span>
              </>
            ) : (
              <>🏚️ Enter the Haunted House</>
            )}
          </button>
        </form>

        {/* Registration Link */}
        <div style={{
          marginTop: '2rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid rgba(255, 127, 0, 0.2)',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2
        }}>
          <p style={{ 
            fontSize: '0.9rem', 
            color: '#aaa',
            marginBottom: '0.5rem'
          }}>
            Haven't registered yet?
          </p>
          <a 
            href="https://luma.com/zcqxximk" 
            target="_blank" 
            rel="noopener noreferrer"
            className="glow-link"
            style={{
              fontSize: '0.95rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              background: 'rgba(255, 127, 0, 0.1)',
              border: '1px solid rgba(255, 127, 0, 0.3)',
              transition: 'all 0.3s ease',
              color: '#FF7F00',
              textDecoration: 'none',
              position: 'relative',
              zIndex: 2
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 127, 0, 0.2)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 127, 0, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 127, 0, 0.1)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            🎃 Register for Byte-o-Lantern
          </a>
        </div>
      </div>

      <EventFooter />

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
      `}</style>
    </div>
  );
}