import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminView.css';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/reports';

const AdminView = () => {
  const { logout, token } = useAuth(); 
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchReports();
  }, [token]);

  const fetchReports = async () => {
    try {
      const config = {
        headers: {
          'x-auth-token': token,
        },
      };
      const response = await axios.get(API_URL, config);
      setReports(response.data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const config = {
        headers: {
          'x-auth-token': token,
        },
      };
      const response = await axios.put(`${API_URL}/${id}`, { status: newStatus }, config);
      setReports(reports.map((report) => (report._id === id ? response.data : report)));
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleLogout = () => {
    logout(); // clear auth state
    navigate('/login'); // redirect to login page
  };

  return (
    <div className="admin-view">
      {/* 🔹 Styled logout button */}
      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>

      <h1>Admin Dashboard</h1>
      <div className="report-list">
        {reports.length > 0 ? (
          reports.map((report) => (
            <div key={report._id} className="report-item">
              <h3>{report.name}</h3>
              <p>
                <strong>Contact:</strong> {report.contact || 'N/A'}
              </p>
              <p>
                <strong>Description:</strong> {report.description}
              </p>
              <p>
                <strong>Location:</strong> {report.location}
              </p>
              <p>
                <strong>Coordinates:</strong> {report.latitude}, {report.longitude}
              </p>
              <p>
                <strong>Status:</strong> {report.status}
              </p>
              <p>
                <strong>Reported On:</strong> {new Date(report.date).toLocaleDateString()} at{' '}
                {new Date(report.date).toLocaleTimeString()}
              </p>

              {report.photoUrl && (
                <img src={report.photoUrl} alt="Report" className="report-image" />
              )}

              <div className="status-buttons">
                <button 
                  className="pending-btn" 
                  onClick={() => handleStatusUpdate(report._id, 'Pending')}
                >
                  Pending
                </button>
                <button 
                  className="approve-btn" 
                  onClick={() => handleStatusUpdate(report._id, 'In Progress')}
                >
                  In Progress
                </button>
                <button 
                  className="reject-btn" 
                  onClick={() => handleStatusUpdate(report._id, 'Resolved')}
                >
                  Resolved
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No reports found.</p>
        )}
      </div>
    </div>
  );
};

export default AdminView;
