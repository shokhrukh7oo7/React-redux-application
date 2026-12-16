function AboutIcon({ name }) {
  if (name === "layers") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 17 9 5 9-5" />
      </svg>
    );
  }

  if (name === "sparkles") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z" />
        <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="m8 9-4 3 4 3" />
      <path d="m16 9 4 3-4 3" />
      <path d="m14 6-4 12" />
    </svg>
  );
}

const AboutCart = ({ title, accentColor, icon, items }) => {
  return (
    <div className="about-card" style={{ "--accent": accentColor }}>
      <div className="about-card__header">
        <span className="about-card__icon">
          <AboutIcon name={icon} />
        </span>
        <h3 className="about-cart__title">{title}</h3>
      </div>

      <ul className="about-cart__list">
        {items.map((item) => (
          <li className="about-cart__item" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutCart;
