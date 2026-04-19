import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../utils/authStore';
import { userAPI, scoreAPI, subscriptionAPI, charityAPI } from '../utils/api';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const [stats, setStats] = useState(null);
  const [recentScores, setRecentScores] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchDashboardData = async () => {
      try {
        if (user?.id) {
          const [scoresRes, subRes] = await Promise.all([
            scoreAPI.getUserScores(user.id),
            subscriptionAPI.getSubscription(user.id)
          ]);

          setRecentScores(scoresRes.data.slice(0, 5));
          setSubscription(subRes.data);

          setStats({
            totalScores: scoresRes.data.length,
            subscriptionStatus: subRes.data?.status || 'inactive'
          });
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [isAuthenticated, user, navigate]);

  if (!isAuthenticated) return null;

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.firstName}!</h1>
        <p>Manage your golf performance and charity giving</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Subscription Status</h3>
          <p className={`status ${stats?.subscriptionStatus || 'inactive'}`}>
            {subscription?.status.toUpperCase() || 'INACTIVE'}
          </p>
          {!subscription || subscription.status === 'cancelled' ? (
            <button 
              className="btn-primary" 
              onClick={() => navigate('/subscribe')}
            >
              Subscribe Now
            </button>
          ) : (
            <p className="plan-info">{subscription?.plan.toUpperCase()} Plan</p>
          )}
        </div>

        <div className="stat-card">
          <h3>Scores Entered</h3>
          <p className="stat-value">{stats?.totalScores || 0}</p>
          <button className="btn-secondary" onClick={() => navigate('/score-entry')}>
            Enter New Score
          </button>
        </div>

        <div className="stat-card">
          <h3>Charity Support</h3>
          <p className="stat-value">${user?.totalCharityContribution || 0}</p>
          <button className="btn-secondary" onClick={() => navigate('/charities')}>
            Select Charity
          </button>
        </div>

        <div className="stat-card">
          <h3>Draw Participation</h3>
          <p className="stat-value">Active</p>
          <button className="btn-secondary" onClick={() => navigate('/draws')}>
            View Results
          </button>
        </div>
      </div>

      <div className="recent-scores">
        <h2>Recent Scores</h2>
        {recentScores.length > 0 ? (
          <table className="scores-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Course</th>
                <th>Stableford Points</th>
              </tr>
            </thead>
            <tbody>
              {recentScores.map((score) => (
                <tr key={score._id}>
                  <td>{new Date(score.courseDate).toLocaleDateString()}</td>
                  <td>{score.courseName}</td>
                  <td className="highlight">{score.stablefordPoints}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-data">No scores yet. Start by entering your first score!</p>
        )}
      </div>
    </div>
  );
}
