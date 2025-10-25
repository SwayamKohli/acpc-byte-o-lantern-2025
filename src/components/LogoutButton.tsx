import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function LogoutButton() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <button
      onClick={handleLogout}
      style={{
        background: 'rgba(255, 127, 0, 0.1)',
        border: '1px solid rgba(255, 127, 0, 0.3)',
        color: '#FF7F00',
        fontSize: '1rem',
        cursor: 'pointer',
        padding: '0.6rem 1.2rem',
        borderRadius: '8px',
        transition: 'all 0.3s ease',
        fontWeight: '500',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        boxShadow: '0 2px 8px rgba(255, 127, 0, 0.2)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(255, 127, 0, 0.2)';
        e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.6)';
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(255, 127, 0, 0.4)';
        e.currentTarget.style.color = '#FF9933';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255, 127, 0, 0.1)';
        e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.3)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(255, 127, 0, 0.2)';
        e.currentTarget.style.color = '#FF7F00';
      }}
      onMouseDown={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(0.95)';
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px) scale(1)';
      }}
    >
      <span style={{ fontSize: '1.2rem' }}>🔓</span>
      <span>Logout</span>
    </button>
  );
}