import { useState, useEffect } from "react";
import "./MessagesAdmin.css";

function MessagesAdmin() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const loadMessages = () => {
      const saved = JSON.parse(localStorage.getItem("messages")) || [];
      setMessages(saved);
    };

    loadMessages();

    // Écouter les changements de localStorage
    const handleStorageChange = (e) => {
      if (e.key === "messages") {
        loadMessages();
      }
    };

    // Écouter les mises à jour depuis le même onglet
    const handleMessagesUpdated = () => {
      loadMessages();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("messagesUpdated", handleMessagesUpdated);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("messagesUpdated", handleMessagesUpdated);
    };
  }, []);

  return (
    <div className="messages-admin-container">
      <h2 className="messages-admin-title">💬 Messages</h2>

      {messages.map((msg, index) => (
        <div key={index} className="message-card">
          <p className="message-name">👤 {msg.name}</p>
          <p className="message-email">📧 {msg.email}</p>
          <p className="message-text">{msg.message}</p>
          <p className="message-date">📅 {msg.date}</p>
        </div>
      ))}
    </div>
  );
}

export default MessagesAdmin;
