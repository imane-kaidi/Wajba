import "./About.css";

function About() {
  return (
    <div className="about-container">

      <h2 className="about-title">من نحن ؟</h2>

      <p className="about-text">
        مرحباً بك في <span className="brand">Wajba</span> 👋  
        منصّة مغربية متخصّصة في تقديم وجبات صحية، طبيعية، ومتوازنة  
        موجهة للناس لي باغين يحافظو على صحتهم ويعيشو حياتهم بنظام أحسن.
      </p>

      <div className="about-boxes">
        <div className="about-card">
          <h3>🥗 جودة قبل كل شيء</h3>
          <p>نختارو المكونات بعناية باش نوصلو ليك وجبات صحية وذوّاقة.</p>
        </div>

        <div className="about-card">
          <h3>🔥 أهدافك هي أولويتنا</h3>
          <p>سواء كتخدم على Cutting، Bulking، ولا High Protein… عندنا وصفات مناسبة ليك.</p>
        </div>

        <div className="about-card">
          <h3>🚚 توصيل سريع</h3>
          <p>نوصلو ليك الوجبات ديالك بطرق آمنة وبتحفظ الجودة والطراوة.</p>
        </div>
      </div>

      <div className="about-mission">
        <h3>🎯 رسالتنا</h3>
        <p>
          نبسطو الأكل الصحي ونخليه في المتناول ديال الجميع،  
          بلا صداع الراس، بلا وقت ضائع، وبجودة عالية.
        </p>
      </div>

    </div>
  );
}

export default About;
