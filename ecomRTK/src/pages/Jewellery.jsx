import React from 'react';
// import { useMyContext } from '../context/MyContext';
import ProductCard from '../components/ProductCard';
import { useSelector } from 'react-redux';

export default function Jewellery() {
  // const { products } = useMyContext();
  const products = useSelector(state => state.productItems.items);
  const jewellery = products.filter(p => p.category === "jewelery");

  return (
    <div className="p-6 flex flex-wrap gap-6 justify-center">
      {jewellery.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}