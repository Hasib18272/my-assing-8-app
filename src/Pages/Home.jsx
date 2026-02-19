import { useNavigate } from "react-router-dom";
import Banner from "../Components/Banner";
import AppCard from "../Components/TrendingApp/AppCard";
import useApps from "../hooks/useApps";

const Home = () => {
  const navigate = useNavigate();
  const { products, loading, error } = useApps();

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

  const featuredProducts = products.slice(0, 8);

  return (
    <div>
      <Banner />

      <section className="mt-20">
        <h2 className="text-3xl font-bold text-center">
          Trending Apps
        </h2>

        <p className="text-center text-gray-600 mt-2 mb-12">
          Explore our most popular apps that are trending among users worldwide.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <AppCard
              key={product.id || product._id}
              product={product}
            />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button
            onClick={() => navigate("/apps")}
            className="btn  px-10 mb-10 bg-linear-to-r from-[#7B4CF2] to-[#9B5CF6] text-white"
          >
            Show All
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
