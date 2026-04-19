import { useState, useEffect } from 'react';
import { charityAPI } from '../utils/api';
import './Charities.css';

export default function Charities() {
  const [charities, setCharities] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCharities = async () => {
      try {
        const response = await charityAPI.getCharities({ category: selectedCategory });
        setCharities(response.data);
      } catch (error) {
        console.error('Failed to fetch charities:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCharities();
  }, [selectedCategory]);

  const categories = ['', 'healthcare', 'education', 'environment', 'social', 'sports'];

  return (
    <div className="charities-container">
      <div className="charities-header">
        <h1>Support a Charity</h1>
        <p>A portion of your subscription supports your chosen charity</p>
      </div>

      <div className="filter-section">
        <label htmlFor="category">Filter by Category:</label>
        <select 
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.slice(1).map(cat => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading charities...</div>
      ) : (
        <div className="charities-grid">
          {charities.length > 0 ? (
            charities.map((charity) => (
              <div key={charity._id} className="charity-card">
                <div className="charity-logo">
                  {charity.logo ? (
                    <img src={charity.logo} alt={charity.name} />
                  ) : (
                    <div className="logo-placeholder">❤️</div>
                  )}
                </div>
                <h3>{charity.name}</h3>
                <p className="category-badge">{charity.category}</p>
                <p className="charity-description">{charity.description}</p>
                <div className="charity-stats">
                  <div className="stat">
                    <span className="label">Supporters</span>
                    <span className="value">{charity.supporters}</span>
                  </div>
                  <div className="stat">
                    <span className="label">Total Contributions</span>
                    <span className="value">${charity.totalContributions}</span>
                  </div>
                </div>
                <button className="btn-primary">Select Charity</button>
              </div>
            ))
          ) : (
            <p className="no-data">No charities found</p>
          )}
        </div>
      )}
    </div>
  );
}
