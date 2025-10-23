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
        .limit(20); // Top 20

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

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '3rem' }}>
    <VideoBackground />
    <BackToHome />
      <h1 className="spooky-title">Haunt-o-Meter Leaderboard</h1>
      
      <div style={{ 
        backgroundColor: '#000000', 
        padding: '1.5rem', 
        borderRadius: '12px',
        maxWidth: '700px',
        margin: '0 auto'
      }}>
        {loading ? (
          <p style={{ textAlign: 'center' }}>Summoning the spirits of top coders...</p>
        ) : entries.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#FF7F00' }}>No results yet. Event in progress!</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={headerStyle}>#</th>
                <th style={headerStyle}>Team</th>
                <th style={headerStyle}>Score</th>
                <th style={headerStyle}>Time</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.team_id} style={rowStyle}>
                  <td style={cellStyle}>{entry.rank}</td>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>{entry.team_id}</td>
                  <td style={cellStyle}>{entry.total_score}</td>
                  <td style={cellStyle}>{formatTime(entry.total_time_sec)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <p style={{ 
          marginTop: '1.5rem', 
          fontSize: '0.95rem', 
          color: '#aaa',
          textAlign: 'center'
        }}>
          🏆 Top teams win trophies & goodies!<br/>
          🎓 All participants receive certificates.
        </p>
      </div>
      <EventFooter />
    </div>
  );
}

const headerStyle: React.CSSProperties = {
  padding: '0.75rem',
  textAlign: 'center',
  color: '#FFD700',
  borderBottom: '2px solid #333'
};

const rowStyle: React.CSSProperties = {
  borderBottom: '1px solid #333'
};

const cellStyle: React.CSSProperties = {
  padding: '0.75rem',
  textAlign: 'center',
  color: '#fff'
};