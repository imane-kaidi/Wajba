import { Link, Outlet, useNavigate } from "react-router-dom";
import "./AdminLayout.css";

function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/admin-login");
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h3>🛠️ Admin Panel</h3>
        <ul>
          <li><Link to="/admin">📊 Dashboard</Link></li>
          <li><Link to="/admin/meals">🍽️ Meals</Link></li>
          <li><Link to="/admin/orders">📦 Orders</Link></li>
          <li><Link to="/admin/messages">💬 Messages</Link></li>
        </ul>
        <button onClick={logout} className="admin-logout-btn">🚪 Logout</button>
      </aside>

      {/* Content */}
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
