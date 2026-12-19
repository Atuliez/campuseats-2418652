import { useNavigate } from "react-router";
import CartItem from "../components/CartItem.jsx";
import CheckoutForm from "../components/CheckoutForm.jsx";
import useCart from "../hooks/useCart.js";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { placeOrders } from "../services/orders.js";

function CartPage({}) {
  const navigate = useNavigate();
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const [error, setError] = useState("");

  if (cart.length === 0) {
    return (
      <section className="container">
        <p className="muted">
          Your cart is empty. Pick something from the menu first.
        </p>
      </section>
    );
  }

  async function handlePlaceOrder(details) {
    setError("");
    try {
      // TODO 4: await placeOrders(user, cart, details), then clearCart(), then navigate("/orders");
      await placeOrders(user, cart, details);
      clearCart();
      navigate("/orders");
    } catch (err) {
      setError(`Could not place the order: ${err.message}`);
    }
  }

  // in the JSX: show {error && <p className="field-error" role="alert">{error}</p>}
  // and prefill the name: <CheckoutForm defaultName={user?.displayName ?? ''} onPlaceOrder={handlePlaceOrder} />

  return (
    <section className="cart-page">
      <h1 className="bigger-title">Your cart</h1>

      <div className="cart-layout">
        <div className="card">
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <ul className="cart-list">
            {cart.map((line) => (
              <CartItem
                key={line.id}
                line={line}
                onChangeQty={changeQty}
                onRemove={removeFromCart}
              />
            ))}
          </ul>
          <p className="cart-total">Total: RM {total.toFixed(2)}</p>
        </div>

        <CheckoutForm
          defaultName={user?.displayName ?? ""}
          onPlaceOrder={handlePlaceOrder}
        />
      </div>
    </section>
  );
}

export default CartPage;
