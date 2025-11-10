import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import CardBuilder from './pages/CardBuilder';
import CardGallery from './pages/CardGallery';
import CardDetails from './pages/CardDetails';
import PublicCard from './pages/PublicCard';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/builder" element={<ProtectedRoute><CardBuilder /></ProtectedRoute>} />
          <Route path="/gallery" element={<ProtectedRoute><CardGallery /></ProtectedRoute>} />
          <Route path="/app" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/cards/:id" element={<ProtectedRoute><CardDetails /></ProtectedRoute>} />
          <Route path="/public/:slug" element={<PublicCard />} />
          <Route path="/" element={<Landing />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
