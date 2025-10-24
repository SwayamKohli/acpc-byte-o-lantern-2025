import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import supabase from '../services/supabaseClient';
import EventFooter from '../components/EventFooter';
import BackToHome from '../components/BackToHome';
import VideoBackground from '../components/VideoBackground';
import LogoutButton from '../components/LogoutButton';

type FinalResult = {
  total_score: number;
  total_time_sec: number;
  rank: number;
};

export default function Results() {
  const { teamId } = useAuth();
  const navigate = useNavigate();
  const [result, setResult] = useState<FinalResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadResult = async () => {
      if (!teamId) {
        navigate('/login');
        return;
      }

      try {
        const { data, error } = await supabase
          .from('byteo_final_results')
          .select('total_score, total_time_sec, rank')
          .eq('team_id', teamId)
          .maybeSingle(); // <-- allows 0 rows without throwing

        if (error) {
          console.error('Supabase error fetching result:', error.message);
        }

        // Fallback to default values if no row exists
        setResult(data ?? { total_score: 0, total_time_sec: 0, rank: 0 });
      } catch (err) {
        console.error('Unexpected error:', err);
        setResult({ total_score: 0, total_time_sec: 0, rank: 0 });
      } finally {
        setLoading(false);
      }
    };

    loadResult();
  }, [teamId, navigate]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  // Early return if loading or result is null
  if (loading || !result) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <p>Summoning your results from the spirit realm...</p>
      </div>
    );
  }

  const { rank, total_score, total_time_sec } = result;

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '3rem' }}>
    <VideoBackground />    
    <BackToHome />
    <LogoutButton /> 
      <h1 className="spooky-title">Event Complete!</h1>

      <div
        style={{
          backgroundColor: '#000000',
          padding: '2rem',
          borderRadius: '12px',
          maxWidth: '600px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: '4rem',
            color: rank === 1 ? '#FFD700' : '#FF7F00',
            marginBottom: '1rem',
            fontFamily: 'var(--font-sans)',
          }}
        >
          {rank === 1 ? '🏆' : '🎃'}
        </div>

        <h2 className="section-header">Congratulations, Team {teamId}!</h2>

        {rank > 0 && (
          <div
            style={{
              backgroundColor: 'rgba(138, 3, 3, 0.2)',
              padding: '1rem',
              borderRadius: '8px',
              marginBottom: '1.5rem',
            }}
          >
            <p style={{ fontSize: '1.2rem', margin: '0.25rem 0' }}>
              <strong>Final Rank:</strong> #{rank}
            </p>
            <p style={{ fontSize: '1.1rem', margin: '0.25rem 0' }}>
              <strong>Score:</strong> {total_score}
            </p>
            <p style={{ fontSize: '1.1rem', margin: '0.25rem 0' }}>
              <strong>Time:</strong> {formatTime(total_time_sec)}
            </p>
          </div>
        )}

        <p style={{ color: '#FF7F00', fontWeight: 'bold', marginBottom: '1.5rem' }}>
          🎓 Participation certificates will be awarded to all participants!
        </p>

        <p style={{ color: '#FFD700', fontWeight: 'bold', marginBottom: '1.5rem' }}>
          🏆 Winners will receive achievement certificates, trophies, and exciting goodies!
        </p>

        <div style={{ marginTop: '1.5rem' }}>
          <a
            href="https://chat.whatsapp.com/Bl5ImRHTyPR945bWfizvEL?mode=wwc"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{
              display: 'inline-block',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#25D366',
              color: '#000',
              fontWeight: 'bold',
            }}
          >
            💬 Join WhatsApp Group
          </a>
        </div>
      </div>
      <EventFooter />
    </div>
  );
}