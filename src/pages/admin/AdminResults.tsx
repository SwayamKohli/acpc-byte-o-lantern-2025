import { useState, useEffect } from 'react';
import supabase from '../../services/supabaseClient';
import { useAuth } from '../../contexts/AuthContext';
import EventFooter from '../../components/EventFooter';
import LogoutButton from '../../components/LogoutButton';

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
  const { teamId: adminId } = useAuth();
  const [results, setResults] = useState<Result[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadResults();
    loadAuditLogs();
  }, []);

  const loadResults = async () => {
    const { data, error } = await supabase
      .from('byteo_final_results')
      .select('*')
      .order('rank', { ascending: true });

    if (!error) setResults(data || []);
    setLoading(false);
  };

  const loadAuditLogs = async () => {
    const { data } = await supabase
      .from('byteo_admin_audit')
      .select('*')
      .order('changed_at', { ascending: false });
    setAuditLogs(data || []);
  };

  const logChange = async (
    targetTeamId: string,
    field: string,
    oldValue: any,
    newValue: any
  ) => {
    try {
      await supabase.rpc('log_admin_change', {
        input_admin_team_id: adminId,
        input_target_team_id: targetTeamId,
        input_field_name: field,
        input_old_value: String(oldValue),
        input_new_value: String(newValue),
      });
      loadAuditLogs();
    } catch (err) {
      console.error('Failed to log admin change:', err);
    }
  };

  const handleUpdate = async (team_id: string, field: keyof Result, value: any) => {
    const oldVal = results.find((r) => r.team_id === team_id)?.[field];

    const { error } = await supabase
      .from('byteo_final_results')
      .update({ [field]: value })
      .eq('team_id', team_id);

    if (!error) {
      setResults((prev) =>
        prev.map((r) => (r.team_id === team_id ? { ...r, [field]: value } : r))
      );

      logChange(team_id, field, oldVal, value);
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

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <div className="loading-spinner"></div>
        <p style={{ marginTop: '1rem', color: '#FF7F00' }}>Loading results...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ 
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h1 className="spooky-title">🏆 Event Results</h1>
        <LogoutButton />
      </div>

      {/* Recompute Button */}
      <div style={{ 
        marginBottom: '2rem',
        textAlign: 'center',
        padding: '1.5rem',
        background: 'linear-gradient(135deg, rgba(139, 0, 0, 0.2) 0%, rgba(102, 0, 0, 0.2) 100%)',
        borderRadius: '12px',
        border: '2px solid rgba(139, 0, 0, 0.4)'
      }}>
        <button
          className="btn"
          onClick={recomputeRanks}
          disabled={saving}
          style={{ 
            background: 'linear-gradient(135deg, #8B0000 0%, #660000 100%)',
            fontSize: '1.1rem',
            padding: '0.9rem 2rem'
          }}
        >
          {saving ? '🔄 Recomputing...' : '🔄 Recompute Ranks'}
        </button>
        <p style={{ 
          fontSize: '0.9rem',
          color: '#aaa',
          marginTop: '0.75rem',
          fontStyle: 'italic'
        }}>
          ⚠️ Recomputes scores from raw submissions (resets manual adjustments)
        </p>
      </div>

      {/* Results Table */}
      <div style={{ 
        overflowX: 'auto',
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(26, 10, 10, 0.9) 100%)',
        padding: '1.5rem',
        borderRadius: '12px',
        border: '2px solid rgba(255, 127, 0, 0.4)',
        boxShadow: '0 8px 32px rgba(255, 127, 0, 0.3)'
      }}>
        <table style={{ 
          width: '100%',
          borderCollapse: 'collapse',
          minWidth: '800px'
        }}>
          <thead>
            <tr style={{
              background: 'linear-gradient(135deg, rgba(255, 127, 0, 0.2) 0%, rgba(255, 153, 51, 0.2) 100%)',
              borderBottom: '2px solid rgba(255, 127, 0, 0.5)'
            }}>
              <th style={tableHeaderStyle}>🏅 Rank</th>
              <th style={tableHeaderStyle}>👥 Team</th>
              <th style={tableHeaderStyle}>🎯 Score</th>
              <th style={tableHeaderStyle}>⏱️ Time</th>
              <th style={tableHeaderStyle}>❌ Wrong</th>
              <th style={tableHeaderStyle}>⚙️ Adjust</th>
              <th style={tableHeaderStyle}>🚫 DQ</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, index) => (
              <tr
                key={r.team_id}
                style={{
                  background: r.is_disqualified 
                    ? 'linear-gradient(135deg, rgba(139, 0, 0, 0.3) 0%, rgba(102, 0, 0, 0.2) 100%)'
                    : index % 2 === 0 
                      ? 'rgba(0, 0, 0, 0.3)' 
                      : 'rgba(26, 10, 10, 0.2)',
                  opacity: r.is_disqualified ? 0.6 : 1,
                  borderBottom: '1px solid rgba(255, 127, 0, 0.2)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 127, 0, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = r.is_disqualified 
                    ? 'linear-gradient(135deg, rgba(139, 0, 0, 0.3) 0%, rgba(102, 0, 0, 0.2) 100%)'
                    : index % 2 === 0 
                      ? 'rgba(0, 0, 0, 0.3)' 
                      : 'rgba(26, 10, 10, 0.2)';
                }}
              >
                <td style={{
                  ...tableCellStyle,
                  fontWeight: 'bold',
                  color: r.rank <= 3 ? '#FFD700' : '#FF7F00',
                  fontSize: r.rank <= 3 ? '1.1rem' : '1rem'
                }}>
                  {r.rank <= 3 && ['🥇', '🥈', '🥉'][r.rank - 1]} {r.rank}
                </td>
                <td style={{ 
                  ...tableCellStyle,
                  fontWeight: 'bold',
                  color: r.rank <= 3 ? '#39FF14' : '#fff'
                }}>
                  {r.team_id}
                </td>
                <td style={{
                  ...tableCellStyle,
                  color: '#39FF14',
                  fontWeight: 'bold',
                  fontFamily: 'monospace'
                }}>
                  {r.total_score + r.manual_score_adjustment}
                </td>
                <td style={{
                  ...tableCellStyle,
                  color: '#FF7F00',
                  fontFamily: 'monospace'
                }}>
                  {formatTime(r.total_time_sec)}
                </td>
                <td style={{
                  ...tableCellStyle,
                  color: '#ff6666'
                }}>
                  {r.wrong_attempts}
                </td>
                <td style={tableCellStyle}>
                  <input
                    type="number"
                    value={r.manual_score_adjustment}
                    onChange={(e) =>
                      handleUpdate(r.team_id, 'manual_score_adjustment', Number(e.target.value))
                    }
                    style={{ 
                      width: '70px',
                      padding: '0.4rem',
                      fontSize: '0.9rem',
                      background: 'rgba(0, 0, 0, 0.5)',
                      border: '1px solid rgba(255, 127, 0, 0.3)',
                      color: '#fff',
                      borderRadius: '4px',
                      textAlign: 'center'
                    }}
                  />
                </td>
                <td style={tableCellStyle}>
                  <label style={{ cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={r.is_disqualified}
                      onChange={(e) =>
                        handleUpdate(r.team_id, 'is_disqualified', e.target.checked)
                      }
                      style={{ 
                        width: '18px',
                        height: '18px',
                        cursor: 'pointer'
                      }}
                    />
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Audit Log */}
      <details style={{ marginTop: '2rem' }}>
        <summary
          className="section-header"
          style={{ 
            cursor: 'pointer',
            fontSize: '1.3rem',
            padding: '1rem',
            background: 'rgba(255, 127, 0, 0.1)',
            borderRadius: '8px',
            border: '1px solid rgba(255, 127, 0, 0.3)'
          }}
        >
          📜 Audit Log
        </summary>
        <div style={{
          fontSize: '0.9rem',
          maxHeight: '300px',
          overflowY: 'auto',
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(26, 10, 10, 0.9) 100%)',
          marginTop: '1rem',
          padding: '1rem',
          borderRadius: '8px',
          border: '1px solid rgba(255, 127, 0, 0.3)'
        }}>
          {auditLogs.length === 0 && (
            <div style={{ 
              color: '#777',
              textAlign: 'center',
              padding: '2rem'
            }}>
              No admin changes logged yet.
            </div>
          )}
          {auditLogs.map((log, index) => (
            <div
              key={log.id}
              style={{ 
                padding: '0.75rem',
                borderBottom: index < auditLogs.length - 1 ? '1px solid rgba(255, 127, 0, 0.2)' : 'none',
                marginBottom: '0.5rem',
                background: 'rgba(0, 0, 0, 0.3)',
                borderRadius: '6px'
              }}
            >
              <strong style={{ color: '#FFD700' }}>{log.admin_team_id}</strong>{' '}
              <span style={{ color: '#ddd' }}>changed</span>{' '}
              <code style={{ 
                color: '#FF7F00',
                background: 'rgba(255, 127, 0, 0.1)',
                padding: '2px 6px',
                borderRadius: '3px'
              }}>{log.field_name}</code>{' '}
              <span style={{ color: '#ddd' }}>for</span>{' '}
              <strong style={{ color: '#39FF14' }}>{log.target_team_id}</strong>{' '}
              <span style={{ color: '#ddd' }}>from</span>{' '}
              "<em style={{ color: '#ff6666' }}>{log.old_value}</em>"{' '}
              <span style={{ color: '#ddd' }}>→</span>{' '}
              "<em style={{ color: '#39FF14' }}>{log.new_value}</em>"{' '}
              <span style={{ color: '#888', fontSize: '0.85rem' }}>
                at {new Date(log.changed_at).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </details>

      {/* Info Section */}
      <div style={{
        marginTop: '2rem',
        padding: '1.5rem',
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(26, 10, 10, 0.9) 100%)',
        borderRadius: '12px',
        border: '2px solid rgba(255, 127, 0, 0.4)'
      }}>
        <h3 className="section-header" style={{ marginBottom: '1rem' }}>
          ℹ️ How It Works
        </h3>
        <ul style={{ 
          fontSize: '0.95rem',
          lineHeight: 2,
          color: '#ddd',
          listStyle: 'none',
          padding: 0
        }}>
          <li style={{ 
            padding: '0.5rem',
            background: 'rgba(255, 127, 0, 0.05)',
            marginBottom: '0.5rem',
            borderRadius: '6px',
            borderLeft: '3px solid #39FF14'
          }}>
            ✅ <strong style={{ color: '#39FF14' }}>Final Score</strong> ={' '}
            <code style={{ 
              color: '#FF7F00',
              background: 'rgba(0, 0, 0, 0.5)',
              padding: '2px 6px',
              borderRadius: '3px'
            }}>total_score + manual_score_adjustment</code>
          </li>
          <li style={{ 
            padding: '0.5rem',
            background: 'rgba(255, 127, 0, 0.05)',
            marginBottom: '0.5rem',
            borderRadius: '6px',
            borderLeft: '3px solid #ff6666'
          }}>
            🚫 <strong style={{ color: '#ff6666' }}>Disqualified</strong> teams are hidden from public leaderboard
          </li>
          <li style={{ 
            padding: '0.5rem',
            background: 'rgba(255, 127, 0, 0.05)',
            marginBottom: '0.5rem',
            borderRadius: '6px',
            borderLeft: '3px solid #FF7F00'
          }}>
            🔄 Use <strong style={{ color: '#FF7F00' }}>Recompute Ranks</strong> to reset to raw submission data
          </li>
          <li style={{ 
            padding: '0.5rem',
            background: 'rgba(255, 127, 0, 0.05)',
            borderRadius: '6px',
            borderLeft: '3px solid #FFD700'
          }}>
            🧾 All admin edits are logged in <code style={{ 
              color: '#FFD700',
              background: 'rgba(0, 0, 0, 0.5)',
              padding: '2px 6px',
              borderRadius: '3px'
            }}>byteo_admin_audit</code>
          </li>
        </ul>
      </div>

      <EventFooter />
    </div>
  );
}

const tableHeaderStyle: React.CSSProperties = {
  padding: '1rem 0.75rem',
  textAlign: 'center',
  color: '#FFD700',
  fontWeight: 'bold',
  fontSize: '1rem',
  textShadow: '0 0 10px rgba(255, 215, 0, 0.5)',
  letterSpacing: '0.5px'
};

const tableCellStyle: React.CSSProperties = {
  padding: '1rem 0.75rem',
  textAlign: 'center',
  color: '#fff',
  fontSize: '0.95rem'
};