import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import ReportPage from './components/ReportPage';
import ReadMore from './components/ReadMore';
import AdminView from './components/AdminView';
import AccessDeniedPage from './components/AccessDeniedPage';
import { AuthProvider, useAuth } from './components/AuthContext';
import './App.css';

const AppRoutes = () => {
  const { isLoggedIn, isAdmin } = useAuth();

  if (isLoggedIn) {
    if (isAdmin) {
      return <AdminView />;
    }
    
    return (
      <Routes>
        <Route path="/home" element={<HomePage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/readmore" element={<ReadMore />} />
        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

function App() {
  return (
    <div className="App">
      <Router>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </Router>
    </div>
  );
}

export default App;
