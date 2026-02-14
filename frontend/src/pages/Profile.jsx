import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

/**
 * Profile page component (protected)
 */
const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { logout } = useAuth();
  const navigate = useNavigate();

  /**
   * Fetch user data on component mount
   */
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await api.get('/auth/me');
        
        if (response.data.success) {
          setUserData(response.data.data);
          setError('');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch user data');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  /**
   * Handle logout
   */
  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  /**
   * Format date for display
   */
  const formatDate = (dateString) => {
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-container">
        <div className="profile-card">
          <div className="error-message">
            {error}
          </div>
          <button onClick={handleLogout} className="btn btn-secondary">
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {userData?.email?.charAt(0).toUpperCase()}
          </div>
          <h1 className="profile-title">Profile</h1>
        </div>

        <div className="profile-info">
          <div className="info-item">
            <label>Email</label>
            <p>{userData?.email}</p>
          </div>

          <div className="info-item">
            <label>User ID</label>
            <p className="user-id">{userData?.id}</p>
          </div>

          <div className="info-item">
            <label>Account Created</label>
            <p>{userData?.created_at && formatDate(userData.created_at)}</p>
          </div>
        </div>

        <button onClick={handleLogout} className="btn btn-danger">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
