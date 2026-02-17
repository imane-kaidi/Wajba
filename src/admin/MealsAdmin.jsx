import { useEffect, useState } from "react";
import "./MealsAdmin.css";

function MealsAdmin() {
  const [meals, setMeals] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: "",
    pricePer100g: "",
    defaultGrams: 250,
    calPer100g: "",
    protPer100g: "",
    type: "ftour",
    description: "",
    image: "",
  });

  // 🔄 تحميل الوجبات
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("meals")) || [];
    setMeals(saved);
  }, []);

  const saveMeals = (data) => {
    setMeals(data);
    localStorage.setItem("meals", JSON.stringify(data));
  };

  // ✍️ inputs العاديين
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📷 تحميل صورة الوجبة (File -> data URL)
  const handleFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    // Avertissement si fichier volumineux
    const maxSize = 500 * 1024; // 500KB
    if (file.size > maxSize) {
      if (!window.confirm("الصورة كبيرة (>500KB). موافق على التحميل بصيغة مصغرة؟")) {
        return;
      }
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // ➕ / ✏️ Add or Edit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Tentative d'ajout/modification de repas:", form);

    // validate name + pricePer100g
    if (!form.name || form.pricePer100g === "" || form.pricePer100g === null) {
      alert("دخل الاسم والثمن");
      return;
    }

    // normalize numeric fields
    const normalized = {
      ...form,
      pricePer100g: Number(form.pricePer100g) || 0,
      defaultGrams: Number(form.defaultGrams) || 250,
      calPer100g: Number(form.calPer100g) || 0,
      protPer100g: Number(form.protPer100g) || 0,
    };

    let updatedMeals;
    if (form.id) {
      updatedMeals = meals.map((m) =>
        m.id === form.id
          ? { ...normalized, image: form.image || m.image || "" }
          : m
      );
      console.log("Modification du repas existant");
    } else {
      updatedMeals = [...meals, { ...normalized, id: Date.now(), image: form.image || "" }];
      console.log("Ajout d'un nouveau repas");
    }

    console.log("Repas mis à jour:", updatedMeals);
    saveMeals(updatedMeals);

    // Notifier les autres composants de la mise à jour
    window.dispatchEvent(new CustomEvent('mealsUpdated'));

    setForm({
      id: null,
      name: "",
      pricePer100g: "",
      defaultGrams: 250,
      calPer100g: "",
      protPer100g: "",
      type: "ftour",
      description: "",
      image: "",
    });
  };

  const editMeal = (meal) => setForm(meal);

  const deleteMeal = (id) => {
    if (window.confirm("حذف الوجبة؟")) {
      saveMeals(meals.filter((m) => m.id !== id));
    }
  };

  return (
    <div className="meals-admin-container">
      <h2 className="meals-admin-title">🍽 إدارة الوجبات</h2>

      {/* 📝 FORM */}
      <form className="meals-admin-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="اسم الوجبة"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="pricePer100g"
          placeholder="الثمن (DH) لكل 100g"
          value={form.pricePer100g}
          onChange={handleChange}
        />

        <input
          name="defaultGrams"
          placeholder="القطعة الافتراضية (g)"
          value={form.defaultGrams}
          onChange={handleChange}
        />

        <input
          name="calPer100g"
          placeholder="سعرات لكل 100g"
          value={form.calPer100g}
          onChange={handleChange}
        />

        <input
          name="protPer100g"
          placeholder="بروتين لكل 100g (g)"
          value={form.protPer100g}
          onChange={handleChange}
        />

        <select name="type" value={form.type} onChange={handleChange}>
          <option value="ftour">فطور</option>
          <option value="ghda">غداء</option>
          <option value="acha">عشاء</option>
        </select>

        <textarea
          name="description"
          placeholder="وصف الوجبة"
          value={form.description}
          onChange={handleChange}
        ></textarea>

        <label className="image-label">
          <input type="file" accept="image/*" onChange={handleFile} />
          {form.image && (
            <img src={form.image} alt="preview" width="80" style={{ display: 'block', marginTop: 8 }} />
          )}
        </label>

        <button type="submit">
          {form.id ? "✏️ تعديل" : "➕ إضافة"}
        </button>
      </form>

      {/* 📋 TABLE */}
      <table>
        <thead>
          <tr>
            <th>الصورة</th>
            <th>الاسم</th>
            <th>الثمن</th>
            <th>النوع</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {meals.map((meal) => (
            <tr key={meal.id}>
              <td>
                {meal.image && (
                  <img src={meal.image} alt="" width="50" />
                )}
              </td>
              <td>{meal.name}</td>
              <td>
                {meal.pricePer100g
                  ? `${((meal.pricePer100g * (meal.defaultGrams || 0)) / 100).toFixed(2)} DH`
                  : meal.price
                    ? `${meal.price} DH`
                    : "-"}
              </td>
              <td>{meal.type}</td>
              <td>
                <button onClick={() => editMeal(meal)}>✏️</button>
                <button onClick={() => deleteMeal(meal.id)}>🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MealsAdmin;
