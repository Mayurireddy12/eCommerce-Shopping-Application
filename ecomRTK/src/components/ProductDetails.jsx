import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch , useSelector } from 'react-redux';
import { addToCart } from '../reduxtoolkit-store/product';

export default function ProductDetails() {
  const { id } = useParams();
  // const [product, setProduct] = useState({});
  const dispatch = useDispatch();
  const product = useSelector(state =>
    state.productItems.items.find(p => p.id === parseInt(id))
  );

  // useEffect(() => {
  //   fetch(`https://fakestoreapi.com/products/${id}`)
  //     .then(res => res.json())
  //     .then(json => setProduct(json));
  // }, [id]);

  return (
    <div className="flex flex-col md:flex-row items-center max-w-4xl mx-auto p-6 space-y-4 md:space-y-0">
      <div className="md:w-1/2">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-auto object-contain rounded-lg shadow-lg"
        />
      </div>

      <div className="md:w-1/2 md:pl-8">
        <h2 className="text-2xl font-semibold mb-4">{product.title}</h2>
        <p className="text-sm italic text-gray-600 mb-2">{product.category}</p>
        <p className="text-lg font-bold text-gray-800 mb-4">${product.price}</p>
        <p className="text-base text-gray-700 mb-4">{product.description}</p>
        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-blue-500 text-white py-2 px-6 rounded-full hover:bg-blue-600 transition duration-200"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
