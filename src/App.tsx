import React from 'react';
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

function PublicWrapper({ children }: { children: React.ReactNode }) {
  const { loading } = useMaintenanceCheck(false); // non-admin
  if (loading) return <div>Loading...</div>;
  return <>{children}</>;
}

function App() {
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