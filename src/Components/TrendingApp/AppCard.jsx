import { useNavigate } from "react-router-dom";

const AppCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/apps/${product.id || product._id}`)}
      className="card bg-base-100 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition"
    >
      <figure className="p-3">
        <div className="w-full h-44 bg-gray-200 rounded-md overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>
      </figure>

      <div className="px-4 pb-4">
        <h2 className="text-sm font-medium leading-snug min-h-10">
          {product.title}
        </h2>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 text-green-500 text-xs font-medium">
            ⬇ {product.downloads}
          </div>

          <div className="flex items-center gap-1 bg-orange-100 text-orange-500 px-2 py-0.5 rounded text-xs font-medium">
            ⭐ {product.ratingAvg}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
