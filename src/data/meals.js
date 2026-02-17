import meal1 from "../assets/meals/meal1.jpg";
import meal2 from "../assets/meals/meal2.jpg";
import meal3 from "../assets/meals/meal3.jpg";
import meal4 from "../assets/meals/meal4.jpg";
import meal5 from "../assets/meals/meal5.jpg";
import meal6 from "../assets/meals/meal6.jpg";
//import meal7 from "../assets/meals/meal7.jpg";
//import meal8 from "../assets/meals/meal8.jpg";
//import meal9 from "../assets/meals/meal9.jpg";
//import meal10 from "../assets/meals/meal10.jpg";

const mealsData = [

  // ================= 🍳 FTOR =================
  {
    id: 1,
    name: "Oats & Peanut Butter Bowl",
    type: "ftour",
    pricePer100g: 14, // DH per 100g (~35 for 250g)
    defaultGrams: 250,
    calPer100g: 180,
    protPer100g: 7.2,
    image: meal1,
    desc: "شوفان + موز + فول سوداني • طاقة لصباح قوي"
  },
  {
    id: 2,
    name: "Egg White + Avocado Plate",
    type: "ftour",
    pricePer100g: 12.8,
    defaultGrams: 200,
    calPer100g: 190,
    protPer100g: 13,
    image: meal2,
    desc: "بياض البيض + أفوكادو • بروتين نقي"
  },

  // ================= 🍽 GHDA =================
  {
    id: 3,
    name: "Chicken Rice & Veggies",
    type: "ghda",
    pricePer100g: 14.5,
    defaultGrams: 400,
    calPer100g: 160,
    protPer100g: 10.5,
    image: meal3,
    desc: "صدر دجاج + رز بني + خضر • وجبة متوازنة"
  },
  {
    id: 4,
    name: "Beef + Couscous Fit",
    type: "ghda",
    pricePer100g: 17,
    defaultGrams: 420,
    calPer100g: 167,
    protPer100g: 11.4,
    image: meal4,
    desc: "كوسكوس مع لحم بقري • طاقة وبروتين"
  },

  // ================= 🌙 ACHA =================
  {
    id: 5,
    name: "Tuna Protein Salad",
    type: "acha",
    pricePer100g: 10.5,
    defaultGrams: 250,
    calPer100g: 124,
    protPer100g: 11.6,
    image: meal5,
    desc: "تونة + زيت زيتون • Light و صحي"
  },
  {
    id: 6,
    name: "Broccoli & Chicken Lite",
    type: "acha",
    pricePer100g: 11.1,
    defaultGrams: 220,
    calPer100g: 127,
    protPer100g: 14.05,
    image: meal6,
    desc: "خفيفة قبل النوم • بروتين عالي و دهون قليلة"
  },

//   // ================= 💪 HIGH PROTEIN =================
//   {
//     id: 7,
//     name: "Salmon Muscle Plate",
//     type: "high",
//     price: 75,
//     calories: 690,
//     protein: 52,
//     image: meal7,
//     desc: "سلمون + بطاطا حلوة • بروتين نظيف"
//   },
//   {
//     id: 8,
//     name: "Turkey Steak Protein",
//     type: "high",
//     price: 78,
//     calories: 720,
//     protein: 54,
//     image: meal8,
//     desc: "ديك رومي مشوي • عالي البروتين للعضل"
//   },

//   // ================= 🔥 BULK MODE =================
//   {
//     id: 9,
//     name: "Double Pasta Bulk",
//     type: "bulk",
//     price: 66,
//     calories: 1050,
//     protein: 45,
//     image: meal9,
//     desc: "كارب و بروتين بكثافة لزيادة الوزن"
//   },

//   // ================= 🥗 CUTTING =================
//   {
//     id: 10,
//     name: "Lean Cut Chicken Bowl",
//     type: "cut",
//     price: 44,
//     calories: 280,
//     protein: 33,
//     image: meal10,
//     desc: "يناسب التنشيف و خسارة الدهون بسرعة"
//   }

];

export default mealsData;
