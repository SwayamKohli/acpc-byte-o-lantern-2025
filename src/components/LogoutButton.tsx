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
        background: 'none',
        border: 'none',
        color: '#FF7F00',
        fontSize: '1.1rem',
        cursor: 'pointer'
      }}
    >
      🔓 Logout
    </button>
  );
}