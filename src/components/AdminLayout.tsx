import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'Questions', path: '/admin/questions' },
  { name: 'Teams', path: '/admin/teams' },
  { name: 'Results', path: '/admin/results' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-spooky-bg">
      {/* Sidebar */}
      <div style={{
        width: '250px',
        backgroundColor: '#000000',
        padding: '1.5rem 1rem',
        borderRight: '1px solid #333'
      }}>
        <h1 className="spooky-title" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>
          👻 Admin
        </h1>
        <nav>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'block',
                padding: '0.75rem 1rem',
                marginBottom: '0.5rem',
                borderRadius: '6px',
                color: location.pathname === item.path ? '#FFD700' : '#ccc',
                backgroundColor: location.pathname === item.path ? 'rgba(255,127,0,0.1)' : 'transparent',
                textDecoration: 'none'
              }}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {children}
      </div>
    </div>
  );
}