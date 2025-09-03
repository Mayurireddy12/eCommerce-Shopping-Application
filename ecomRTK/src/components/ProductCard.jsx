import React from 'react';
// import { useMyContext } from '../context/MyContext';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../reduxtoolkit-store/product';

export default function ProductCard({ product }) {
  // const { addToCart } = useMyContext();

  const dispatch = useDispatch();

  // const handleAddToCart = () => {
  //   addToCart(product);
  //   alert('Added successfully');
  // };


  return (
    <div className="border shadow-md p-4 rounded w-80">
      <Link to={`/${product.id}`}><img src={product.image} alt={product.title} className="w-full h-60 object-contain mb-2" /></Link>
      <h2 className="font-bold text-lg">{product.title}</h2>
      <p className="text-sm italic">{product.category}</p>
      <p className="text-sm mb-2">{product.description.slice(0, 100)}...</p>
      <button
      type='button'
        onClick={()=>dispatch(addToCart(product))}
        className="bg-blue-500 text-white py-1 px-4 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}