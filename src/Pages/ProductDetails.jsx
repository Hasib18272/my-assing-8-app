import React from "react";
import { useParams } from "react-router-dom";
import useApps from "../hooks/useApps";
import { updateWishlist } from "../utils/localstorage";

const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num;
};

const ProductDetails = () => {
  const { id } = useParams();
  const { products, loading } = useApps();

  const product = products.find((p) => p.id == id);

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!product) return <p className="text-center py-10">Product not found</p>;

  const {
    title,
    image,
    companyName,
    description,
    downloads,
    ratingAvg,
    reviews,
    size,
    ratings,
  } = product;

  const maxRating =
    ratings && ratings.length
      ? Math.max(...ratings.map((r) => r.count))
      : 0;

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 space-y-10">

    
      <div className="flex flex-col md:flex-row gap-10 border-b pb-8">
        
       
        <div className="w-56 h-56 bg-base-200 rounded-lg overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        
        <div className="flex-1 space-y-4">
          <h1 className="text-2xl font-semibold">{title}</h1>

          <p className="text-sm text-gray-500">
            Developed by{" "}
            <span className="text-primary font-medium">
              {companyName}
            </span>
          </p>

      
          <div className="flex gap-12 pt-4">
            <div>
              <p className="text-sm text-gray-500">Downloads</p>
              <p className="text-xl font-semibold">
                {formatNumber(downloads)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Average Rating</p>
              <p className="text-xl font-semibold">
                 {ratingAvg}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Total Reviews</p>
              <p className="text-xl font-semibold">
                {formatNumber(reviews)}
              </p>
            </div>
          </div>

        
        <button
  onClick={() => updateWishlist(product)}
  className="btn bg-[#00D390] hover:bg-[#00c080] text-white mt-4"
>
  Install Now ({size} MB)
</button>

        </div>
      </div>

  
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Ratings</h2>

        {ratings &&
          ratings
            .slice()
            .reverse()
            .map((rating, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="w-16 text-sm">{rating.name}</span>

                <div className="flex-1 bg-base-200 h-5 ">
                  <div
                    className="bg-[#FF8811] h-5 "
                    style={{
                      width:
                        maxRating > 0
                          ? `${(rating.count / maxRating) * 100}%`
                          : "0%",
                    }}
                  ></div>
                </div>
              </div>
            ))}
      </div>

      
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-lg font-semibold">Description</h2>
        <p className="text-gray-600 leading-relaxed whitespace-pre-line">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ProductDetails;
