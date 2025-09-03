import React from 'react';
// import { useMyContext } from '../context/MyContext';
import ProductCard from '../components/ProductCard';
import { useSelector } from 'react-redux';

export default function WomenCategory() {
  // const { products } = useMyContext();
  const products = useSelector(state => state.productItems.items);
  const womenProducts = products.filter(p => p.category === "women's clothing");

  return (
    <div className="p-6 flex flex-wrap gap-6 justify-center">
      {womenProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}