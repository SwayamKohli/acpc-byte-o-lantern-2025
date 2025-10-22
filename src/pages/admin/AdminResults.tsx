import { useState, useEffect } from 'react';
import supabase from '../../services/supabaseClient';

type Result = {
  team_id: string;
  total_score: number;
  total_time_sec: number;
  wrong_attempts: number;
  rank: number;
  is_disqualified: boolean;
  manual_score_adjustment: number;
};

export default function AdminResults() {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    const { data, error } = await supabase
      .from('byteo_final_results')
      .select('*')
      .order('rank', { ascending: true });

    if (!error) setResults(data || []);
    setLoading(false);
  };

  const handleUpdate = async (team_id: string, field: keyof Result, value: any) => {
    const { error } = await supabase
      .from('byteo_final_results')
      .update({ [field]: value })
      .eq('team_id', team_id);

    if (!error) {
      setResults(results.map(r => r.team_id === team_id ? { ...r, [field]: value } : r));
    }
  };

  const recomputeRanks = async () => {
    if (!confirm('Recompute all ranks? This will reset manual adjustments.')) return;
    setSaving(true);
    const { error } = await supabase.rpc('compute_final_results');
    if (error) {
      alert('Failed to recompute ranks');
    } else {
      loadResults();
    }
    setSaving(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) return <div className="container">Loading results...</div>;

  return (
    <div className="container">
      <h1 className="spooky-title">Event Results</h1>

      <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
        <button 
          className="btn" 
          onClick={recomputeRanks}
          disabled={saving}
          style={{ backgroundColor: '#800' }}
        >
          {saving ? 'Recomputing...' : 'Recompute Ranks'}
        </button>
        <p style={{ fontSize: '0.85rem', color: '#aaa', marginTop: '0.5rem' }}>
          Recomputes scores from raw submissions (resets manual adjustments)
        </p>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#000' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Rank</th>
              <th style={tableHeaderStyle}>Team</th>
              <th style={tableHeaderStyle}>Score</th>
              <th style={tableHeaderStyle}>Time</th>
              <th style={tableHeaderStyle}>Wrong</th>
              <th style={tableHeaderStyle}>Adjust</th>
              <th style={tableHeaderStyle}>Disqualified</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.team_id} style={{ 
                backgroundColor: r.is_disqualified ? 'rgba(138, 3, 3, 0.2)' : '#1A0A0A',
                opacity: r.is_disqualified ? 0.7 : 1
              }}>
                <td style={tableCellStyle}>{r.rank}</td>
                <td style={tableCellStyle}><strong>{r.team_id}</strong></td>
                <td style={tableCellStyle}>{r.total_score + r.manual_score_adjustment}</td>
                <td style={tableCellStyle}>{formatTime(r.total_time_sec)}</td>
                <td style={tableCellStyle}>{r.wrong_attempts}</td>
                <td style={tableCellStyle}>
                  <input
                    type="number"
                    value={r.manual_score_adjustment}
                    onChange={(e) => handleUpdate(r.team_id, 'manual_score_adjustment', Number(e.target.value))}
                    style={{ width: '60px', padding: '2px', fontSize: '0.9rem' }}
                  />
                </td>
                <td style={tableCellStyle}>
                  <label>
                    <input
                      type="checkbox"
                      checked={r.is_disqualified}
                      onChange={(e) => handleUpdate(r.team_id, 'is_disqualified', e.target.checked)}
                    />
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#000', borderRadius: '8px' }}>
        <h3 className="section-header">How It Works</h3>
        <ul style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
          <li>✅ <strong>Final Score</strong> = <code>total_score + manual_score_adjustment</code></li>
          <li>🚫 <strong>Disqualified</strong> teams are hidden from public leaderboard</li>
          <li>🔄 Use <strong>Recompute Ranks</strong> to reset to raw submission data</li>
        </ul>
      </div>
    </div>
  );
}

const tableHeaderStyle: React.CSSProperties = {
  padding: '0.75rem',
  textAlign: 'center',
  backgroundColor: '#000',
  color: '#FF7F00',
  borderBottom: '1px solid #333'
};

const tableCellStyle: React.CSSProperties = {
  padding: '0.75rem',
  textAlign: 'center',
  borderBottom: '1px solid #333',
  color: '#fff'
};