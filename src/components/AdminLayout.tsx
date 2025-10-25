import { Link, useLocation } from 'react-router-dom';
import VideoBackground from './VideoBackground';

const navItems = [
  { name: 'Questions', path: '/admin/questions', icon: '📝' },
  { name: 'Teams', path: '/admin/teams', icon: '👥' },
  { name: 'Results', path: '/admin/results', icon: '🏆' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div style={{ 
      display: 'flex',
      minHeight: '100vh',
      position: 'relative'
    }}>
      <VideoBackground />
      
      {/* Sidebar */}
      <div style={{
        width: '280px',
        background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.98) 0%, rgba(26, 10, 10, 0.98) 100%)',
        padding: '2rem 1.5rem',
        borderRight: '2px solid rgba(255, 127, 0, 0.3)',
        boxShadow: '4px 0 20px rgba(0, 0, 0, 0.5)',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <div style={{
            fontSize: '3rem',
            marginBottom: '0.5rem',
            animation: 'float 3s ease-in-out infinite',
            filter: 'drop-shadow(0 0 10px rgba(255, 127, 0, 0.6))'
          }}>
            👻
          </div>
          <h1 className="spooky-title" style={{ 
            fontSize: '2rem',
            marginBottom: '0.5rem',
            textShadow: '0 0 15px rgba(255, 127, 0, 0.6)'
          }}>
            Admin Panel
          </h1>
          <div style={{
            width: '60px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #FF7F00, transparent)',
            margin: '0 auto'
          }}></div>
        </div>

        {/* Navigation */}
        <nav>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem 1.25rem',
                  marginBottom: '0.75rem',
                  borderRadius: '10px',
                  color: isActive ? '#FFD700' : '#ccc',
                  background: isActive 
                    ? 'linear-gradient(135deg, rgba(255, 127, 0, 0.2) 0%, rgba(255, 215, 0, 0.1) 100%)'
                    : 'transparent',
                  textDecoration: 'none',
                  fontWeight: isActive ? 'bold' : 'normal',
                  fontSize: '1.05rem',
                  transition: 'all 0.3s ease',
                  border: isActive 
                    ? '2px solid rgba(255, 215, 0, 0.4)'
                    : '2px solid transparent',
                  boxShadow: isActive 
                    ? '0 4px 15px rgba(255, 127, 0, 0.3)'
                    : 'none',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255, 127, 0, 0.1)';
                    e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.3)';
                    e.currentTarget.style.transform = 'translateX(5px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = 'transparent';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }
                }}
              >
                <span style={{ 
                  fontSize: '1.5rem',
                  filter: isActive ? 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.6))' : 'none'
                }}>
                  {item.icon}
                </span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer decoration */}
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          opacity: '0.3'
        }}>
          <div style={{ 
            fontSize: '1.5rem',
            animation: 'float 4s ease-in-out infinite'
          }}>
            🎃
          </div>
          <p style={{ 
            fontSize: '0.75rem',
            color: '#888',
            marginTop: '0.5rem'
          }}>
            ACPC Admin
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ 
        flex: 1,
        padding: '2rem',
        overflowY: 'auto',
        position: 'relative',
        zIndex: 1
      }}>
        {children}
      </div>
    </div>
  );
}