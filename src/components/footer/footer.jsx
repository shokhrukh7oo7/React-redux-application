import { Link } from "react-router-dom";
import "./footer.css";
import footerImg from "../../images/R.png";
import telegramImg from "../../images/telegram.svg";
import phoneImg from "../../images/phone.svg";
import instagramImg from "../../images/instagram.svg";
import githubImg from "../../images/github.svg";

const footer = () => {
  return (
    <footer>
      <section>
        <div className="footer-wrapper">
          <div className="footer-logo">
            <Link to={"/"}>
              <img src={footerImg} alt="logo" />
              <span className="footer-logo-text">endora • Build with React</span>
            </Link>
          </div>

          <div className="footer-link">
            <a href="https://t.me/shokhrukh274" target="_blank" rel="noopener noreferrer">
              <img src={telegramImg} alt="Telegram img" />
            </a>

            <a href="https://www.instagram.com/fyp._shokhrukh/" target="_blank" rel="noopener noreferrer">
              <img src={instagramImg} alt="Instagram img" />
            </a>

            <a href="https://github.com/shokhrukh7oo7" target="_blank" rel="noopener noreferrer">
              <img src={githubImg} alt="GitHub img" />
            </a>

            <a href="tel: +998900356070" target="_blank" rel="noopener noreferrer">
              <img src={phoneImg} alt="Phone img" />
            </a>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default footer;
