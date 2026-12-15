import foodLoverImg from "../../images/foodlover.jpg";
import starexImg from "../../images/starex.jpg";
import spetsialistImg from "../../images/spetsialist.jpg";

const projects = [
  {
    id: 1,
    title: "Food Lover Restaurant",
    category: "UI / Web Apps",
    year: "2026",
    featured: true,
    img: foodLoverImg,
    description:
      "Интерактивный сайт ресторана с фильтрацией меню, отправкой заявок в Telegram и кастомной сборкой на Webpack.",
    fullDescription:
      "Food Lover - современный сайт ресторана с интерактивным меню, адаптивным дизайном и интеграцией Telegram для обработки заявок.",
    features: ["Адаптивная вёрстка", "Фильтрация меню", "Интеграция Telegram", "Интерактивные элементы", "Webpack"],
    technologies: ["HTML", "JavaScript", "CSS", "Webpack"],
    github: "https://github.com/shokhrukh7oo7/Food-Lover",
    demo: "https://foodloveer.netlify.app/",
  },
  {
    id: 2,
    title: "Starex",
    category: "UI / Web Apps",
    year: "2025",
    featured: true,
    img: starexImg,
    description:
      "Сервис доставки и логистики с отслеживанием посылок, калькулятором, вызовом курьера и личным кабинетом.",
    fullDescription:
      "Starex — веб-платформа логистической компании, предназначенная для удобного управления доставкой и отслеживания посылок.",

    features: [
      "Отслеживание посылок",
      "Калькулятор доставки",
      "Вызов курьера",
      "Личный кабинет",
      "Адаптивный интерфейс",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/shokhrukh7oo7/starex",
    demo: "https://starex-uz.netlify.app/",
  },
  {
    id: 3,
    title: "Spetsialist",
    category: "WordPress",
    year: "2026",
    featured: true,
    img: spetsialistImg,
    description:
      "Корпоративный сайт учебного центра с интеграцией онлайн-оплаты, отправкой заявок, мультиязычностью и адаптивной версткой.",
    fullDescription:
      "Spetsialist — корпоративный сайт учебного центра на WordPress с мультиязычностью и функционалом обработки заявок.",

    features: ["WordPress CMS", "Мультиязычность", "Онлайн-оплата", "Формы обратной связи", "Адаптивная вёрстка"],
    technologies: ["WordPress", "HTML", "JavaScript", "PHP", "Modern CSS"],
    github: "https://github.com/shokhrukh7oo7/Spetsialist_WordPress",
    demo: "https://spetsialist.netlify.app/",
  },
];

export default projects;
