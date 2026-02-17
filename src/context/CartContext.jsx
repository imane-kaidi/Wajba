import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // ⬅ تحميل cart من LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) {
      setCart(JSON.parse(saved));
    }
  }, []);

  // ⬅ تخزين cart في LocalStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ➕ إضافة سلعة للبانير
  const addToCart = (meal) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === meal.id && (item.grams === meal.grams || (!item.grams && !meal.grams)));

      // If meal uses grams (grams provided), merge by id+grams
      if (meal.grams) {
        if (exist) {
          return prev.map((item) =>
            item.id === meal.id && item.grams === meal.grams
              ? { ...item, grams: item.grams + meal.grams }
              : item
          );
        }

        return [...prev, { id: meal.id, name: meal.name, grams: meal.grams, pricePer100g: meal.pricePer100g, image: meal.image }];
      }

      // Fallback: use quantity behavior
      if (exist) {
        return prev.map((item) =>
          item.id === meal.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...meal, quantity: 1 }];
    });
  };

  // 🔼🔽 تغيير الكمية
  const updateQuantity = (id, value) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? (item.grams !== undefined ? { ...item, grams: Number(value) } : { ...item, quantity: Number(value) })
          : item
      )
    );
  };

  // ❌ حذف عنصر
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // 🧹 مسح جميع البانير
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}
