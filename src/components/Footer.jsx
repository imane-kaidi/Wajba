import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>🍽️ Wajba</h3>
          <p>وجبات صحية طازجة ومغرية لكل يوم.</p>
        </div>
        <div className="footer-section">
          <h4>روابط سريعة</h4>
          <ul>
            <li><a href="/">الرئيسية</a></li>
            <li><a href="/meals">الوجبات</a></li>
            <li><a href="/about">حولنا</a></li>
            <li><a href="/contact">تواصل</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>تواصل معنا</h4>
          <p>📧 info@wajba.com</p>
          <p>📞 +212 6XX XXX XXX</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Wajba. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}

export default Footer;