import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const messages = JSON.parse(localStorage.getItem("messages")) || [];

    const newMessage = {
      ...form,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem(
      "messages",
      JSON.stringify([...messages, newMessage])
    );

    alert("📨 تم إرسال الرسالة بنجاح");
    setForm({ name: "", email: "", message: "" });

    // Notifier les autres composants
    window.dispatchEvent(new CustomEvent('messagesUpdated'));
  };

  return (
    <div className="contact-container">
      <h2 className="contact-title">تواصل معنا</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="الإسم الكامل"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="البريد الإلكتروني"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="الرسالة"
          value={form.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">إرسال</button>
      </form>
    </div>
  );
}

export default Contact;
