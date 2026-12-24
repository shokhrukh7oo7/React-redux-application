import "./ContactPage.css";
import { useState } from "react";

const BOT_TOKEN = process.env.REACT_APP_TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.REACT_APP_TELEGRAM_CHAT_ID;

const INITIAL_FORM = {
  name: "",
  email: "",
  message: "",
};

const ContactPage = () => {
  console.log("ENV CHECK:", {
    token: process.env.REACT_APP_TELEGRAM_BOT_TOKEN,
    chatId: process.env.REACT_APP_TELEGRAM_CHAT_ID,
  });
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!BOT_TOKEN || !CHAT_ID) {
      setStatus("error");
      setErrorMessage("Не заданы токен бота или chatId.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    const text = [
      "📩 Новая заявка с сайта",
      `Имя: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Детали проекта:\n${formData.message.trim()}`,
    ].join("\n");

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.description || "Не удалось отправить сообщение.");
      }

      setStatus("success");
      setFormData(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err.message || "Ошибка сети при отправке.");
    }
  };

  return (
    <div className="contact-container">
      <div className="contact-wrapper">
        <div className="contact-info-wrapper">
          <h2 className="contact-info-title">Get in touch</h2>
          <p className="contact-info-subtitle">Reach out directly via phone, email, or social channels.</p>

          <ul className="contact-info-list">
            <li className="contact-info-item">
              <span className="contact-info-label">Phone</span>
              <a href="tel:+998900356070" className="contact-info-link">
                +998 (90) 035-60-70
              </a>
            </li>

            <li className="contact-info-item">
              <span className="contact-info-label">Email</span>
              <a href="mailto:shokh7oo70809@gmail.com" className="contact-info-link">
                shokh7oo70809@gmail.com
              </a>
            </li>

            <li className="contact-info-item">
              <span className="contact-info-label">Telegram</span>
              <a
                href="https://t.me/shokhrukh274"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-link"
              >
                @shokhrukh274
              </a>
            </li>

            <li className="contact-info-item">
              <span className="contact-info-label">Instagram</span>
              <a
                href="https://www.instagram.com/fyp._shokhrukh/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-link"
              >
                @fyp._shokhrukh
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="contact-wrapper">
        <form onSubmit={handleSubmit}>
          <div className="form-wrapper">
            <div className="form-field">
              <label htmlFor="name" className="form-label">
                Your name
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                placeholder="Alex Morgan"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                className="form-control"
                id="email"
                placeholder="alex@company.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="message" className="form-label">
              Project Details
            </label>
            <textarea
              name="message"
              id="message"
              placeholder="Tell me about what you're building, approximate scope, and timeline..."
              rows={5}
              cols={50}
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && <p className="form-status form-status--success">Сообщение отправлено в Telegram.</p>}

          {status === "error" && <p className="form-status form-status--error">{errorMessage}</p>}
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
