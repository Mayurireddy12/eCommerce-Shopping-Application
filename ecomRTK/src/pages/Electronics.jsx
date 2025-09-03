import React from 'react';
// import { useMyContext } from '../context/MyContext';
import ProductCard from '../components/ProductCard';
import { useSelector } from 'react-redux';

export default function Electronics() {
  // const { products } = useMyContext();
  const products = useSelector(state => state.productItems.items);
  const electronics = products.filter(p => p.category === "electronics");

  return (
    <div className="p-6 flex flex-wrap gap-6 justify-center">
      {electronics.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
