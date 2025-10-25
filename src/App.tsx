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
  useNavigationCreakSound();

  // Add Enhanced Flapping Bat Cursor Effect
  useEffect(() => {
    if ('ontouchstart' in window) return; // Skip on mobile/touch devices

    // Inject enhanced style for bat cursor + animation
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes batFlap {
        0%, 100% { 
          transform: translate(-50%, -50%) rotate(0deg) scale(1);
        }
        25% { 
          transform: translate(-50%, -50%) rotate(-8deg) scale(1.15);
        }
        50% { 
          transform: translate(-50%, -50%) rotate(-10deg) scale(1.2);
        }
        75% { 
          transform: translate(-50%, -50%) rotate(-8deg) scale(1.15);
        }
      }

      @keyframes batGlow {
        0%, 100% { 
          filter: drop-shadow(0 0 3px rgba(255, 127, 0, 0.4));
        }
        50% { 
          filter: drop-shadow(0 0 8px rgba(255, 127, 0, 0.8));
        }
      }

      .bat-cursor {
        position: fixed;
        width: 32px;
        height: 32px;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        opacity: 0.85;
        font-size: 26px;
        animation: batFlap 0.5s ease-in-out infinite, batGlow 2s ease-in-out infinite;
        transition: opacity 0.3s ease, transform 0.1s ease;
        will-change: transform;
        text-shadow: 0 0 5px rgba(0, 0, 0, 0.5);
      }

      .bat-cursor.active {
        opacity: 1;
        animation: batFlap 0.3s ease-in-out infinite, batGlow 1s ease-in-out infinite;
        transform: translate(-50%, -50%) scale(1.3);
      }

      /* Hide default cursor on desktop */
      body {
        cursor: none;
      }

      /* Show pointer cursor for interactive elements */
      button, a, input, textarea, select {
        cursor: none;
      }
    `;
    document.head.appendChild(style);

    // Create the enhanced bat element
    const bat = document.createElement('div');
    bat.className = 'bat-cursor';
    bat.innerHTML = '🦇';
    document.body.appendChild(bat);

    // Track mouse position with smooth movement
    let mouseX = 0;
    let mouseY = 0;
    let batX = 0;
    let batY = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    // Smooth follow animation
    const smoothFollow = () => {
      const dx = mouseX - batX;
      const dy = mouseY - batY;
      
      batX += dx * 0.15; // Smooth easing factor
      batY += dy * 0.15;
      
      bat.style.left = `${batX}px`;
      bat.style.top = `${batY}px`;
      
      requestAnimationFrame(smoothFollow);
    };

    smoothFollow();

    // Enhanced interactive element detection
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.matches('button, a, input, textarea, select, [role="button"]') ||
        target.closest('button, a, input, textarea, select')
      ) {
        bat.classList.add('active');
      } else {
        bat.classList.remove('active');
      }
    };

    // Add click effect
    const handleClick = () => {
      bat.style.transform = 'translate(-50%, -50%) scale(1.5) rotate(-15deg)';
      setTimeout(() => {
        bat.style.transform = '';
      }, 150);
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('click', handleClick);

    // Cleanup on unmount
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('click', handleClick);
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