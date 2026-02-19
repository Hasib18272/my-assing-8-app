export const loadWishlist = () => {
  try {
    const storedWishlist = localStorage.getItem("Install List");
    return storedWishlist ? JSON.parse(storedWishlist) : [];
  } catch (err) {
    console.log(err);
    return [];
  }
};

// Save wishlist to localStorage
export const updateWishlist = (app) => {
  const wishlist = loadWishlist();

  try {
    const isDuplicate = wishlist.some((p) => p.id === app.id);

    if (isDuplicate) return alert("Already added in Install List");

    const updatedWishlist = [...wishlist, app];

    localStorage.setItem("Install List", JSON.stringify(updatedWishlist));
  } catch (err) {
    console.log(err);
  }
};

export const removeFromWishlist = (id) => {
  const wishlist = loadWishlist();
  const updated = wishlist.filter((item) => item.id !== id);
  localStorage.setItem("Install List", JSON.stringify(updated));
};
