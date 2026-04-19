import { useState, useEffect } from 'react';
import { drawAPI } from '../utils/api';
import './DrawResults.css';

export default function DrawResults() {
  const [draws, setDraws] = useState([]);
  const [currentDraw, setCurrentDraw] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDraws = async () => {
      try {
        const [current, all] = await Promise.all([
          drawAPI.getCurrentDraw().catch(() => null),
          drawAPI.getAllDraws({ limit: 12 })
        ]);

        if (current?.data) {
          setCurrentDraw(current.data);
        }
        setDraws(all.data.draws);
      } catch (error) {
        console.error('Failed to fetch draws:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDraws();
  }, []);

  return (
    <div className="draws-container">
      <div className="draws-header">
        <h1>Monthly Prize Draws</h1>
        <p>See past winners and current draw details</p>
      </div>

      {currentDraw && (
        <div className="current-draw">
          <h2>Current Draw</h2>
          <div className="draw-info">
            <div className="draw-stat">
              <label>Status</label>
              <p className={`status ${currentDraw.status}`}>
                {currentDraw.status.toUpperCase()}
              </p>
            </div>
            <div className="draw-stat">
              <label>Prize Pool</label>
              <p className="amount">${currentDraw.prizePool}</p>
            </div>
            <div className="draw-stat">
              <label>Participants</label>
              <p className="count">{currentDraw.eligibleParticipants}</p>
            </div>
            <div className="draw-stat">
              <label>Draw Type</label>
              <p>{currentDraw.drawAlgorithm === 'random' ? 'Random Draw' : 'Performance Based'}</p>
            </div>
          </div>
        </div>
      )}

      <div className="past-draws">
        <h2>Past Draws</h2>
        {loading ? (
          <div className="loading">Loading draws...</div>
        ) : draws.length > 0 ? (
          <div className="draws-grid">
            {draws.map((draw) => (
              <div key={draw._id} className="draw-card">
                <h3>{new Date(draw.month).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</h3>
                <p className={`status ${draw.status}`}>{draw.status.toUpperCase()}</p>
                
                {draw.winners && draw.winners.length > 0 && (
                  <div className="winners-section">
                    <h4>Winners</h4>
                    <ul className="winners-list">
                      {draw.winners.map((winner, idx) => (
                        <li key={idx}>
                          <span className="position">{winner.position} Place</span>
                          <span className="amount">${winner.amountWon}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="draw-details">
                  <p><strong>Prize Pool:</strong> ${draw.prizePool}</p>
                  <p><strong>Participants:</strong> {draw.eligibleParticipants}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-data">No draws yet</p>
        )}
      </div>
    </div>
  );
}
