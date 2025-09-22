import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../features/cart/cartSlice";

function Checkout() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ul>
            {items.map(item => (
              <li key={item.id} className="flex justify-between my-2">
                <span>{item.title}</span>
                <span>${item.price}</span>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-500 ml-4"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p className="font-bold mt-4">Total: ${total.toFixed(2)}</p>
          <button
            onClick={() => dispatch(clearCart())}
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;
