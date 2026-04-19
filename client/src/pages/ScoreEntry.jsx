import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../utils/authStore';
import { scoreAPI } from '../utils/api';
import './ScoreEntry.css';

export default function ScoreEntry() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const [formData, setFormData] = useState({
    courseDate: '',
    courseName: '',
    stablefordPoints: '',
    playerHandicap: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await scoreAPI.createScore({
        ...formData,
        userId: user.id,
        stablefordPoints: parseInt(formData.stablefordPoints),
        playerHandicap: parseInt(formData.playerHandicap)
      });

      setMessage('Score entered successfully!');
      setFormData({
        courseDate: '',
        courseName: '',
        stablefordPoints: '',
        playerHandicap: '',
        notes: ''
      });

      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (error) {
      setMessage('Failed to enter score: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="score-entry-container">
      <div className="score-entry-card">
        <h1>Enter Golf Score</h1>
        <p>Record your latest round</p>

        {message && (
          <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="courseDate">Date of Round</label>
            <input
              type="date"
              id="courseDate"
              name="courseDate"
              value={formData.courseDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="courseName">Course Name</label>
            <input
              type="text"
              id="courseName"
              name="courseName"
              placeholder="e.g., Pebble Beach Golf Links"
              value={formData.courseName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="stablefordPoints">Stableford Points</label>
              <input
                type="number"
                id="stablefordPoints"
                name="stablefordPoints"
                min="0"
                max="36"
                value={formData.stablefordPoints}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="playerHandicap">Your Handicap</label>
              <input
                type="number"
                id="playerHandicap"
                name="playerHandicap"
                step="0.1"
                value={formData.playerHandicap}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes (Optional)</label>
            <textarea
              id="notes"
              name="notes"
              rows="4"
              placeholder="Add any notes about your round..."
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Score'}
          </button>
        </form>
      </div>
    </div>
  );
}
