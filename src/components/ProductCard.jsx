import React from 'react';
import { FaShoppingCart } from 'react-icons/fa';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://via.placeholder.com/200x200/00b894/ffffff?text=${product.name}`;
          }}
        />
        {product.discount && (
          <span className="discount-badge">{product.discount}% OFF</span>
        )}
      </div>
      
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="unit">{product.unit}</p>
        
        <div className="price-section">
          <span className="current-price">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="original-price">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        
        <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>
          <FaShoppingCart /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;