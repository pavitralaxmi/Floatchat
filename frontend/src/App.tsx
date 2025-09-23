import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import LandingPage from './sections/LandingPage';
import LoginPage from './sections/LoginPage';
import SignupPage from './sections/SignupPage';
import Dashboard from './sections/Dashboard';
import ChatbotPage from './sections/ChatbotPage';
import ProfilePage from './sections/ProfilePage';
import SettingsPage from './sections/SettingsPage';
import ComicsPage from './sections/ComicsPage';
import Layout from './components/Layout';
import './styles.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = async () => {
      try {
        // Check for token in localStorage instead of API call
        const token = localStorage.getItem('token');
        if (token) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gradient-to-r from-indigo to-teal">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-t-aqua border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-white text-xl font-semibold">Loading FloatChat...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route 
          path="/login" 
          element={
            isAuthenticated ? 
              <Navigate to="/dashboard" /> : 
              <LoginPage setIsAuthenticated={setIsAuthenticated} />
          } 
        />
        <Route 
          path="/signup" 
          element={
            isAuthenticated ? 
              <Navigate to="/dashboard" /> : 
              <SignupPage setIsAuthenticated={setIsAuthenticated} />
          } 
        />
        
        {/* Protected Routes */}
        <Route 
          path="/dashboard" 
          element={
            isAuthenticated ? 
              <Layout><Dashboard /></Layout> : 
              <Navigate to="/login" />
          } 
        />
        <Route 
          path="/chatbot" 
          element={
            isAuthenticated ? 
              <Layout><ChatbotPage /></Layout> : 
              <Navigate to="/login" />
          } 
        />
        <Route 
          path="/profile" 
          element={
            isAuthenticated ? 
              <Layout><ProfilePage /></Layout> : 
              <Navigate to="/login" />
          } 
        />

        <Route 
          path="/settings" 
          element={
            isAuthenticated ? 
              <Layout><SettingsPage /></Layout> : 
              <Navigate to="/login" />
          } 
        />
        <Route 
          path="/comics" 
          element={
            isAuthenticated ? 
              <Layout><ComicsPage /></Layout> : 
              <Navigate to="/login" />
          } 
        />
        
        {/* Redirect unknown routes to landing page */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;


