import { useState, useEffect } from 'react';
import { adminAPI } from '../utils/api';
import './AdminPanel.css';

export default function AdminPanel() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [drawForm, setDrawForm] = useState({ month: '', prizePool: '' });

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [statsRes, usersRes] = await Promise.all([
          adminAPI.getStats(),
          adminAPI.getUsers({ limit: 20 })
        ]);
        setStats(statsRes.data);
        setUsers(usersRes.data.users);
      } catch (error) {
        console.error('Failed to fetch admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  const handleCreateDraw = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.createDraw({
        month: drawForm.month,
        prizePool: parseInt(drawForm.prizePool)
      });
      alert('Draw created successfully');
      setDrawForm({ month: '', prizePool: '' });
    } catch (error) {
      alert('Failed to create draw: ' + error.message);
    }
  };

  if (loading) {
    return <div className="admin-loading">Loading admin panel...</div>;
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage platform and users</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={`tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button 
          className={`tab ${activeTab === 'draws' ? 'active' : ''}`}
          onClick={() => setActiveTab('draws')}
        >
          Draws
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'dashboard' && (
          <div className="dashboard-section">
            <h2>Platform Statistics</h2>
            <div className="stats-grid">
              <div className="stat-box">
                <h3>Total Users</h3>
                <p className="big-number">{stats?.totalUsers || 0}</p>
              </div>
              <div className="stat-box">
                <h3>Active Subscriptions</h3>
                <p className="big-number">{stats?.activeSubscriptions || 0}</p>
              </div>
              <div className="stat-box">
                <h3>Total Revenue</h3>
                <p className="big-number">${stats?.totalRevenue || 0}</p>
              </div>
              <div className="stat-box">
                <h3>Completed Draws</h3>
                <p className="big-number">{stats?.completedDraws || 0}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-section">
            <h2>User Management</h2>
            {users.length > 0 ? (
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subscription</th>
                    <th>Scores</th>
                    <th>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user._id}>
                      <td>{user.firstName} {user.lastName}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`badge ${user.subscription?.status}`}>
                          {user.subscription?.status || 'inactive'}
                        </span>
                      </td>
                      <td>{user.totalScoresEntered}</td>
                      <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="no-data">No users found</p>
            )}
          </div>
        )}

        {activeTab === 'draws' && (
          <div className="draws-section">
            <h2>Create New Draw</h2>
            <form onSubmit={handleCreateDraw} className="draw-form">
              <div className="form-group">
                <label htmlFor="month">Draw Month</label>
                <input
                  type="month"
                  id="month"
                  value={drawForm.month}
                  onChange={(e) => setDrawForm({...drawForm, month: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="prizePool">Prize Pool ($)</label>
                <input
                  type="number"
                  id="prizePool"
                  value={drawForm.prizePool}
                  onChange={(e) => setDrawForm({...drawForm, prizePool: e.target.value})}
                  required
                />
              </div>
              <button type="submit" className="btn-primary">Create Draw</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
