import React, { useEffect, useState } from "react";
import { loadWishlist,removeFromWishlist } from "../utils/localstorage";

const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num;
};

const InstalledApps = () => {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const loadApps = () => {
      setApps(loadWishlist());
    };
    loadApps();
  }, []);

  const handleRemove = (id) => {
  removeFromWishlist(id);

 
  setApps((prevApps) => prevApps.filter((app) => app.id !== id));
};


  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-10">

      
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-semibold">Your Installed Apps</h1>
        <p className="text-gray-500">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium">
          {apps.length} Apps Found
        </h2>

        <select className="select select-bordered select-sm">
          <option>Sort By Size</option>
        </select>
      </div>

    
      <div className="space-y-4">
        {apps.map((app) => (
          <div
            key={app.id}
            className="flex items-center justify-between bg-base-100 shadow-sm   p-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gray-200 rounded-md overflow-hidden">
                <img
                  src={app.image}
                  alt={app.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3 className="font-medium">{app.title}</h3>

                <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                  <span className="text-green-500">
                    ⬇ {formatNumber(app.downloads)}
                  </span>

                  <span className="text-orange-500">
                     {app.ratingAvg}
                  </span>

                  <span>{app.size} MB</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleRemove(app.id)}
              className="btn  bg-[#00D390] hover:bg-[#00c080] text-white"
            >
              Uninstall
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstalledApps;
