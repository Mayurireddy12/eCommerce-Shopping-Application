import React, { useEffect } from 'react';
import { useDispatch , useSelector } from 'react-redux';
import { productApiFn } from '../reduxtoolkit-store/product-store';
// import { useMyContext } from '../context/MyContext';
import ProductCard from '../components/ProductCard';


export default function Home() {
  const dispatch = useDispatch();
  // const { products } = useMyContext();
  const { items , isLoading , error } = useSelector(state => state.productItems);
  useEffect(() => {
    dispatch(productApiFn());
  }, []);

  if (isLoading) return <div className="container mx-auto mt-5 px-4">
  <div className="flex flex-wrap -mx-4">
    {[1, 2, 3].map((_, index) => (
      <div key={index} className="w-full md:w-1/3 px-4 mb-8">
        <div className="bg-white rounded shadow-md h-full animate-pulse">
          <div className="bg-gray-300 h-[250px] w-full rounded-t"></div>
          <div className="p-4">
            <div className="bg-gray-300 h-5 w-3/4 rounded mb-4"></div>
            <div className="bg-gray-300 h-14 w-full rounded mb-4"></div>
            <div className="bg-gray-400 text-white text-center py-2 rounded w-full cursor-not-allowed">
              Loading...
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>;
  if (error) return <p>Error loading products. Please try again.</p>;

  return (
    <div className="p-6 flex flex-wrap gap-6 justify-center">
      {/* products */items.map(product => ( 
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}