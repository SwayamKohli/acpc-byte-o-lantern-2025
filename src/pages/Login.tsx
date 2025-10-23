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
      <h1 className="spooky-title">BYTE-O-LANTERN</h1>
      
      <div style={{ 
        backgroundColor: '#000000', 
        padding: '1.75rem', 
        borderRadius: '12px',
        maxWidth: '500px',
        margin: '0 auto'
      }}>
        <h2 className="section-header">Team Login</h2>
        <p style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#ccc' }}>
          Enter the credentials shared to you
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label 
              htmlFor="teamId" 
              style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00' }}
            >
              Team ID
            </label>
            <input
              id="teamId"
              type="text"
              value={teamId}
              onChange={(e) => setTeamId(e.target.value)}
              placeholder="e.g., BL-2025-001"
              className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-white"
              style={{ fontSize: '16px', minHeight: '48px' }}
              required
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label 
              htmlFor="password" 
              style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00' }}
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-white"
              style={{ fontSize: '16px', minHeight: '48px' }}
              required
            />
          </div>

          {error && (
            <div style={{ 
              backgroundColor: 'rgba(138, 3, 3, 0.2)', 
              color: '#FF7F00', 
              padding: '0.75rem', 
              borderRadius: '6px',
              marginBottom: '1.25rem',
              textAlign: 'center'
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn"
            style={{ 
              width: '100%', 
              padding: '0.85rem', 
              fontSize: '1.15rem',
              minHeight: '52px'
            }}
          >
            {isSubmitting ? 'Authenticating...' : 'Enter the Haunted House'}
          </button>
        </form>

        <p style={{ 
          textAlign: 'center', 
          marginTop: '1.5rem', 
          fontSize: '0.9rem', 
          color: '#aaa' 
        }}>
          Haven’t registered?{' '}
          <a 
            href="https://luma.com/zcqxximk" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#FF7F00', textDecoration: 'underline' }}
          >
            Register for Byte-o-Lantern
          </a>
        </p>
      </div>
    <EventFooter />
    </div>
  );
}