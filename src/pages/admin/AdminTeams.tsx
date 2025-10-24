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

  // Fetch teams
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
    const passwordHash = await supabase.rpc('crypt', { 
      input: password, 
      salt: '$2a$08$' + Array(22).fill('0').join('') // placeholder; better: use pgcrypto in DB
    });

    // In practice, hash in DB via RPC
    const { error } = await supabase
      .from('byteo_teams')
      .insert({
        team_id: newTeam.team_id,
        team_name: newTeam.team_name || newTeam.team_id,
        password_hash: password, // ⚠️ Temporary — use real hash in production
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

  if (loading) return <div className="container">Loading teams...</div>;

  return (
    <div className="container">
    <LogoutButton /> 
      <h1 className="spooky-title">Manage Teams</h1>

      {isAdding ? (
        <div style={{ backgroundColor: '#000', padding: '1.5rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
          <h3 className="section-header">Add New Team</h3>
          <input
            type="text"
            placeholder="Team ID (e.g., BL-2025-001)"
            value={newTeam.team_id}
            onChange={(e) => setNewTeam({ ...newTeam, team_id: e.target.value })}
            style={{ width: '100%', marginBottom: '0.75rem', padding: '0.5rem' }}
          />
          <input
            type="text"
            placeholder="Team Name (optional)"
            value={newTeam.team_name}
            onChange={(e) => setNewTeam({ ...newTeam, team_name: e.target.value })}
            style={{ width: '100%', marginBottom: '1rem', padding: '0.5rem' }}
          />
          <div>
            <button className="btn" onClick={handleAddTeam} style={{ marginRight: '0.5rem' }}>
              Create Team
            </button>
            <button className="btn" onClick={() => setIsAdding(false)} style={{ backgroundColor: '#555' }}>
              Cancel
            </button>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#aaa', marginTop: '0.75rem' }}>
            Password will be auto-generated and shown once.
          </p>
        </div>
      ) : (
        <button className="btn" onClick={() => setIsAdding(true)} style={{ marginBottom: '1.5rem' }}>
          + Add Team Manually
        </button>
      )}

      <div>
        {teams.map((team) => (
          <div key={team.id} style={{ backgroundColor: '#1A0A0A', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{team.team_id}</strong>
              <span style={{ color: team.is_verified ? '#0f0' : '#f80' }}>
                {team.is_verified ? 'Verified' : 'Pending'}
              </span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#ccc', margin: '0.25rem 0' }}>{team.team_name}</p>
            <button
              className="btn"
              onClick={() => toggleVerified(team.id, team.is_verified)}
              style={{ fontSize: '0.85rem', padding: '0.4rem 0.75rem', backgroundColor: team.is_verified ? '#800' : '#080' }}
            >
              {team.is_verified ? 'Unverify' : 'Verify'}
            </button>
          </div>
        ))}
      </div>
    <EventFooter />
    </div>
  );
}