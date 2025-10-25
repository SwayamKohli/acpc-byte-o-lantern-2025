import { useState, useEffect } from 'react';
import supabase from '../../services/supabaseClient';
import EventFooter from '../../components/EventFooter';
import LogoutButton from '../../components/LogoutButton';

type Team = {
  id: string;
  team_id: string;
  team_name: string;
  is_verified: boolean;
};

export default function AdminTeams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newTeam, setNewTeam] = useState({ team_id: '', team_name: '' });

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams = async () => {
    const { data, error } = await supabase
      .from('byteo_teams')
      .select('id, team_id, team_name, is_verified')
      .order('created_at', { ascending: true });

    if (!error) setTeams(data || []);
    setLoading(false);
  };

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let pwd = '';
    for (let i = 0; i < 8; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return pwd;
  };

  const handleAddTeam = async () => {
    if (!newTeam.team_id.trim()) {
      alert('Team ID is required');
      return;
    }

    const password = generatePassword();

    const { error } = await supabase
      .from('byteo_teams')
      .insert({
        team_id: newTeam.team_id,
        team_name: newTeam.team_name || newTeam.team_id,
        password_hash: password,
        is_verified: true
      });

    if (error) {
      alert('Failed to add team');
    } else {
      alert(`Team added!\nPassword: ${password}\nShare this securely with the team.`);
      setNewTeam({ team_id: '', team_name: '' });
      setIsAdding(false);
      loadTeams();
    }
  };

  const toggleVerified = async (id: string, current: boolean) => {
    const { error } = await supabase
      .from('byteo_teams')
      .update({ is_verified: !current })
      .eq('id', id);

    if (!error) loadTeams();
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <div className="loading-spinner"></div>
        <p style={{ marginTop: '1rem', color: '#FF7F00' }}>Loading teams...</p>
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
        <h1 className="spooky-title">👥 Manage Teams</h1>
        <LogoutButton />
      </div>

      {isAdding ? (
        <div style={{ 
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(26, 10, 10, 0.9) 100%)',
          padding: '2rem',
          borderRadius: '12px',
          marginBottom: '2rem',
          border: '2px solid rgba(255, 127, 0, 0.4)',
          boxShadow: '0 8px 32px rgba(255, 127, 0, 0.3)'
        }}>
          <h3 className="section-header" style={{ marginBottom: '1.5rem' }}>
            ➕ Add New Team
          </h3>
          
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
              Team ID (e.g., BL-2025-001)
            </label>
            <input
              type="text"
              placeholder="Team ID"
              value={newTeam.team_id}
              onChange={(e) => setNewTeam({ ...newTeam, team_id: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
              Team Name (optional)
            </label>
            <input
              type="text"
              placeholder="Team Name"
              value={newTeam.team_name}
              onChange={(e) => setNewTeam({ ...newTeam, team_name: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              className="btn"
              onClick={handleAddTeam}
              style={{ flex: 1 }}
            >
              ✅ Create Team
            </button>
            <button 
              className="btn"
              onClick={() => setIsAdding(false)}
              style={{ 
                flex: 1,
                background: 'linear-gradient(135deg, #555 0%, #333 100%)'
              }}
            >
              ❌ Cancel
            </button>
          </div>

          <p style={{ 
            fontSize: '0.85rem',
            color: '#aaa',
            marginTop: '1rem',
            fontStyle: 'italic'
          }}>
            ℹ️ Password will be auto-generated and shown once.
          </p>
        </div>
      ) : (
        <button 
          className="btn"
          onClick={() => setIsAdding(true)}
          style={{ marginBottom: '2rem', fontSize: '1.1rem' }}
        >
          ➕ Add Team Manually
        </button>
      )}

      <div>
        {teams.map((team, index) => (
          <div 
            key={team.id}
            style={{ 
              background: 'linear-gradient(135deg, rgba(26, 10, 10, 0.8) 0%, rgba(0, 0, 0, 0.8) 100%)',
              padding: '1.5rem',
              borderRadius: '12px',
              marginBottom: '1rem',
              border: '1px solid rgba(255, 127, 0, 0.3)',
              transition: 'all 0.3s ease',
              animation: `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`,
              opacity: 0
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.6)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(255, 127, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.3)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ 
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.75rem'
            }}>
              <strong style={{ 
                color: '#FFD700',
                fontSize: '1.2rem',
                textShadow: '0 0 8px rgba(255, 215, 0, 0.5)'
              }}>
                {team.team_id}
              </strong>
              <span style={{ 
                color: team.is_verified ? '#39FF14' : '#FF7F00',
                fontWeight: 'bold',
                fontSize: '0.95rem',
                textShadow: team.is_verified 
                  ? '0 0 8px rgba(57, 255, 20, 0.5)'
                  : '0 0 8px rgba(255, 127, 0, 0.5)'
              }}>
                {team.is_verified ? '✅ Verified' : '⚠️ Pending'}
              </span>
            </div>
            
            <p style={{ 
              fontSize: '0.95rem',
              color: '#ccc',
              margin: '0.5rem 0 1rem 0'
            }}>
              {team.team_name}
            </p>
            
            <button
              className="btn"
              onClick={() => toggleVerified(team.id, team.is_verified)}
              style={{ 
                fontSize: '0.9rem',
                padding: '0.6rem 1.25rem',
                background: team.is_verified 
                  ? 'linear-gradient(135deg, #8B0000 0%, #660000 100%)'
                  : 'linear-gradient(135deg, #006400 0%, #004d00 100%)'
              }}
            >
              {team.is_verified ? '❌ Unverify' : '✅ Verify'}
            </button>
          </div>
        ))}
      </div>

      <EventFooter />
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem',
  fontSize: '16px',
  borderRadius: '8px',
  background: 'rgba(0, 0, 0, 0.5)',
  border: '2px solid rgba(255, 127, 0, 0.3)',
  color: '#fff',
  transition: 'all 0.3s ease',
  outline: 'none'
};