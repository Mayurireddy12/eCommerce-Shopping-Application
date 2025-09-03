import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '../reduxtoolkit-store/product';

export default function Cart() {
  const cart = useSelector(state => state.cartItems.cart);
  const dispatch = useDispatch();

  if (cart.length === 0) {
    return <div className="p-6 text-lg">Your cart is empty.</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <div className="flex flex-wrap gap-6">
        {cart.map((item, index) => (
          <div key={index} className="border shadow-md p-4 rounded w-80">
            <img src={item.image} alt={item.title} className="w-full h-60 object-contain mb-2" />
            <h2 className="font-bold text-lg">{item.title}</h2>
            <p className="text-sm italic">{item.category}</p>
            <p className="text-sm mb-2">{item.description.slice(0, 100)}...</p>
            <button
              onClick={() => dispatch(removeFromCart(index))}
              className="bg-red-500 text-white py-1 px-4 rounded"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
