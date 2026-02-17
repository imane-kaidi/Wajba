import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

// 🌐 Pages client
import Home from "./pages/Home";
import Meals from "./pages/Meals";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// 🔐 Admin
import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import MealsAdmin from "./admin/MealsAdmin";
import OrdersAdmin from "./admin/OrdersAdmin";
import MessagesAdmin from "./admin/MessagesAdmin";

// 🔒 Protection Admin
const AdminRoute = ({ children }) => {
  return localStorage.getItem("admin")
    ? children
    : <Navigate to="/admin-login" />;
};

function App() {
  return (
    <CartProvider>
      <Router>

        {/* 🌐 Navbar غير للزبون */}
        {!window.location.pathname.startsWith("/admin") && <Navbar />}

        <Routes>
          {/* 🌐 Routes client */}
          <Route path="/" element={<Home />} />
          <Route path="/meals" element={<Meals />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* 🔐 Admin Login */}
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* 🛠️ Admin Panel */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="meals" element={<MealsAdmin />} />
            <Route path="orders" element={<OrdersAdmin />} />
            <Route path="messages" element={<MessagesAdmin />} />
          </Route>

        </Routes>

        {/* Footer for client pages */}
        {!window.location.pathname.startsWith("/admin") && <Footer />}
      </Router>
    </CartProvider>
  );
}

export default App;
