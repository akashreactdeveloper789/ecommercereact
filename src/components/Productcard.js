import React from "react";
import { addToCart } from "../features/cart/cartslice";
import { useDispatch } from "react-redux";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch(); // ✅ 

  return (
    <div
      style={{
        border: '1px solid black',
        padding: 10,
        margin: 10,
        width: 400,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        borderRadius: 8,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        backgroundColor: '#fff',
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        width="120"
        height="120"
        style={{ objectFit: 'contain', borderRadius: 4 }}
      />
      <div>
        <h4 style={{ margin: '0 0 10px 0' }}>{product.title}</h4>
        <p style={{ fontWeight: 'bold', color: '#007bff' }}>${product.price}</p>
        <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
      </div>
    </div>
  );
};

export default ProductCard;