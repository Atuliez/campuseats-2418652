function MenuItemCard() {
  const item = {
    name: "Mi Tarik Tertarik Sungguh Menarik",
    decription: "Noodles, Dumplings, Chilli Oil, Chicken Slices, Spring Onion",
    price: 5.5,
    available: true,
  };

  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p classNaem="price">RM {item.price.toFixed(2)}</p>
      <button className="btn" disabled={!item.available}>
        {item.available ? "Add to Cart" : "Sold Out"}
      </button>
    </article>
  );
}

export default MenuItemCard;
