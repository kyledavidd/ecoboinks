import React from 'react';
import { Link } from 'react-router-dom';

const AccessDeniedPage = () => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Access Denied</h1>
      <p>You do not have permission to view this page.</p>
      <Link to="/" style={{ color: '#008080' }}>Go to Login Page</Link>
    </div>
  );
};

export default AccessDeniedPage;