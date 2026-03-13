import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaTrash, FaMinus, FaPlus } from 'react-icons/fa';

const CheckoutPage = ({ cartItems, updateQuantity, removeFromCart }) => {
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    alert('Order placed successfully!');
    // Clear cart and redirect to home
    cartItems.forEach(item => removeFromCart(item.id));
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page empty-checkout">
        <button className="back-btn" onClick={() => navigate('/')}>
          <FaArrowLeft /> Back to Shopping
        </button>
        <div className="empty-cart-message">
          <h2>Your cart is empty</h2>
          <p>Add some items to your cart to proceed with checkout</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <button className="back-btn" onClick={() => navigate('/')}>
        <FaArrowLeft /> Continue Shopping
      </button>

      <h1>Checkout</h1>

      <div className="checkout-container">
        <div className="checkout-items">
          <h2>Selected Products ({cartItems.length} items)</h2>
          
          {cartItems.map(item => (
            <div key={item.id} className="checkout-item">
              <img src={item.image} alt={item.name} />
              
              <div className="item-info">
                <h3>{item.name}</h3>
                <p className="item-unit">{item.unit}</p>
                <p className="item-price">${item.price.toFixed(2)} each</p>
              </div>

              <div className="item-total">
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <FaMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <FaPlus />
                  </button>
                </div>

                <p className="item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button className="remove-item" onClick={() => removeFromCart(item.id)}>
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>
          
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          
          <div className="summary-row">
            <span>Tax (10%):</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          
          <div className="summary-row total">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <div className="delivery-info">
            <h3>Delivery Information</h3>
            <input type="text" placeholder="Full Name" />
            <input type="text" placeholder="Address" />
            <input type="text" placeholder="Phone Number" />
            <input type="text" placeholder="Delivery Instructions (Optional)" />
          </div>

          <button className="place-order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;