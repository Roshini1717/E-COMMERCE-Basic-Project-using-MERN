import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../contexts/CartContext";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const { addToCart, setModalProduct } = useContext(CartContext);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ margin: 20, padding: 10, width: "calc(100% - 40px)" }}
      />
      <div className="product-container">
        {products
          .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
          .map(product => (
            <div key={product._id} className="product-card">
              <img
                src={product.image}
                alt={product.name}
                onClick={() => setModalProduct(product)}
              />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ProductList;
