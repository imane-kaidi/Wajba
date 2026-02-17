import "./Home.css";

function Home() {
  return (
    <div className="home-container">

      <div className="hero-section">
        <h1 className="hero-title">WAJBA</h1>

        <p className="hero-subtitle">
          وجبات صحية مغربية جاهزة – طايبة بصحة وجودة ممتازة
        </p>

        <a href="/meals" className="hero-btn">تصفّح الوجبات</a>
      </div>

      <div className="features">
        <div className="feature-card">🍽 جودة عالية</div>
        <div className="feature-card">🚚 توصيل سريع</div>
        <div className="feature-card">💚 أكل صحي ومتوازن</div>
      </div>

    </div>
  );
}

export default Home;
