import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import ReportPage from './components/ReportPage';
import AdminView from './components/AdminView';
import AccessDeniedPage from './components/AccessDeniedPage';
import { AuthProvider, useAuth } from './components/AuthContext';
import './App.css';

const AuthConditionalView = () => {
  const { isLoggedIn, isAdmin } = useAuth();
  
  if (isLoggedIn && isAdmin) {
    return <AdminView />;
  } else if (isLoggedIn && !isAdmin) {
    return (
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    );
  } else {
    return (
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="*" element={<LoginPage />} />
      </Routes>
    );
  }
};

function App() {
  return (
    <div className="App">
      <Router>
        <AuthProvider>
          <AuthConditionalView />
        </AuthProvider>
      </Router>
    </div>
  );
}

export default App;