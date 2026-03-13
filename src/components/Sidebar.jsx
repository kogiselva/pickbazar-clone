import React from 'react';
import { FaInbox, FaStar, FaClock, FaPaperPlane, FaFile, FaShoppingBag, FaEllipsisH } from 'react-icons/fa';

const Sidebar = ({ categories, selectedCategory, onSelectCategory }) => {
  const inboxItems = [
    { icon: <FaInbox />, label: 'Inbox' },
    { icon: <FaStar />, label: 'Starred' },
    { icon: <FaClock />, label: 'Snoozed' },
    { icon: <FaPaperPlane />, label: 'Sent' },
    { icon: <FaFile />, label: 'Drafts' },
    { icon: <FaShoppingBag />, label: 'Purchases' },
    { icon: <FaEllipsisH />, label: 'More' }
  ];

  return (
    <div className="sidebar">
      <div className="categories">
        <h3>Categories</h3>
        <ul>
          {categories.map(category => (
            <li 
              key={category}
              className={selectedCategory === category ? 'active' : ''}
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </li>
          ))}
        </ul>
      </div>

      <div className="inbox-section">
        <h3>Inbox</h3>
        <ul>
          {inboxItems.map((item, index) => (
            <li key={index}>
              <span className="icon">{item.icon}</span>
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="upgrade-box">
        <p>Upgrade to Pro</p>
        <button>Upgrade</button>
      </div>
    </div>
  );
};

export default Sidebar;