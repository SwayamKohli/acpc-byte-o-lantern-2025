import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import supabase from '../services/supabaseClient';
import EventFooter from '../components/EventFooter';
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
          .maybeSingle();

        if (error) {
          console.error('Supabase error fetching result:', error.message);
        }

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

  if (loading || !result) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <div className="loading-spinner"></div>
        <p style={{ marginTop: '1rem', color: '#FF7F00', fontSize: '1.1rem' }}>
          Summoning your results from the spirit realm...
        </p>
      </div>
    );
  }

  const { rank, total_score, total_time_sec } = result;

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '3rem' }}>
      <VideoBackground />
      
      {/* Logout Button positioned top-right */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'flex-end',
        marginBottom: '1.5rem'
      }}>
        <LogoutButton />
      </div>

      <h1 className="spooky-title" style={{ marginBottom: '2rem' }}>
        🎃 Event Complete! 🎃
      </h1>

      <div className="fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(26, 10, 10, 0.95) 100%)',
        padding: '2.5rem',
        borderRadius: '16px',
        maxWidth: '650px',
        margin: '0 auto',
        textAlign: 'center',
        border: '2px solid rgba(255, 127, 0, 0.4)',
        boxShadow: '0 12px 40px rgba(255, 127, 0, 0.3), inset 0 0 30px rgba(255, 127, 0, 0.05)',
        position: 'relative'
      }}>
        {/* Trophy/Pumpkin Icon */}
        <div style={{
          fontSize: '5rem',
          marginBottom: '1.5rem',
          animation: 'float 3s ease-in-out infinite',
          filter: 'drop-shadow(0 0 20px currentColor)',
          color: rank === 1 ? '#FFD700' : '#FF7F00'
        }}>
          {rank === 1 ? '🏆' : '🎃'}
        </div>

        {/* Congratulations Header */}
        <h2 className="section-header" style={{ 
          marginBottom: '2rem',
          fontSize: '2rem'
        }}>
          🎊 Congratulations, Team <span style={{ 
            color: '#39FF14',
            textShadow: '0 0 15px rgba(57, 255, 20, 0.6)'
          }}>{teamId}</span>! 🎊
        </h2>

        {/* Results Card */}
        {rank > 0 && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(26, 10, 10, 0.6) 0%, rgba(0, 0, 0, 0.6) 100%)',
            padding: '2rem',
            borderRadius: '12px',
            marginBottom: '2rem',
            border: '2px solid rgba(255, 127, 0, 0.3)',
            boxShadow: '0 4px 16px rgba(255, 127, 0, 0.2)'
          }}>
            {/* Rank */}
            <div style={{ 
              marginBottom: '1.5rem',
              padding: '1rem',
              background: 'rgba(255, 215, 0, 0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(255, 215, 0, 0.3)'
            }}>
              <p style={{ 
                fontSize: '1.4rem',
                margin: 0,
                color: '#FFD700',
                fontWeight: 'bold',
                textShadow: '0 0 10px rgba(255, 215, 0, 0.6)'
              }}>
                🏅 Final Rank: <span style={{ fontSize: '1.8rem' }}>#{rank}</span>
              </p>
            </div>

            {/* Score and Time */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              marginTop: '1rem'
            }}>
              <div style={{
                padding: '1rem',
                background: 'rgba(57, 255, 20, 0.05)',
                borderRadius: '8px',
                border: '1px solid rgba(57, 255, 20, 0.3)'
              }}>
                <p style={{ 
                  fontSize: '0.9rem',
                  color: '#aaa',
                  margin: '0 0 0.5rem 0'
                }}>
                  🎯 Score
                </p>
                <p style={{
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  color: '#39FF14',
                  margin: 0,
                  textShadow: '0 0 10px rgba(57, 255, 20, 0.5)',
                  fontFamily: 'monospace'
                }}>
                  {total_score}
                </p>
              </div>

              <div style={{
                padding: '1rem',
                background: 'rgba(255, 127, 0, 0.05)',
                borderRadius: '8px',
                border: '1px solid rgba(255, 127, 0, 0.3)'
              }}>
                <p style={{ 
                  fontSize: '0.9rem',
                  color: '#aaa',
                  margin: '0 0 0.5rem 0'
                }}>
                  ⏱️ Time
                </p>
                <p style={{
                  fontSize: '1.6rem',
                  fontWeight: 'bold',
                  color: '#FF7F00',
                  margin: 0,
                  textShadow: '0 0 10px rgba(255, 127, 0, 0.5)',
                  fontFamily: 'monospace'
                }}>
                  {formatTime(total_time_sec)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Certificates Section */}
        <div style={{
          background: 'rgba(255, 127, 0, 0.05)',
          padding: '1.5rem',
          borderRadius: '12px',
          border: '2px solid rgba(255, 127, 0, 0.3)',
          marginBottom: '1.5rem'
        }}>
          <p style={{ 
            color: '#FF7F00',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            margin: '0 0 1rem 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}>
            🎓 Participation certificates will be awarded to all participants!
          </p>
          
          <div style={{
            width: '60px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #FF7F00, transparent)',
            margin: '1rem auto'
          }}></div>

          <p style={{ 
            color: '#FFD700',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            margin: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            textShadow: '0 0 10px rgba(255, 215, 0, 0.5)'
          }}>
            🏆 Winners will receive achievement certificates, trophies, and exciting goodies!
          </p>
        </div>

        {/* WhatsApp CTA */}
        <div style={{ marginTop: '2rem' }}>
          <p style={{ 
            fontSize: '1rem',
            color: '#ddd',
            marginBottom: '1rem'
          }}>
            Join our community to stay updated!
          </p>
          <a
            href="https://chat.whatsapp.com/Bl5ImRHTyPR945bWfizvEL?mode=wwc"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{
              display: 'inline-block',
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, #25D366 0%, #20BA5A 100%)',
              color: '#000',
              fontWeight: 'bold',
              fontSize: '1.1rem',
              textDecoration: 'none',
              borderRadius: '10px',
              boxShadow: '0 6px 20px rgba(37, 211, 102, 0.4)',
              transition: 'all 0.3s ease',
              border: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(37, 211, 102, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.4)';
            }}
          >
            💬 Join WhatsApp Group
          </a>
        </div>

        {/* Floating decorations */}
        <div style={{
          position: 'absolute',
          bottom: '-20px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '2rem',
          opacity: '0.3',
          animation: 'float 4s ease-in-out infinite'
        }}>
          👻 🎃 🦇
        </div>
      </div>

      <EventFooter />
    </div>
  );
}