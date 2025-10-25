import { useEffect, useState } from 'react';
import supabase from '../services/supabaseClient';
import EventFooter from '../components/EventFooter';
import BackToHome from '../components/BackToHome';
import VideoBackground from '../components/VideoBackground';

type LeaderboardEntry = {
  team_id: string;
  total_score: number;
  total_time_sec: number;
  rank: number;
};

export default function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLeaderboard = async () => {
      const { data, error } = await supabase
        .from('byteo_final_results')
        .select('team_id, total_score, total_time_sec, rank')
        .eq('is_disqualified', false)
        .order('rank', { ascending: true })
        .limit(20);

      if (!error) setEntries(data || []);
      setLoading(false);
    };

    loadLeaderboard();
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getMedalEmoji = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return '';
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '3rem' }}>
      <VideoBackground />
      <BackToHome />

      <h1 className="spooky-title" style={{ marginBottom: '1rem' }}>
        👻 Haunt-o-Meter 👻
      </h1>
      
      <p style={{
        textAlign: 'center',
        color: '#FF7F00',
        fontSize: '1.2rem',
        marginBottom: '2rem',
        fontWeight: 'bold',
        textShadow: '0 0 10px rgba(255, 127, 0, 0.5)'
      }}>
        🏆 Leaderboard 🏆
      </p>

      <div className="fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(26, 10, 10, 0.95) 100%)',
        padding: '2rem',
        borderRadius: '16px',
        maxWidth: '800px',
        margin: '0 auto',
        border: '2px solid rgba(255, 127, 0, 0.4)',
        boxShadow: '0 12px 40px rgba(255, 127, 0, 0.3), inset 0 0 30px rgba(255, 127, 0, 0.05)'
      }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div className="loading-spinner"></div>
            <p style={{ marginTop: '1rem', color: '#FF7F00' }}>
              Summoning the spirits of top coders...
            </p>
          </div>
        ) : entries.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '3rem 2rem',
            background: 'rgba(255, 127, 0, 0.05)',
            borderRadius: '12px',
            border: '2px solid rgba(255, 127, 0, 0.3)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
            <p style={{ color: '#FF7F00', fontSize: '1.2rem', fontWeight: 'bold' }}>
              No results yet. Event in progress!
            </p>
            <p style={{ color: '#aaa', fontSize: '0.9rem', marginTop: '0.5rem' }}>
              Check back soon to see the top teams!
            </p>
          </div>
        ) : (
          <>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ 
                width: '100%',
                borderCollapse: 'collapse',
                minWidth: '500px'
              }}>
                <thead>
                  <tr style={{
                    background: 'linear-gradient(135deg, rgba(255, 127, 0, 0.2) 0%, rgba(255, 153, 51, 0.2) 100%)',
                    borderBottom: '2px solid rgba(255, 127, 0, 0.5)'
                  }}>
                    <th style={headerStyle}>🏅 Rank</th>
                    <th style={headerStyle}>👥 Team</th>
                    <th style={headerStyle}>🎯 Score</th>
                    <th style={headerStyle}>⏱️ Time</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry, index) => {
                    const isTopThree = entry.rank <= 3;
                    return (
                      <tr 
                        key={entry.team_id}
                        style={{
                          ...rowStyle,
                          background: isTopThree 
                            ? 'linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 127, 0, 0.05) 100%)'
                            : index % 2 === 0 
                              ? 'rgba(0, 0, 0, 0.3)' 
                              : 'rgba(26, 10, 10, 0.2)',
                          animation: `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`,
                          opacity: 0
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 127, 0, 0.15)';
                          e.currentTarget.style.transform = 'scale(1.02)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = isTopThree 
                            ? 'linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 127, 0, 0.05) 100%)'
                            : index % 2 === 0 
                              ? 'rgba(0, 0, 0, 0.3)' 
                              : 'rgba(26, 10, 10, 0.2)';
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        <td style={{
                          ...cellStyle,
                          fontWeight: 'bold',
                          color: isTopThree ? '#FFD700' : '#FF7F00',
                          fontSize: isTopThree ? '1.2rem' : '1rem',
                          textShadow: isTopThree ? '0 0 10px rgba(255, 215, 0, 0.6)' : 'none'
                        }}>
                          {getMedalEmoji(entry.rank)} {entry.rank}
                        </td>
                        <td style={{ 
                          ...cellStyle,
                          fontWeight: 'bold',
                          color: isTopThree ? '#39FF14' : '#fff',
                          textShadow: isTopThree ? '0 0 8px rgba(57, 255, 20, 0.5)' : 'none'
                        }}>
                          {entry.team_id}
                        </td>
                        <td style={{
                          ...cellStyle,
                          color: '#39FF14',
                          fontWeight: 'bold',
                          fontFamily: 'monospace',
                          fontSize: '1.1rem'
                        }}>
                          {entry.total_score}
                        </td>
                        <td style={{
                          ...cellStyle,
                          color: '#FF7F00',
                          fontFamily: 'monospace'
                        }}>
                          {formatTime(entry.total_time_sec)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Info Card */}
            <div style={{
              marginTop: '2rem',
              padding: '1.5rem',
              background: 'linear-gradient(135deg, rgba(255, 127, 0, 0.1) 0%, rgba(26, 10, 10, 0.3) 100%)',
              borderRadius: '12px',
              border: '2px solid rgba(255, 127, 0, 0.3)',
              textAlign: 'center'
            }}>
              <p style={{
                fontSize: '1.05rem',
                color: '#FFD700',
                margin: '0 0 0.75rem 0',
                fontWeight: 'bold',
                textShadow: '0 0 10px rgba(255, 215, 0, 0.5)'
              }}>
                🏆 Top teams win trophies & exciting goodies!
              </p>
              <div style={{
                width: '80px',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #FF7F00, transparent)',
                margin: '1rem auto'
              }}></div>
              <p style={{
                fontSize: '1rem',
                color: '#FF7F00',
                margin: 0,
                fontWeight: '600'
              }}>
                🎓 All participants receive certificates.
              </p>
            </div>
          </>
        )}
      </div>

      <EventFooter />

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

const headerStyle: React.CSSProperties = {
  padding: '1rem 0.75rem',
  textAlign: 'center',
  color: '#FFD700',
  fontWeight: 'bold',
  fontSize: '1rem',
  textShadow: '0 0 10px rgba(255, 215, 0, 0.5)',
  letterSpacing: '0.5px'
};

const rowStyle: React.CSSProperties = {
  borderBottom: '1px solid rgba(255, 127, 0, 0.2)',
  transition: 'all 0.3s ease',
  cursor: 'pointer'
};

const cellStyle: React.CSSProperties = {
  padding: '1rem 0.75rem',
  textAlign: 'center',
  color: '#fff',
  fontSize: '0.95rem'
};