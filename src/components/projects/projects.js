import foodLoverImg from "../../images/foodlover.jpg";
import starexImg from "../../images/starex.jpg";
import spetsialistImg from "../../images/spetsialist.jpg";
import cinelogImg from "../../images/cinelog.jpg";
import paintImg from "../../images/paint.jpg";
import eatTurkishImg from "../../images/eatTurkish.jpg";
import incardImg from "../../images/incard.jpg";
import amritexImg from "../../images/amritex.jpg";
import steamImg from "../../images/steam.jpg";
import connectorImg from "../../images/connector.jpg";
import authImg from "../../images/create.jpg";

const projects = [
  {
    id: 1,
    title: "Food Lover Restaurant",
    category: "UI / Web Apps",
    categories: ["UI / Web Apps"],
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
    categories: ["UI / Web Apps", "WordPress"],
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
    categories: ["UI / Web Apps", "WordPress"],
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
  {
    id: 4,
    title: "EatTurkish",
    category: "UI / Web Apps",
    categories: ["UI / Web Apps"],
    year: "2022",
    featured: false,
    img: eatTurkishImg,
    description:
      "Адаптивный веб-сайт турецкого ресторана с интерактивным меню, фильтрацией блюд по категориям и быстрым оформлением заказа.",
    fullDescription:
      "Многофункциональный сайт турецкого ресторана, созданный для удобного знакомства с кухней заведения и быстрого онлайн-заказа. Пользователи могут просматривать меню с фильтрацией по категориям блюд, изучать состав и цены, формировать заказ и отправлять заявку прямо с сайта, а вся сборка проекта оптимизирована под быструю загрузку на мобильных и десктопных устройствах.",
    features: [
      "Интерактивное меню с фильтрацией блюд по категориям",
      "Адаптивная вёрстка под мобильные устройства и десктоп",
      "Форма заказа / обратная связь с отправкой уведомлений (например, в Telegram)",
    ],
    technologies: ["React", "JavaScript", "CSS"],
    github: "https://github.com/shokhrukh7oo7/exam-period",
    demo: "https://eat-turkish-food.netlify.app/",
  },
  {
    id: 5,
    title: "Cinelog",
    category: "React JS",
    categories: ["React / JS"],
    year: "2025",
    featured: false,
    img: cinelogImg,
    description:
      "Веб-приложение на React для учёта фильмов и сериалов с поиском, фильтрацией, счётчиком просмотров и добавлением новых позиций.",
    fullDescription:
      "Интерактивный трекер фильмов на React, позволяющий вести личный список картин, отслеживать количество просмотров, отмечать избранное и быстро находить нужные тайтлы через строку поиска и вкладки фильтрации (All movies, Famous movies, Most watched movies). Пользователь может добавлять новые фильмы с указанием числа просмотров и удалять лишние записи в реальном времени.",
    features: [
      "Добавление новых фильмов и счётчика просмотров",
      "Поиск по названию и фильтрация по категориям",
      "Сводная статистика по общему числу фильмов и избранному",
      "Удаление записей из списка",
    ],
    technologies: ["React", "JavaScript", "CSS"],
    github: "https://github.com/shokhrukh7oo7/CineLog-in-React-js",
    demo: "https://cinelooog.netlify.app/",
  },
  {
    id: 6,
    title: "Paint",
    category: "UI / Web Apps",
    categories: ["UI / Web Apps"],
    year: "2025",
    featured: false,
    img: paintImg,
    description:
      "Веб-приложение для рисования на HTML5 Canvas с выбором цвета, толщины линии, инструментов и очисткой холста.",
    fullDescription:
      "Интерактивный графический редактор в браузере на базе HTML5 Canvas, позволяющий рисовать от руки, менять цвет и размер кисти, стирать элементы, очищать холст и сохранять готовый рисунок. Проект сфокусирован на плавной работе с координатами указателя, событиями мыши/касаний и отрисовкой графики на холсте.",
    features: [
      "Рисование на HTML5 Canvas с отслеживанием координат курсора",
      "Настройка цвета и толщины кисти / ластика",
      "Очистка холста и экспорт изображения",
      "Адаптация под управление мышью и сенсорным экраном",
    ],
    technologies: ["HTML", "JavaScript", "CSS"],
    github: "https://github.com/shokhrukh7oo7/Paint",
    demo: "https://painter-canvas.netlify.app/",
  },
  {
    id: 7,
    title: "InCard",
    category: "Vue JS / VITE",
    categories: ["UI / Web Apps", "Vue JS"],
    year: "2026",
    featured: false,
    img: incardImg,
    description:
      "Админ-панель для финансового мониторинга и управления платежами, плательщиками, транзакциями и автоплатежами.",
    fullDescription:
      "Веб-приложение (CRM/дашборд) для учёта и контроля финансовых операций. Интерфейс включает сводную аналитику по суммам списаний, отмен и остатков, статистику транзакций за день, виджет активных и завершённых автоплатежей с круговой диаграммой, а также многоуровневую навигацию по разделам погашений, банков, организаций и партнёров.",
    features: [
      "Дашборд с ключевыми финансовыми показателями и фильтрацией данных",
      "Мониторинг транзакций на сегодня (списания, отмены, возвраты)",
      "Визуализация статистики автоплатежей с помощью круговой диаграммы",
      "Многоуровневое боковое меню для разделов погашений, системы и партнёрства",
      "Переключение темы интерфейса и меню профиля пользователя",
    ],
    technologies: ["Vue JS", "Vite", "JavaScript", "CSS"],
    github: "https://github.com/shokhrukh7oo7/inCard",
    demo: "https://in-card-psi.vercel.app",
  },
  {
    id: 8,
    title: "Amritex",
    category: "Corporate Website",
    categories: ["Corporate", "UI / Web Apps"],
    year: "2025",
    featured: false,
    img: amritexImg,
    description:
      "Корпоративный сайт швейцарской биотехнологической компании Amritex с презентацией R&D-направлений в области здоровья людей, животных и растений.",
    fullDescription:
      "Минималистичный веб-портал для научно-исследовательской компании Amritex Bioscience, специализирующейся на протеомике. Интерфейс построен вокруг лаконичной презентации компании и трёх интерактивных карточек-разделов (Humans, Animals, Plants), а также включает кнопку входа в личный кабинет и контактную информацию.",
    features: [
      "Чистый минималистичный дизайн с акцентом на научный и биотехнологический стиль",
      "Интерактивная навигация по трём ключевым направлениям: Humans, Animals, Plants",
      "Блок авторизации (Login) для доступа к закрытым разделам портала",
      "Компактный одноэкранный макет с удобной подачей информации о компании",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/shokhrukh7oo7/Amirtex-Bioscience",
    demo: "https://amirtex-bioscience.netlify.app/",
  },
  {
    id: 9,
    title: "STEAM",
    category: "Corporate Website",
    categories: ["UI / Web Apps", "WordPress"],
    year: "2026",
    featured: false,
    img: steamImg,
    description: "Сайт-каталог компании по строительству и эксклюзивной отделке бань, саун и хаммамов «под ключ».",
    fullDescription:
      "Коммерческий веб-сайт для компании STEAM, специализирующейся на создании бань, саун и хаммамов. Интерфейс включает интерактивный слайдер на первом экране, выпадающее меню каталога, строку поиска, разделы с услугами, галереей, акциями и формами обратной связи (заказ звонка и заявка).",
    features: [
      "Интерактивный слайдер (Hero-секция) с презентацией ключевых услуг",
      "Кнопка каталога, строка поиска и быстрая навигация по разделам (услуги, галерея, акции)",
      "Интеграция мессенджеров, телефона и форм обратной связи (заказ звонка, оставить заявку)",
      "Адаптивный коммерческий дизайн с акцентом на визуальную подачу проектов",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "WordPress", "PHP"],
    github: "https://github.com/shokhrukh7oo7/Steam-Wp",
    demo: "https://steam-wp.netlify.app/",
  },
  {
    id: 10,
    title: "#connector",
    category: "Corporate Website",
    categories: ["UI / Web Apps", "WordPress"],
    year: "2026",
    featured: false,
    img: connectorImg,
    description:
      "Корпоративный сайт IT-компании в Ташкенте с презентацией услуг по обслуживанию, аудиту и мониторингу инфраструктуры организаций.",
    fullDescription:
      "Многостраничный корпоративный портал для команды IT-специалистов #connector. Интерфейс включает hero-секцию с ключевым предложением, блок преимуществ компании (опыт, ежемесячная отчётность, плановые и срочные выезды, аудит и консультации), выпадающие меню по услугам и решениям, поиск по сайту, переключатель языков и кнопку обратной связи.",
    features: [
      "Многоуровневая навигация с выпадающими списками (Услуги, Решения, Клиенты, Фотособытия)",
      "Встроенный поиск по сайту и мультиязычность (переключатель языка в шапке)",
      "Блок ключевых преимуществ и показателей компании на главной странице",
      "Кнопка быстрого перехода к связи с командой и адаптивная корпоративная вёрстка",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "WordPress"],
    github: "https://github.com/shokhrukh7oo7/connector_wp",
    demo: "https://c0nnect0r.netlify.app/",
  },
  {
    id: 11,
    title: "Auth UI / Create Account",
    category: "React JS",
    categories: ["React / JS"],
    year: "2026",
    featured: false,
    img: authImg,
    description:
      "Современная форма регистрации в тёмной теме с проверкой надёжности пароля, чекбоксом согласия и входом через Google и Apple.",
    fullDescription:
      "Интерактивный UI-компонент страницы создания аккаунта в стиле glassmorphism. Интерфейс разделён на две колонки: визуальную часть с объёмной неоновой 3D-графикой и форму регистрации с полями имени, фамилии, email, пароля (с индикатором сложности и требованиями к длине, цифрам и спецсимволам), а также кнопками быстрой авторизации через соцсети.",
    features: [
      "Индикатор надёжности пароля (Password Strength) с проверкой длины, цифр и спецсимволов",
      "Двухколоночный адаптивный макет в тёмной теме с 3D-иллюстрацией",
      "Поля ввода имени, фамилии, email, скрытия/показа пароля и чекбокс согласия с правилами",
      "Кнопки быстрой регистрации через Google и Apple",
    ],
    technologies: ["React", "CSS", "JavaScript"],
    github: "https://github.com/shokhrukh7oo7/Create-an-account",
    demo: "https://create-acc.netlify.app/",
  },
];

export default projects;
