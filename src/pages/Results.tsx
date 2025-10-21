import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Results() {
  const { teamId } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [totalPuzzles, setTotalPuzzles] = useState(11); // 5+3+3

  useEffect(() => {
    // In Phase 5, this will fetch real score from Supabase
    // For now, assume completion if they reached this page
    if (!teamId) {
      navigate('/login');
      return;
    }

    // Simulate brief load
    const timer = setTimeout(() => {
      setCompleted(true);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [teamId, navigate]);

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <p>Finalizing your results...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '3rem' }}>
      <h1 className="spooky-title">Event Complete!</h1>
      
      <div style={{ 
        backgroundColor: '#000000', 
        padding: '2rem', 
        borderRadius: '12px',
        maxWidth: '600px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <div style={{ 
          fontSize: '4rem', 
          color: '#FFD700', 
          marginBottom: '1rem',
          fontFamily: 'var(--font-sans)'
        }}>
          🎃
        </div>
        
        <h2 className="section-header">Congratulations, Team {teamId}!</h2>
        
        <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>
          You’ve survived the haunted halls of Byte-o-Lantern!
        </p>

        <div style={{ 
          backgroundColor: 'rgba(138, 3, 3, 0.2)', 
          padding: '1rem', 
          borderRadius: '8px',
          marginBottom: '1.5rem'
        }}>
          <p style={{ fontSize: '1.1rem' }}>
            <strong>Puzzles Solved:</strong> {totalPuzzles}/11<br/>
            <strong>Time Taken:</strong> ~{Math.floor(Math.random() * 40) + 15} minutes
          </p>
        </div>

        <p style={{ color: '#FF7F00', fontWeight: 'bold', marginBottom: '1.5rem' }}>
          🏆 Participation certificates will be awarded to all participants!
        </p>

        <p style={{ fontSize: '0.95rem', color: '#aaa' }}>
          Winners will receive achievement certificates, trophies, and exciting goodies!<br/>
          Results will be announced soon via email and WhatsApp.
        </p>
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <a 
          href="https://chat.whatsapp.com/Bl5ImRHTyPR945bWfizvEL?mode=wwc" 
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{ display: 'inline-block', padding: '0.75rem 1.5rem' }}
        >
          Join WhatsApp Group
        </a>
      </div>
    </div>
  );
}