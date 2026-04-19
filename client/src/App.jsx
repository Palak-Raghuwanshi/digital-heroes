import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ScoreEntry from './pages/ScoreEntry';
import Charities from './pages/Charities';
import DrawResults from './pages/DrawResults';
import AdminPanel from './pages/AdminPanel';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/score-entry" element={<ScoreEntry />} />
        <Route path="/charities" element={<Charities />} />
        <Route path="/draws" element={<DrawResults />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
