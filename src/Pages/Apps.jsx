// src/pages/Apps.jsx
import { useState } from "react";
import useApps from "../hooks/useApps";
import AppCard from "../Components/TrendingApp/AppCard";
;

const Apps = () => {

  const { products, loading, error } = useApps();
  const[search,setSearch]=useState("")
  const term = search.trim().toLowerCase();
  const searchProducts = term? products.filter((product) =>
    product.title.toLowerCase().includes(term)
  ) : products;
  console.log(searchProducts);


  if (loading) {
    return <p className="text-center py-20">Loading...</p>;
  }

  if (error) {
    return (
      <p className="text-center py-20 text-red-500">
        Failed to load apps
      </p>
    );
  }

  return (
    <div>


       
    

      <section className="mt-20 mb-20">
        <h2 className="text-3xl font-bold text-center">
         Our All Applications
        </h2>

        <p className="text-center text-gray-600 mt-2 mb-12">
Explore All Apps on the Market developed by us. We code for Millions        </p>

     <div className="flex items-center justify-between m-4">
  <h2 className="text-xl font-semibold">
  ({searchProducts.length}) Apps Found
</h2>


  <input
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    type="search"
    placeholder="Search Apps"
    className="input input-bordered w-64"
  />
</div>


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {searchProducts.map((product) => (
            <AppCard
              key={product.id || product._id}
              product={product}
            />
          ))}
        </div>

      </section>
    </div>
  );
};

export default Apps;
