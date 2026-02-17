import { useState, useEffect } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({ meals: 0, orders: 0, messages: 0 });

  useEffect(() => {
    const loadStats = () => {
      const meals = JSON.parse(localStorage.getItem("meals")) || [];
      const orders = JSON.parse(localStorage.getItem("orders")) || [];
      const messages = JSON.parse(localStorage.getItem("messages")) || [];
      setStats({ meals: meals.length, orders: orders.length, messages: messages.length });
    };

    loadStats();

    // Écouter les changements de localStorage
    const handleStorageChange = (e) => {
      if (["meals", "orders", "messages"].includes(e.key)) {
        loadStats();
      }
    };

    // Écouter les mises à jour depuis le même onglet
    const handleMealsUpdated = () => loadStats();
    const handleOrdersUpdated = () => loadStats();
    const handleMessagesUpdated = () => loadStats();

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("mealsUpdated", handleMealsUpdated);
    window.addEventListener("ordersUpdated", handleOrdersUpdated);
    window.addEventListener("messagesUpdated", handleMessagesUpdated);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("mealsUpdated", handleMealsUpdated);
      window.removeEventListener("ordersUpdated", handleOrdersUpdated);
      window.removeEventListener("messagesUpdated", handleMessagesUpdated);
    };
  }, []);

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">📊 Tableau de Bord</h2>
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-number">{stats.meals}</div>
          <div className="stat-label">🍽️ Repas</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.orders}</div>
          <div className="stat-label">📦 Commandes</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.messages}</div>
          <div className="stat-label">💬 Messages</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
