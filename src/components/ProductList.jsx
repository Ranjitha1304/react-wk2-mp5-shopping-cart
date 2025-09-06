import { useState, useEffect } from "react";
import { useCart } from "../hooks/useCart";
import products from "../data/products";


const ProductList = () => {
  const { addItem } = useCart();
  const [items, setItems] = useState([]);

  useEffect(() => {
    // simulate API fetch
    setTimeout(() => setItems(products), 1000);
  }, []);

  return (
    <div>
      <h2>Products</h2>
      <div className="product-grid">
        {items.map((p) => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <button onClick={() => addItem(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
