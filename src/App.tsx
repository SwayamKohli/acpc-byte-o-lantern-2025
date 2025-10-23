import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EventHub from './pages/EventHub';
import Results from './pages/Results';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import RegisterRedirect from './pages/RegisterRedirect';
import { AdminAuthProvider } from './contexts/AdminAuth';
import AdminLayout from './components/AdminLayout';
import AdminQuestions from './pages/admin/AdminQuestions';
import AdminTeams from './pages/admin/AdminTeams';
import AdminResults from './pages/admin/AdminResults';
import BonusFun from './pages/BonusFun';
import BonusQuestions from './pages/bonus/BonusQuestions';
import Leaderboard from './pages/Leaderboard';
import Maintenance from './pages/Maintenance';
import { useMaintenanceCheck } from './hooks/useMaintenanceCheck';
import { useNavigationCreakSound } from './hooks/useNavigationCreakSound'; 

function PublicWrapper({ children }: { children: React.ReactNode }) {
  const { loading } = useMaintenanceCheck(false); // non-admin
  if (loading) return <div>Loading...</div>;
  return <>{children}</>;
}

function App() {
  // Enable spooky hover sound
  useNavigationCreakSound ();

  // Add Flapping Bat Cursor Effect
  useEffect(() => {
    if ('ontouchstart' in window) return; // Skip on mobile/touch devices

    // Inject style for bat cursor + animation
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes batFlap {
        0%, 100% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
        50% { transform: translate(-50%, -50%) rotate(-10deg) scale(1.1); }
      }

      .bat-cursor {
        position: fixed;
        width: 28px;
        height: 28px;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        opacity: 0.8;
        font-size: 22px;
        animation: batFlap 0.6s ease-in-out infinite;
        transition: opacity 0.3s ease;
        will-change: transform;
      }
    `;
    document.head.appendChild(style);

    // Create the bat element
    const bat = document.createElement('div');
    bat.className = 'bat-cursor';
    bat.innerHTML = '🦇';
    document.body.appendChild(bat);

    // Move bat with cursor
    const handleMove = (e: MouseEvent) => {
      bat.style.left = `${e.clientX}px`;
      bat.style.top = `${e.clientY}px`;
    };

    // Change opacity on hover over interactive elements
    const handleInteractive = () => { bat.style.opacity = '1'; };
    const handleDefault = () => { bat.style.opacity = '0.8'; };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('button, a, input, textarea')) handleInteractive();
      else handleDefault();
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseover', handleMouseOver);

    // Cleanup on unmount
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleMouseOver);
      if (document.head.contains(style)) document.head.removeChild(style);
      if (document.body.contains(bat)) document.body.removeChild(bat);
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Maintenance page */}
        <Route path="/maintenance" element={<Maintenance />} />

        {/* Public routes */}
        <Route path="/" element={<PublicWrapper><Home /></PublicWrapper>} />
        <Route path="/login" element={<PublicWrapper><Login /></PublicWrapper>} />
        <Route path="/register" element={<PublicWrapper><RegisterRedirect /></PublicWrapper>} />
        <Route path="/leaderboard" element={<PublicWrapper><Leaderboard /></PublicWrapper>} />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <PublicWrapper>
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            </PublicWrapper>
          }
        />
        <Route
          path="/event"
          element={
            <PublicWrapper>
              <ProtectedRoute>
                <EventHub />
              </ProtectedRoute>
            </PublicWrapper>
          }
        />
        <Route
          path="/results"
          element={
            <PublicWrapper>
              <ProtectedRoute>
                <Results />
              </ProtectedRoute>
            </PublicWrapper>
          }
        />
        <Route
          path="/bonus"
          element={
            <PublicWrapper>
              <ProtectedRoute>
                <BonusFun />
              </ProtectedRoute>
            </PublicWrapper>
          }
        />
        <Route
          path="/bonus/questions"
          element={
            <PublicWrapper>
              <ProtectedRoute>
                <BonusQuestions />
              </ProtectedRoute>
            </PublicWrapper>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin/*"
          element={
            <AdminAuthProvider>
              <AdminLayout>
                <Routes>
                  <Route path="questions" element={<AdminQuestions />} />
                  <Route path="teams" element={<AdminTeams />} />
                  <Route path="results" element={<AdminResults />} />
                </Routes>
              </AdminLayout>
            </AdminAuthProvider>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;