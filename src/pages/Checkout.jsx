import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

// Composant pour la page de paiement et confirmation de commande
function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  // État pour stocker les informations du formulaire de commande
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  // Fonction pour gérer les changements dans les champs du formulaire
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Calcul du total de la commande en additionnant les prix des articles
  const total = cart.reduce((sum, item) => {
    const price = Number(item.price) || 20;
    return sum + price * item.quantity;
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation des champs
    if (!form.name.trim()) {
      alert("الاسم الكامل مطلوب.");
      return;
    }
    if (!form.phone.trim()) {
      alert("رقم الهاتف مطلوب.");
      return;
    } else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) {
      alert("رقم الهاتف يجب أن يكون 10 أرقام.");
      return;
    }
    if (!form.address.trim()) {
      alert("العنوان الكامل مطلوب.");
      return;
    }

    // Récupération des commandes existantes depuis localStorage
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Création d'une nouvelle commande avec les détails du client et du panier
    const newOrder = {
      id: Date.now(),
      client: form.name,
      phone: form.phone,
      address: form.address,
      cart,
      total,
      status: "pending",
      date: new Date().toLocaleString(),
    };

    // Sauvegarde de la nouvelle commande dans localStorage
    localStorage.setItem("orders", JSON.stringify([...orders, newOrder]));

    // Vidage du panier après la commande
    clearCart();

    alert("🎉 تم تأكيد الطلب بنجاح!");

    // Notifier les autres composants
    window.dispatchEvent(new CustomEvent('ordersUpdated'));

    // Redirection vers la page d'accueil
    navigate("/"); // الرجوع للصفحة الرئيسية
  };

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">🛍️ تأكيد الطلب</h2>

      <div className="checkout-content">
        <div className="checkout-summary">
          <h3>🛒 ملخص الطلب</h3>

          {cart.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <span>{(item.price || 20) * item.quantity} DH</span>
            </div>
          ))}

          <hr />

          <div className="summary-total">
            <strong>المجموع:</strong>
            <strong>{total} DH</strong>
          </div>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>
          <label>👤 الاسم الكامل</label>
          <input name="name" value={form.name} onChange={handleChange} />

          <label>📞 رقم الهاتف</label>
          <input name="phone" value={form.phone} onChange={handleChange} />

          <label>🏠 العنوان الكامل</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="confirm-btn">
            ✔ تأكيد الطلب
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
