import { memo } from "react";

function MenuItemCard({ item, onAdd }) {
  // const item = {
  //   name: "Nasi Goreng",
  //   desccription: "Rice, Spices, Vegetables, Egg",
  //   price: 4.0,
  //   available: true,

  return (
    <article className="card menu-card">
      {item.photoUrl ? (
        <img className="photo" src={item.photoUrl} alt={item.name} />
      ) : (
        <div className="thumb" aria-hidden="true">
          {item.name.charAt(0) ?? ""}
        </div>
      )}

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
