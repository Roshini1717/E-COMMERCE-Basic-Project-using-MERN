import React, { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

const ProductModal = () => {
  const { modalProduct, setModalProduct, addToCart } = useContext(CartContext);
  if (!modalProduct) return null;

  return (
    <div style={{
      position: "fixed", top:0, left:0, width:"100%", height:"100%",
      backgroundColor:"rgba(0,0,0,0.5)", display:"flex", justifyContent:"center", alignItems:"center"
    }}>
      <div style={{ backgroundColor:"#fff", padding:20, borderRadius:10, width:400 }}>
        <h2>{modalProduct.name}</h2>
        <img src={modalProduct.image} alt={modalProduct.name} style={{ width:"100%", height:200, objectFit:"cover" }}/>
        <p>{modalProduct.description}</p>
        <p>₹{modalProduct.price}</p>
        <button onClick={() => addToCart(modalProduct)}>Add to Cart</button>
        <button onClick={() => setModalProduct(null)} style={{ marginLeft:10 }}>Close</button>
      </div>
    </div>
  );
};

export default ProductModal;
