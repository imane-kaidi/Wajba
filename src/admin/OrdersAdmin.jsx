import { useEffect, useState } from "react";
import "./OrdersAdmin.css";

function OrdersAdmin() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadOrders = () => {
      const saved = JSON.parse(localStorage.getItem("orders")) || [];
      setOrders(saved);
    };

    loadOrders();

    // Écouter les changements de localStorage
    const handleStorageChange = (e) => {
      if (e.key === "orders") {
        loadOrders();
      }
    };

    // Écouter les mises à jour depuis le même onglet
    const handleOrdersUpdated = () => {
      loadOrders();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("ordersUpdated", handleOrdersUpdated);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("ordersUpdated", handleOrdersUpdated);
    };
  }, []);

  const updateStatus = (id, status) => {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status } : o
    );
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  return (
    <div className="orders-admin-container">
      <h2 className="orders-admin-title">📦 Commandes</h2>

      {orders.length === 0 && <p>Aucune commande</p>}

      {orders.map((order) => (
        <div key={order.id} className="order-card">
          <p><b>Client:</b> {order.client}</p>
          <p><b>Téléphone:</b> {order.phone}</p>
          <p><b>Adresse:</b> {order.address}</p>
          <p><b>Total:</b> {order.total} DH</p>
          <p><b>Statut:</b> <span className={`order-status status-${order.status}`}>{order.status}</span></p>
          <p><b>Date:</b> {order.date}</p>
          <ul>
            {order.cart.map((item) => (
              <li key={item.id}>
                {item.name} × {item.quantity}
              </li>
            ))}
          </ul>
          <div>
            <button className="order-button" onClick={() => updateStatus(order.id, "preparing")}>En préparation</button>
            <button className="order-button completed" onClick={() => updateStatus(order.id, "delivered")}>Livrée</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrdersAdmin;
