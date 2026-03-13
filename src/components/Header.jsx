import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaSearch } from 'react-icons/fa';
import CartPopup from './CartPopup';

const Header = ({ cartItems, updateQuantity, removeFromCart }) => {
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="header">
      <div className="header-top">
        <div className="logo">
          <h1>PickBazar</h1>
        </div>
        
        <div className="header-actions">
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="cart-icon-container" onClick={() => setShowCart(!showCart)}>
            <FaShoppingCart className="cart-icon" />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </div>
          
          <button className="join-btn">Join</button>
          <button className="seller-btn">Become a Seller</button>
        </div>
      </div>

      <nav className="navigation">
        <Link to="/">Shop</Link>
        <Link to="/offers">Offers</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/pages">Pages</Link>
      </nav>

      {showCart && (
        <CartPopup 
          cartItems={cartItems}
          onClose={() => setShowCart(false)}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
        />
      )}
    </header>
  );
};

export default Header;