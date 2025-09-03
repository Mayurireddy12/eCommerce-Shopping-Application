import React from 'react';
// import { useMyContext } from '../context/MyContext';
import ProductCard from '../components/ProductCard';
import { useSelector } from 'react-redux';

export default function MenCategory() {
  // const { products } = useMyContext();
  const products = useSelector(state => state.productItems.items);
  const menProducts = products.filter(p => p.category === "men's clothing");

  return (
    <div className="p-6 flex flex-wrap gap-6 justify-center">
      {menProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}