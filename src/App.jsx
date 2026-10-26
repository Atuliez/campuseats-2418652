import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import VendorCard from "./components/VendorCard.jsx";
import MenuItemCard from "./components/MenuItemCard.jsx";
import Footer from "./components/Footer.jsx";

// Loading component in Status
// Error in Status

// Display shopping cart
function CartPage({ cart, onChangeQty, onRemove, onPlaceOrder }) {
  // Group duplicate items and calculate their quantities
  const groupedCart = cart.reduce((groups, item) => {
    const key = String(item.id ?? item.name);
    const existing = groups.find((group) => group.key === key);

    if (existing) {
      existing.quantity += 1;
    } else {
      groups.push({
        key,
        item,
        quantity: 1,
      });
    }
    return groups;
  }, []);

  const total = cart.reduce((sum, item) => sum + Number(item.price ?? 0), 0);

  if (cart.length === 0) {
    return (
      <section>
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>Your Cart</h2>

      {groupedCart.map(({ key, item, quantity }) => (
        <div key={key} className="cart-item">
          <h3>{item.name}</h3>
          <p>Price: RM{Number(item.price ?? 0).toFixed(2)}</p>

          <button onClick={() => onChangeQty(item, -1)}>-</button>

          <span> Quantity: {quantity} </span>

          <button onClick={() => onChangeQty(item, 1)}>+</button>

          <button onClick={() => onRemove(item)}>Remove</button>
        </div>
      ))}

      <h3>Total: RM{total.toFixed(2)}</h3>

      <button
        onClick={() =>
          onPlaceOrder({
            pickupTime: "To be confirmed",
          })
        }
      >
        Place Order
      </button>
    </section>
  );
}

function App() {
  // Selected Vendors
  const [selectedVendorId, setSelectedVendorId] = useState(vendors[0].id);
  const selectedVendor = vendors.find((v) => v.id === selectedVendorId);

  // Vendor Data
  const [vendors, setVendors] = useState([]);

  // Loading & Error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Reload key
  const [reloadKey, setReloadKey] = useState(0);

  // Page Navigation | 'menu' | 'cart' | 'done'
  const [view, setView] = useState("menu");

  // Shopping Cart & Order
  const [cart, setCart] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);

  // Fetching venndors
  useEffect(() => {
    // CANCELs request
    const controller = new AbortController();

    async function fetchVendors() {
      setLoading(true);
      setError(null);

      try {
        // res : Stores server response
        const res = await fetch("/api/vendors.json", {
          signal: controller.signal,
        });

        // res.ok : Check HTTP response success bcus fetch does not auto throw error
        if (!res.ok) {
          throw new Error("HTTP ${res.status}");
        }

        // Read response body as JSON data
        const data = await res.json();

        setVendors(data);

        // Select the first vendor once data arrives
        setSelectedVendorId(data[0]?.id ?? null);
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }

        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchVendors();

    // Cleanip
    return () => controller.abort();
  }, [reloadKey]);

  function handlePlaceOrder(details) {
    const total = 0;
    setLastOrder({ details, total, cart });
    setCart([]);
    setView("done");
  }

  function handleAddToCart(item) {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id);
      if (existing) {
        // Already in the cart: copy every line, and add 1 to the matching one
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
        );
      }
      return [...prev, { item, qty: 1 }]; // new line
    });
  }

  function handleChangeQty(itemId, delta) {
    // delta is +1 or -1
    setCart(
      (prev) =>
        prev
          .map((line) =>
            line.item.id === item.id
              ? { ...line, qty: line.qty + delta }
              : line,
          )
          .filter((line) => line.qty > 0), // qty 0 means the line disappears
    );
  }

  function handleRemove(itemId) {
    // TODO: setCart(prev => prev.filter(...)), keep lines whose item.id !== itemId
    setCart(
      (prev) =>
        prev
          .map((line) =>
            line.item.id === item.id
              ? { ...line, qty: line.qty - delta }
              : line,
          )
          .filter((line) => line.qty > 0), // qty 0 means the line disappears
    );
  }

  const cartCount = cart.reduce((sum, line) => sum + line.qty, 0);

  return (
    <>
      <Header cartCount={cart.length} />
      <main className="container">
        <section>
          <h2 className="section-title">Choose a vendors</h2>
          <div className="vendor-grid">
            {vendors.map((vendor) => (
              <VendorCard
                key={vendor.id}
                vendor={vendor}
                isSelected={vendor.id === selectedVendorId}
                onSelect={setSelectedVendorId}
              />
            ))}
          </div>
        </section>
        <section>
          <h2 className="section-title">Menu: {selectedVendor.name}</h2>
          <MenuList items={selectedVendor.menu} onAdd={handleAddToCart} />
        </section>
      </main>
      <Footer />
    </>
  );
}

// What contetn to display
let content;

if (view === "cart") {
  content = (
    <CartPage
      cart={cart}
      onChangeQty={handleChangeQty}
      onRemove={handleRemove}
      onPlaceOrder={handlePlaceOrder}
    />
  );
} else if (view === "done") {
  content = (
    // TODO (B5): show pickup time and total
    <section className="card">
      <h2>Order placed</h2>
      <p>
        Thank you, {lastOrder.name}. Pick up at {lastOrder.pickupTime}
        (Mahallah {lastOrder.mahallah}). Total RM {lastOrder.total.toFixed(2)}.
      </p>
      <button className="btn" onClick={() => setView("menu")}>
        Back to menus
      </button>
    </section>
  );
} else if (loading) {
  content = <Loading />;
} else if (error) {
  content = (
    <ErrorMessage message={error} onRetry={() => setReloadKey((k) => k + 1)} />
  );
} else {
  /* TODO: your Week 2 vendor cards + MenuList go here */
  content = (
    <>
      {
        (vendor = {
          name: selectedVendor.name,
          location: selectedVendor.location,
          openHours: selectedVendor.openHours,
          isOpen: selectedVendor.isOpen,
        })
      }

      {selectedVendor && (
        <MenuList items={selectedVendor.menu} onAdd={handleAddToCart} />
      )}
    </>
  );
}

return (
  <>
    <Header
      cartCount={cart.length}
      onShowMenu={() => setView("menu")}
      onShowCart={() => setView("cart")}
    />
    <main className="container">{content}</main>
    <Footer />
  </>
);

export default App;
