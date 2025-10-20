import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EventHub from './pages/EventHub';
import Results from './pages/Results';
import BonusFun from './pages/BonusFun';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/event" element={<EventHub />} />
        <Route path="/results" element={<Results />} />
        <Route path="/bonus" element={<BonusFun />} />
        {/* Admin routes later */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;