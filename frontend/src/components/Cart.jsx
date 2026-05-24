import React from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
  // Placeholder for cart logic
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <p>Cart items will be displayed here.</p>
      <Link to="/checkout">Proceed to Checkout</Link>
    </div>
  );
};

export default Cart;
