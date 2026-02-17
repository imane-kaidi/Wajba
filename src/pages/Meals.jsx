import { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Meals.css";

const Meals = () => {
  const { addToCart } = useContext(CartContext);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState([]);

  // 🔥 جلب الوجبات من localStorage (admin)
  useEffect(() => {
    const loadMeals = () => {
      let savedMeals = JSON.parse(localStorage.getItem("meals")) || [];
      
      console.log("Repas chargés depuis localStorage:", savedMeals);
      
      // إذا كان localStorage فارغ، أضف بعض الوجبات الافتراضية
      if (savedMeals.length === 0) {
        savedMeals = [
          {
            id: 1,
            name: "سلطة خضراء طازجة",
            description: "سلطة غنية بالخضروات الطازجة والأعشاب",
            price: 25,
            type: "ghda",
            image: "" // يمكن إضافة رابط صورة
          },
          {
            id: 2,
            name: "عصير برتقال طبيعي",
            description: "عصير برتقال طازج 100% بدون سكر مضاف",
            price: 15,
            type: "ftour",
            image: ""
          },
          {
            id: 3,
            name: "دجاج مشوي مع خضروات",
            description: "دجاج مشوي صحي مع مزيج من الخضروات المشوية",
            price: 45,
            type: "acha",
            image: ""
          },
          {
            id: 4,
            name: "شوفان مع فواكه",
            description: "شوفان مع فواكه طازجة ومكسرات",
            price: 20,
            type: "ftour",
            image: ""
          },
          {
            id: 5,
            name: "سمك السلمون المشوي",
            description: "سمك السلمون الغني بالأوميجا 3 مع توابل صحية",
            price: 60,
            type: "ghda",
            image: ""
          },
          {
            id: 6,
            name: "ياغورت طبيعي مع عسل",
            description: "ياغورت طبيعي مع عسل نحل وجوز",
            price: 18,
            type: "acha",
            image: ""
          }
        ];
        localStorage.setItem("meals", JSON.stringify(savedMeals));
        console.log("Repas par défaut ajoutés:", savedMeals);
      }
      
      setMeals(savedMeals);
    };

    loadMeals();

    // Écouter les changements de localStorage depuis d'autres onglets
    const handleStorageChange = (e) => {
      if (e.key === "meals") {
        loadMeals();
      }
    };

    // Écouter les mises à jour depuis le même onglet (admin)
    const handleMealsUpdated = () => {
      loadMeals();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("mealsUpdated", handleMealsUpdated);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("mealsUpdated", handleMealsUpdated);
    };
  }, []);

  const filteredMeals =
    filter === "all"
      ? meals.filter((meal) => {
          const q = search.trim().toLowerCase();
          if (!q) return true;
          return meal.name.toLowerCase().split(/\s+/).some((w) => w.startsWith(q));
        })
      : meals.filter((meal) => {
          if (meal.type !== filter) return false;
          const q = search.trim().toLowerCase();
          if (!q) return true;
          return meal.name.toLowerCase().split(/\s+/).some((w) => w.startsWith(q));
        });

  // Helper component for each meal card with grams selector
  const MealCard = ({ meal }) => {
    const [grams, setGrams] = useState(meal.defaultGrams || 300);

    const add = () => {
      if (meal.pricePer100g) {
        addToCart({ id: meal.id, name: meal.name, grams, pricePer100g: meal.pricePer100g, image: meal.image });
      } else {
        addToCart(meal);
      }
    };

    const linePrice = meal.pricePer100g ? ((meal.pricePer100g * grams) / 100).toFixed(2) : (meal.price || 20);
    const lineCal = meal.calPer100g ? Math.round((meal.calPer100g * grams) / 100) : null;
    const lineProt = meal.protPer100g ? Math.round((meal.protPer100g * grams) / 100) : null;

    return (
      <div className="meal-card" key={meal.id}>
        {meal.image && <img src={meal.image} alt={meal.name} />}

        <h3 className="meal-name">{meal.name}</h3>
        <p className="meal-desc">{meal.description}</p>

        {meal.pricePer100g ? (
          <div className="meal-controls">
            <div>Prix: {linePrice} DH</div>
            <div>Calories: {lineCal ?? '—'}</div>
            <div>Protéines: {lineProt ?? '—'}</div>

            <div className="grams-control">
              <button onClick={() => setGrams((g) => Math.max(50, g - 50))}>-50g</button>
              <input type="number" min="50" step="50" value={grams} onChange={(e) => setGrams(Number(e.target.value))} />
              <button onClick={() => setGrams((g) => g + 50)}>+50g</button>
            </div>

            <button className="add-btn" onClick={add}>أضف إلى السلة 🛒</button>
          </div>
        ) : (
          <>
            <span className="meal-price">{meal.price || 20} DH</span>
            <button className="add-btn" onClick={() => addToCart(meal)}>أضف إلى السلة 🛒</button>
          </>
        )}
      </div>
    );
  };

  return (
    <div style={{ background: 'linear-gradient(135deg, #f8f8f4 0%, #e8f5e8 100%)', minHeight: '100vh' }}>
      <div className="meals-container">
        <h2>🍽️ قائمة الوجبات الصحية</h2>
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 ابحث عن وجبة..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>
        <div className="filter-buttons">
          <button onClick={() => setFilter("all")}>🍽️ الكل</button>
          <button onClick={() => setFilter("ftour")}>🌅 فطور</button>
          <button onClick={() => setFilter("ghda")}>🌞 غداء</button>
          <button onClick={() => setFilter("acha")}>🌙 عشاء</button>
        </div>

        <div className="meals-grid">
          {filteredMeals.length > 0 ? (
            filteredMeals.map((meal) => <MealCard meal={meal} key={meal.id} />)
          ) : (
            <p className="no-meals">🍽️ لا توجد وجبات متاحة حالياً.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Meals;
