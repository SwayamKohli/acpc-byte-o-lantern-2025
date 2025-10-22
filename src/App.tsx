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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterRedirect />} />
        <Route path="/leaderboard" element={<Leaderboard />} />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/event"
          element={
            <ProtectedRoute>
              <EventHub />
            </ProtectedRoute>
          }
        />
        <Route
          path="/results"
          element={
            <ProtectedRoute>
              <Results />
            </ProtectedRoute>
          }
        />
      <Route
        path="/bonus"
        element={
          <ProtectedRoute>
            <BonusFun />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bonus/questions"
        element={
          <ProtectedRoute>
            <BonusQuestions />
          </ProtectedRoute>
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