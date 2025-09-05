import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../../features/cart/cartslice";

const CartPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div>
          {items.map((item) => (
            <div key={item.id} style={{ borderBottom: '1px solid gray', marginBottom: 10 }}>
              <h4>{item.title}</h4>
              <p>Qty: {item.quantity}</p>
              <p>Price: ₹{item.price * item.quantity}</p>
              <button onClick={() => dispatch(removeFromCart(item))}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
        </div>
      )}
    </div>
  );
};

export default CartPage;