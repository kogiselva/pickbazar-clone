import React from 'react';
import { FaSearch, FaCrown } from 'react-icons/fa';

const Footer = () => {
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).replace(/\//g, '-');

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <button className="upgrade-btn">
            <FaCrown /> Upgrade
          </button>
          <div className="search-box">
            <FaSearch />
            <input type="text" placeholder="Search" />
          </div>
        </div>

        <div className="footer-right">
          <div className="gold-indicator">
            <FaCrown className="gold-icon" /> Gold
          </div>
          
          <div className="language-selector">
            <select defaultValue="ENG">
              <option value="ENG">ENG</option>
              <option value="HIN">HIN</option>
              <option value="TAM">TAM</option>
            </select>
          </div>

          <div className="country-selector">
            <select defaultValue="IN">
              <option value="IN">IN</option>
              <option value="US">US</option>
              <option value="UK">UK</option>
            </select>
          </div>

          <div className="date-display">
            {formattedDate}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;