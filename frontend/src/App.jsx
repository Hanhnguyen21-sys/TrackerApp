import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Personal from './pages/Personal';
import Shared from './pages/Shared';
import './App.css';

const App = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/personal" element={<ProtectedRoute><Personal /></ProtectedRoute>} />
        <Route path="/shared" element={<ProtectedRoute><Shared /></ProtectedRoute>} />
      </Routes>
    </AuthProvider>
  );
};

export default App;
