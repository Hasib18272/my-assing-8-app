import { useEffect, useState } from "react";
import axios from "axios";

const useApps = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("../apps.json")
      .then((res) => {
        // handles both array and wrapped JSON
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.apps || [];
        setProducts(data);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading, error };
};

export default useApps;
