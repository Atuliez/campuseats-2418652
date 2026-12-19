import { memo } from "react";
import { toggleFavourite } from "../features.js";

function MenuItemCard({ item, onAdd, isFavourite, onToggleFavourite }) {
  // const item = {
  //   name: "Nasi Goreng",
  //   desccription: "Rice, Spices, Vegetables, Egg",
  //   price: 4.0,
  //   available: true,

  return (
    <article className="card menu-card">
      <div className="menu-card-media">
        {item.photoUrl ? (
          <img className="photo" src={item.photoUrl} alt={item.name} />
        ) : (
          <div className="thumb" aria-hidden="true">
            {item.name.charAt(0)}
          </div>
        )}

        <button
          type="button"
          className="favourite-btn"
          aria-label={
            isFavourite ? "Remove from favourites" : "Add to favourites"
          }
          aria-pressed={isFavourite}
          onClick={() => onToggleFavourite(item.id)}
        >
          {isFavourite ? "♥" : "♡"}
        </button>
      </div>

      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <p className="muted">Popularity: {item.popularity}</p>
      <button
        className="btn"
        disabled={!item.available}
        onClick={() => onAdd(item)}
      >
        {item.available ? "Add to cart" : "Sold out"}
      </button>
    </article>
  );
}
export default memo(MenuItemCard);
