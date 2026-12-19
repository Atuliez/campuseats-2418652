import { useEffect, useState, useCallback } from "react";
import MenuItemCard from "./MenuItemCard.jsx";
import useCart from "../hooks/useCart";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase.js"; // adjust this path
import { toggleFavourite } from "../features.js";

function MenuList({ items }) {
  const [sortBy, setSortBy] = useState("popularity");
  const { addToCart } = useCart();
  const [favourites, setFavourites] = useState([]);
  const user = auth.currentUser;

  const menuItems = Array.isArray(items) ? items : [];

  useEffect(() => {
    if (!user) {
      setFavourites([]);
      return;
    }

    const ref = doc(db, "favourites", user.uid);
    return onSnapshot(ref, (snapshot) => {
      setFavourites(snapshot.exists() ? (snapshot.data().items ?? []) : []);
    });
  }, [user]);

  const handleToggleFavourite = useCallback(
    async (itemId) => {
      if (!user) return;

      const next = toggleFavourite(favourites, itemId);
      setFavourites(next);
      await setDoc(
        doc(db, "favourites", user.uid),
        { items: next },
        { merge: true },
      );
    },
    [user, favourites],
  );

  if (menuItems.length === 0) {
    return <p className="muted">No items on this menu yet.</p>;
  }

  const sortedItems = [...menuItems].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "popularity":
        return b.popularity - a.popularity;
      default:
        return 0;
    }
  });

  return (
    <>
      <label htmlFor="menu-sort">Sort by: </label>
      <select
        id="menu-sort"
        value={sortBy}
        onChange={(event) => setSortBy(event.target.value)}
      >
        <option value="popularity">Popularity: most popular</option>
        <option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option>
      </select>

      <div className="grid">
        {sortedItems.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onAdd={addToCart}
            isFavourite={favourites.includes(item.id)}
            onToggleFavourite={handleToggleFavourite}
          />
        ))}
      </div>
    </>
  );
}

export default MenuList;
