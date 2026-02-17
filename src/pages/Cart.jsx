import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";
import { Link } from "react-router-dom";


function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart } =
    useContext(CartContext);

  // 🔥 حساب المجموع النهائي
  const total = cart.reduce((sum, item) => {
    if (item.grams !== undefined && item.pricePer100g) {
      return sum + (Number(item.pricePer100g) * Number(item.grams)) / 100;
    }
    const price = Number(item.price) || 20; // default 20 DH
    return sum + price * (item.quantity || 1);
  }, 0);

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 سلة المشتريات</h2>

      {cart.length === 0 ? (
        <p className="empty-text">السلة فارغة حاليا.</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-card" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h3>{item.name}</h3>
                  {item.grams !== undefined ? (
                    <>
                      <p>{((item.pricePer100g * item.grams) / 100).toFixed(2)} DH</p>

                      <div className="quantity-box">
                        <button onClick={() => updateQuantity(item.id, Math.max(50, item.grams - 50))}>-</button>
                        <span>{item.grams} g</span>
                        <button onClick={() => updateQuantity(item.id, item.grams + 50)}>+</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p>{item.price || 20} DH</p>

                      <div className="quantity-box">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, Math.max(1, (item.quantity || 1) - 1))
                          }
                        >
                          -
                        </button>

                        <span>{item.quantity || 1}</span>

                        <button
                          onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                        >
                          +
                        </button>
                      </div>
                    </>
                  )}
                </div>

                {/* ❌ حذف item */}
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  حذف
                </button>
              </div>
            ))}
          </div>

          {/* 🧾 القسم ديال المجموع */}
          <div className="cart-summary">
            <h3>المجموع النهائي:</h3>
            <p className="total">{total.toFixed(2)} DH</p>

            <Link to="/checkout" className="confirm-btn"  disabled={cart.length === 0} >
  تأكيد الطلب ✔
</Link>

            <button className="clear-btn" onClick={clearCart}>
              مسح السلة 🗑
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
