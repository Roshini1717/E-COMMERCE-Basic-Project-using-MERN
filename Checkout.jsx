import React, { useContext, useState } from "react";
import { CartContext } from "../contexts/CartContext";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) return <h2>Thank you {name}! Your order has been placed.</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Checkout</h2>
      {cart.length === 0 && <p>Your cart is empty</p>}
      {cart.length > 0 && (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            style={{ display:"block", marginBottom:10, padding:5, width:"100%" }}
          />
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={e => setAddress(e.target.value)}
            required
            style={{ display:"block", marginBottom:10, padding:5, width:"100%" }}
          />
          <button type="submit">Place Order</button>
        </form>
      )}
    </div>
  );
};

export default Checkout;
