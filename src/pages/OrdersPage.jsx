// src/pages/OrdersPage.jsx
import { useMyOrders } from "../hooks/useMyOrders.js";
import OrderStatus from "../components/OrderStatus.jsx";
import OrderActions from "../components/OrderActions.jsx";

export default function OrdersPage() {
  const { orders, loading, error } = useMyOrders();

  if (loading) return <p>Loading orders…</p>;
  if (error)
    return (
      <p className="field-error" role="alert">
        {error}
      </p>
    );

  return (
    <section className="container">
      <div className="order-list">
        <h1 className="bigger-title">Orders</h1>
        {orders.length === 0 ? (
          <p>You don’t have any orders yet.</p>
        ) : (
          <ul className="order-list">
            {orders.map((order) => (
              <li key={order.id} className="card">
                <p className="cart-name">
                  {order.vendorName} · pickup {order.pickupTime}
                </p>
                <p className="muted">
                  {order.items.map((i) => `${i.qty}× ${i.name}`).join(",")}
                </p>
                <p className="muted">
                  Placed{" "}
                  {order.createdAt
                    ? order.createdAt.toDate().toLocaleString("en-MY")
                    : "just now"}
                </p>
                <p className="price">RM {order.total.toFixed(2)}</p>
                <OrderStatus status={order.status} />
                {order.status === "Received" && <OrderActions order={order} />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
