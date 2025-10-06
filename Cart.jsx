import React, { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div style={{ padding: 20, borderTop: "1px solid #ccc" }}>
      <h2>Shopping Cart</h2>
      {cart.length === 0 && <p>Cart is empty</p>}
      {cart.map(item => (
        <div key={item._id} style={{ marginBottom: 10 }}>
          {item.name} - ₹{item.price}
          <button onClick={() => removeFromCart(item._id)} style={{ marginLeft: 10 }}>Remove</button>
        </div>
      ))}
      {cart.length > 0 && (
        <>
          <h3>Total: ₹{total}</h3>
          <button onClick={clearCart}>Clear Cart</button>
        </>
      )}
    </div>
  );
};

export default Cart;
