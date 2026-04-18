import type {
  Banner,
  Category,
  KnowledgeEntry,
  Order,
  Product,
  Review,
  StockItem,
  Testimonial,
} from "./types.js";

// ────────────────────────────────────────────────────────────────────
// Image helpers — stable Unsplash CDN URLs, 600×600 crop
// ────────────────────────────────────────────────────────────────────
const UNSPLASH = "https://images.unsplash.com";
const img = (id: string, w = 800, h = 800) =>
  `${UNSPLASH}/${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;

// ────────────────────────────────────────────────────────────────────
// Categories
// ────────────────────────────────────────────────────────────────────
export const categories: Category[] = [
  {
    id: "cat-apparel",
    name: "Одежда",
    slug: "odezhda",
    description:
      "Тренировочная форма, клубная атрибутика, куртки и головные уборы для тренировок в зале и на открытом воздухе.",
    heroImage: img("photo-1556906781-9a412961c28c"),
  },
  {
    id: "cat-footwear",
    name: "Обувь",
    slug: "obuv",
    description:
      "Беговые и игровые кроссовки, штангетки и сменная обувь для залов клуба.",
    heroImage: img("photo-1542291026-7eec264c27ff"),
  },
  {
    id: "cat-inventory",
    name: "Инвентарь",
    slug: "inventar",
    description:
      "Мячи, грифы, диски, гантели, гири, коврики и эспандеры для силовых и функциональных тренировок.",
    heroImage: img("photo-1534438327276-14e5300c3a48"),
  },
  {
    id: "cat-accessories",
    name: "Аксессуары",
    slug: "aksessuary",
    description:
      "Бутылки и шейкеры, сумки, напульсники, повязки и полотенца — всё, что пригождается в секциях и на соревнованиях.",
    heroImage: img("photo-1602143407151-7111542de6e8"),
  },
  {
    id: "cat-nutrition",
    name: "Питание",
    slug: "pitanie",
    description:
      "Изотоники, батончики и восстанавливающие напитки для тренировочного процесса (с учётом регламента вуза).",
    heroImage: img("photo-1579758629938-03607ccdbaba"),
  },
];

// ────────────────────────────────────────────────────────────────────
// Products — 26 items with real imagery, specs, ratings, badges
// ────────────────────────────────────────────────────────────────────
export const products: Product[] = [
  {
    id: "p1",
    sku: "SSK-APR-001",
    slug: "futbolka-trenirovochnaya-white",
    name: "Футболка тренировочная ССК, белая",
    brand: "SSK Athletic",
    shortDescription:
      "Унисекс-футболка с технологией отвода влаги и логотипом клуба.",
    description:
      "Классическая тренировочная футболка для секций и мероприятий Студенческого спортивного клуба. Лёгкая дышащая ткань pique с технологией quick-dry, плоские швы не натирают кожу. Логотип клуба нанесён методом шелкографии и выдерживает промышленную стирку. Посадка unisex regular fit.",
    specs: [
      { label: "Состав", value: "92% полиэстер, 8% эластан" },
      { label: "Плотность", value: "160 г/м²" },
      { label: "Страна пошива", value: "Россия" },
      { label: "Уход", value: "Стирка 30°C, не отбеливать" },
    ],
    categoryId: "cat-apparel",
    priceRub: 1890,
    oldPriceRub: null,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Белый", hex: "#ffffff" },
      { name: "Чёрный", hex: "#111111" },
    ],
    images: [
      { url: img("photo-1521572163474-6864f9cf17ab"), alt: "Футболка белая — фронт" },
      { url: img("photo-1618354691373-d851c5c3a990"), alt: "Футболка — вид сбоку" },
      { url: img("photo-1620799140408-edc6dcb6d633"), alt: "Футболка — деталь" },
    ],
    rating: 4.8,
    reviewsCount: 127,
    badges: ["HIT"],
    relatedIds: ["p2", "p3", "p11"],
    tags: ["тренировка", "унисекс", "клубная атрибутика"],
  },
  {
    id: "p2",
    sku: "SSK-APR-002",
    slug: "futbolka-trenirovochnaya-black",
    name: "Футболка тренировочная ССК, чёрная",
    brand: "SSK Athletic",
    shortDescription:
      "Тёмная версия клубной футболки — для выездных стартов и тренировок.",
    description:
      "Чёрная версия базовой клубной футболки. Та же ткань pique и посадка regular fit, что у белой модели, но с контрастным вышитым логотипом на груди.",
    specs: [
      { label: "Состав", value: "92% полиэстер, 8% эластан" },
      { label: "Плотность", value: "160 г/м²" },
      { label: "Нанесение", value: "Вышивка" },
    ],
    categoryId: "cat-apparel",
    priceRub: 1890,
    oldPriceRub: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Чёрный", hex: "#111111" }],
    images: [
      { url: img("photo-1583743814966-8936f5b7be1a"), alt: "Футболка чёрная" },
      { url: img("photo-1618354691373-d851c5c3a990"), alt: "Футболка чёрная — деталь" },
    ],
    rating: 4.7,
    reviewsCount: 84,
    badges: [],
    relatedIds: ["p1", "p3", "p11"],
    tags: ["тренировка", "унисекс"],
  },
  {
    id: "p3",
    sku: "SSK-APR-003",
    slug: "shorty-trenirovochnye",
    name: "Шорты тренировочные ССК",
    brand: "SSK Athletic",
    shortDescription:
      "Лёгкие шорты со внутренним шнурком и двумя карманами на молнии.",
    description:
      "Универсальные тренировочные шорты длины до колена. Эластичный пояс с внутренним шнурком, боковые карманы на молнии YKK, сетка вентиляции в паховой зоне. Составляют комплект с клубной футболкой.",
    specs: [
      { label: "Состав", value: "100% полиэстер ripstop" },
      { label: "Длина", value: "До колена" },
      { label: "Карманы", value: "2 боковых на молнии" },
    ],
    categoryId: "cat-apparel",
    priceRub: 2190,
    oldPriceRub: 2490,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Чёрный", hex: "#111111" },
      { name: "Тёмно-синий", hex: "#1e3a8a" },
    ],
    images: [
      { url: img("photo-1591195853828-11db59a44f6b"), alt: "Шорты" },
      { url: img("photo-1594381898411-846e7d193883"), alt: "Шорты — деталь" },
    ],
    rating: 4.6,
    reviewsCount: 63,
    badges: ["SALE"],
    relatedIds: ["p1", "p2", "p4"],
    tags: ["тренировка", "лето"],
  },
  {
    id: "p4",
    sku: "SSK-APR-004",
    slug: "hudi-klubnaya",
    name: "Худи клубная ССК",
    brand: "SSK Athletic",
    shortDescription:
      "Флисовая худи с вышитым логотипом. Для межсезонья и вне-тренировочного образа.",
    description:
      "Плотная флисовая худи с подкладом под капюшоном и вышитым логотипом клуба на груди. Манжеты и низ — эластичные. Свободная посадка.",
    specs: [
      { label: "Состав", value: "80% хлопок, 20% полиэстер" },
      { label: "Плотность", value: "320 г/м²" },
      { label: "Карман", value: "Кенгуру" },
    ],
    categoryId: "cat-apparel",
    priceRub: 3990,
    oldPriceRub: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Серый меланж", hex: "#9ca3af" },
      { name: "Тёмно-синий", hex: "#1e3a8a" },
    ],
    images: [
      { url: img("photo-1556821840-3a63f95609a7"), alt: "Худи" },
      { url: img("photo-1578587018452-892bacefd3f2"), alt: "Худи — деталь" },
    ],
    rating: 4.9,
    reviewsCount: 156,
    badges: ["HIT"],
    relatedIds: ["p1", "p5", "p6"],
    tags: ["межсезонье", "флис"],
  },
  {
    id: "p5",
    sku: "SSK-APR-005",
    slug: "olimpijka-trenirovochnaya",
    name: "Олимпийка тренировочная",
    brand: "SSK Athletic",
    shortDescription:
      "Лёгкая олимпийка на молнии для разминки и разогрева.",
    description:
      "Тонкая олимпийка из ткани tricot со стойкой под молнию и боковыми карманами. Подходит для разминки, warm-up перед играми и переходов между тренировками.",
    specs: [
      { label: "Состав", value: "100% полиэстер tricot" },
      { label: "Молния", value: "YKK, под горло" },
    ],
    categoryId: "cat-apparel",
    priceRub: 2890,
    oldPriceRub: null,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Чёрный / белые лампасы", hex: "#111111" }],
    images: [
      { url: img("photo-1622470953794-aa9c70b0fb9d"), alt: "Олимпийка" },
      { url: img("photo-1618354691373-d851c5c3a990"), alt: "Олимпийка — деталь" },
    ],
    rating: 4.5,
    reviewsCount: 42,
    badges: ["NEW"],
    relatedIds: ["p4", "p3", "p12"],
    tags: ["разминка"],
  },
  {
    id: "p6",
    sku: "SSK-APR-006",
    slug: "kepka-klubnaya",
    name: "Кепка клубная",
    brand: "SSK Athletic",
    shortDescription: "Бейсболка с вышитой эмблемой и регулируемой застёжкой.",
    description:
      "Классическая шестипанельная бейсболка из плотного хлопка. Вышитая эмблема клуба на фронтальной панели, регулируемая застёжка на липучке, вентиляционные отверстия.",
    specs: [
      { label: "Состав", value: "100% хлопок" },
      { label: "Застёжка", value: "Липучка" },
    ],
    categoryId: "cat-apparel",
    priceRub: 1290,
    oldPriceRub: null,
    sizes: ["универсал"],
    colors: [
      { name: "Чёрный", hex: "#111111" },
      { name: "Тёмно-синий", hex: "#1e3a8a" },
      { name: "Белый", hex: "#ffffff" },
    ],
    images: [
      { url: img("photo-1588850561407-ed78c282e89b"), alt: "Кепка" },
      { url: img("photo-1521369909029-2afed882baee"), alt: "Кепка — вид сверху" },
    ],
    rating: 4.7,
    reviewsCount: 58,
    badges: [],
    relatedIds: ["p1", "p4"],
    tags: ["лето", "аксессуар"],
  },
  {
    id: "p7",
    sku: "SSK-FTW-010",
    slug: "krossovki-universalnye",
    name: "Кроссовки универсальные Run 2.0",
    brand: "SSK Pro",
    shortDescription:
      "Универсальные кроссовки для зала и кардио, пена EVA и дышащая сетка.",
    description:
      "Лёгкие тренировочные кроссовки с промежуточной подошвой из EVA, дышащим сетчатым верхом и устойчивой пяткой. Подходят для беговой дорожки, зала и общих тренировок.",
    specs: [
      { label: "Верх", value: "Сетка mesh" },
      { label: "Подошва", value: "EVA + TPU" },
      { label: "Вес (размер 42)", value: "285 г" },
    ],
    categoryId: "cat-footwear",
    priceRub: 5890,
    oldPriceRub: 6490,
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [
      { name: "Чёрный / синий", hex: "#0f172a" },
      { name: "Белый / оранжевый", hex: "#f97316" },
    ],
    images: [
      { url: img("photo-1542291026-7eec264c27ff"), alt: "Кроссовки" },
      { url: img("photo-1595950653106-6c9ebd614d3a"), alt: "Кроссовки сбоку" },
      { url: img("photo-1600269452121-4f2416e55c28"), alt: "Кроссовки — деталь" },
    ],
    rating: 4.7,
    reviewsCount: 203,
    badges: ["HIT", "SALE"],
    relatedIds: ["p8", "p9"],
    tags: ["бег", "зал"],
  },
  {
    id: "p8",
    sku: "SSK-FTW-011",
    slug: "shtangetki-zal",
    name: "Штангетки тренировочные",
    brand: "SSK Pro",
    shortDescription:
      "Обувь для тяжёлой атлетики с жёсткой подошвой и приподнятой пяткой.",
    description:
      "Штангетки для силового зала клуба. Жёсткая подошва, приподнятая пятка (19 мм), средний ремешок для фиксации стопы. Подходят для приседа, тяги и олимпийских движений.",
    specs: [
      { label: "Подошва", value: "TPU, жёсткая" },
      { label: "Пятка", value: "19 мм" },
    ],
    categoryId: "cat-footwear",
    priceRub: 7490,
    oldPriceRub: null,
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Чёрный", hex: "#111111" }],
    images: [
      { url: img("photo-1556906781-9a412961c28c"), alt: "Штангетки" },
      { url: img("photo-1460353581641-37baddab0fa2"), alt: "Штангетки — деталь" },
    ],
    rating: 4.6,
    reviewsCount: 34,
    badges: [],
    relatedIds: ["p13", "p14"],
    tags: ["силовой", "олимпийский"],
  },
  {
    id: "p9",
    sku: "SSK-FTW-012",
    slug: "krossovki-zalnye",
    name: "Кроссовки для зала Court Pro",
    brand: "SSK Pro",
    shortDescription:
      "Не-маркая подошва, поддержка голеностопа, идеальны для волейбола и баскетбола.",
    description:
      "Залные кроссовки с немаркой каучуковой подошвой и усиленным мыском. Средний берц поддерживает голеностоп при быстрых сменах направления. Подходят для волейбола, баскетбола и секционных тренировок.",
    specs: [
      { label: "Подошва", value: "Каучук, немаркая" },
      { label: "Берц", value: "Средний" },
    ],
    categoryId: "cat-footwear",
    priceRub: 6290,
    oldPriceRub: null,
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Белый / синий", hex: "#ffffff" }],
    images: [
      { url: img("photo-1595950653106-6c9ebd614d3a"), alt: "Кроссовки залные" },
      { url: img("photo-1587563871167-1ee9c731aefb"), alt: "Кроссовки — деталь" },
    ],
    rating: 4.8,
    reviewsCount: 89,
    badges: ["NEW"],
    relatedIds: ["p7", "p17", "p18"],
    tags: ["волейбол", "баскетбол"],
  },
  {
    id: "p10",
    sku: "SSK-ACC-020",
    slug: "butylka-sportivnaya-750",
    name: "Бутылка спортивная 750 мл",
    brand: "SSK Basic",
    shortDescription:
      "Непроливающаяся бутылка из трайтана, без BPA, носик с клапаном.",
    description:
      "Лёгкая бутылка из экологичного трайтана. Силиконовый клапан предотвращает протечки при переноске в сумке. Встроенная ручка для крепления к карабину.",
    specs: [
      { label: "Материал", value: "Tritan, без BPA" },
      { label: "Объём", value: "750 мл" },
      { label: "Температурный режим", value: "0…+60 °C" },
    ],
    categoryId: "cat-accessories",
    priceRub: 590,
    oldPriceRub: null,
    sizes: ["750 мл"],
    colors: [
      { name: "Прозрачный", hex: "#e5e7eb" },
      { name: "Синий", hex: "#2563eb" },
      { name: "Чёрный", hex: "#111111" },
    ],
    images: [
      { url: img("photo-1602143407151-7111542de6e8"), alt: "Бутылка" },
      { url: img("photo-1575429198097-0414ec08e8cd"), alt: "Бутылка — вид" },
    ],
    rating: 4.5,
    reviewsCount: 312,
    badges: ["HIT"],
    relatedIds: ["p19", "p20"],
    tags: ["гидрация"],
  },
  {
    id: "p11",
    sku: "SSK-APR-007",
    slug: "noski-sportivnye-komplekt",
    name: "Носки спортивные, комплект 3 пары",
    brand: "SSK Basic",
    shortDescription:
      "Хлопковые тренировочные носки с махровой стелькой, комплект из трёх пар.",
    description:
      "Классические низкие носки с усиленной пяткой, махровой стелькой и манжетой-резинкой. В комплекте три пары: белая, серая и чёрная.",
    specs: [
      { label: "Состав", value: "80% хлопок, 18% полиэстер, 2% эластан" },
      { label: "В комплекте", value: "3 пары" },
    ],
    categoryId: "cat-apparel",
    priceRub: 690,
    oldPriceRub: null,
    sizes: ["35-38", "39-42", "43-46"],
    colors: [{ name: "Микс", hex: "#9ca3af" }],
    images: [
      { url: img("photo-1586350977771-2a1eaa3a0d59"), alt: "Носки" },
      { url: img("photo-1586350977771-2a1eaa3a0d59"), alt: "Носки 2" },
    ],
    rating: 4.6,
    reviewsCount: 147,
    badges: [],
    relatedIds: ["p7", "p1"],
    tags: ["базовое"],
  },
  {
    id: "p12",
    sku: "SSK-APR-008",
    slug: "lastoviki-dlya-velosipeda",
    name: "Велошорты с памперсом",
    brand: "SSK Pro",
    shortDescription:
      "Компрессионные велошорты с защитной вставкой для длительных поездок.",
    description:
      "Велошорты из компрессионной ткани со съёмной гелевой вставкой. Плоские швы, светоотражающие элементы на задней части. Для велосекции клуба и внекампусных покатушек.",
    specs: [
      { label: "Состав", value: "78% нейлон, 22% эластан" },
      { label: "Вставка", value: "Гелевая, съёмная" },
      { label: "Светоотражатели", value: "Есть" },
    ],
    categoryId: "cat-apparel",
    priceRub: 2490,
    oldPriceRub: null,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Чёрный", hex: "#111111" }],
    images: [
      { url: img("photo-1594381898411-846e7d193883"), alt: "Велошорты" },
      { url: img("photo-1591195853828-11db59a44f6b"), alt: "Велошорты — деталь" },
    ],
    rating: 4.4,
    reviewsCount: 21,
    badges: ["NEW"],
    relatedIds: ["p3", "p5"],
    tags: ["велоспорт"],
  },
  {
    id: "p13",
    sku: "SSK-INV-030",
    slug: "grif-olimpijskij-20kg",
    name: "Гриф олимпийский 20 кг",
    brand: "Iron Forge",
    shortDescription:
      "Хромированный гриф 20 кг, посадка 50 мм, нагрузка до 450 кг.",
    description:
      "Олимпийский гриф для пауэрлифтинга и тяжёлой атлетики. Длина 220 см, посадка 50 мм, хромированное покрытие, бронзовые втулки, рифление medium knurl.",
    specs: [
      { label: "Вес", value: "20 кг" },
      { label: "Длина", value: "220 см" },
      { label: "Посадка", value: "50 мм" },
      { label: "Максимальная нагрузка", value: "450 кг" },
      { label: "Рифление", value: "Medium knurl" },
    ],
    categoryId: "cat-inventory",
    priceRub: 8900,
    oldPriceRub: null,
    sizes: ["220 см"],
    colors: [{ name: "Хром", hex: "#c0c0c0" }],
    images: [
      { url: img("photo-1534438327276-14e5300c3a48"), alt: "Гриф" },
      { url: img("photo-1583454110551-21f2fa2afe61"), alt: "Гриф — деталь" },
    ],
    rating: 4.9,
    reviewsCount: 18,
    badges: ["LIMITED"],
    relatedIds: ["p14", "p15", "p16"],
    tags: ["силовой", "пауэрлифтинг"],
  },
  {
    id: "p14",
    sku: "SSK-INV-031",
    slug: "disk-blin-20kg",
    name: "Диск-блин 20 кг",
    brand: "Iron Forge",
    shortDescription:
      "Обрезиненный диск 20 кг, отверстие 50 мм, цветовая маркировка.",
    description:
      "Обрезиненный тренировочный диск с металлической втулкой. Маркировка массы по цвету. Пара приобретается отдельно.",
    specs: [
      { label: "Вес", value: "20 кг × 1 шт." },
      { label: "Отверстие", value: "50 мм" },
      { label: "Покрытие", value: "Резина" },
    ],
    categoryId: "cat-inventory",
    priceRub: 3200,
    oldPriceRub: null,
    sizes: ["20 кг × 1"],
    colors: [{ name: "Чёрный", hex: "#111111" }],
    images: [
      { url: img("photo-1637666067013-f70d8b7a4a44"), alt: "Диск" },
      { url: img("photo-1574680178050-55c6a6a96e0a"), alt: "Диск — деталь" },
    ],
    rating: 4.7,
    reviewsCount: 11,
    badges: [],
    relatedIds: ["p13"],
    tags: ["силовой"],
  },
  {
    id: "p15",
    sku: "SSK-INV-032",
    slug: "ganteli-razbornye-20kg",
    name: "Гантели разборные до 20 кг (пара)",
    brand: "Iron Forge",
    shortDescription:
      "Набор разборных гантелей со сменными блинами 2×20 кг.",
    description:
      "Разборные гантели с хромированными грифами и обрезиненными блинами. В комплекте: 2 грифа, 4 замка, блины 2×1,25 кг, 2×2,5 кг, 2×5 кг, 2×7,5 кг. Максимальная нагрузка каждой гантели — 20 кг.",
    specs: [
      { label: "Макс. нагрузка", value: "20 кг × 2" },
      { label: "В комплекте", value: "2 грифа + блины + замки" },
    ],
    categoryId: "cat-inventory",
    priceRub: 12900,
    oldPriceRub: 14900,
    sizes: ["до 20 кг"],
    colors: [{ name: "Чёрный / хром", hex: "#1f2937" }],
    images: [
      { url: img("photo-1571019613454-1cb2f99b2d8b"), alt: "Гантели" },
      { url: img("photo-1581009146145-b5ef050c2e1e"), alt: "Гантели — деталь" },
    ],
    rating: 4.8,
    reviewsCount: 76,
    badges: ["SALE"],
    relatedIds: ["p13", "p16"],
    tags: ["силовой"],
  },
  {
    id: "p16",
    sku: "SSK-INV-033",
    slug: "girya-16kg",
    name: "Гиря 16 кг",
    brand: "Iron Forge",
    shortDescription:
      "Чугунная гиря для функциональных тренировок, 16 кг, плоское дно.",
    description:
      "Классическая чугунная гиря 16 кг с порошковым покрытием. Широкая ручка позволяет выполнять двуручные махи, плоское дно устойчиво при жимах.",
    specs: [
      { label: "Вес", value: "16 кг" },
      { label: "Ручка", value: "38 мм" },
      { label: "Покрытие", value: "Порошковое" },
    ],
    categoryId: "cat-inventory",
    priceRub: 4490,
    oldPriceRub: null,
    sizes: ["16 кг"],
    colors: [{ name: "Чёрный", hex: "#111111" }],
    images: [
      { url: img("photo-1599058945522-28d584b6f0ff"), alt: "Гиря" },
      { url: img("photo-1549060279-7e168fcee0c2"), alt: "Гиря — деталь" },
    ],
    rating: 4.9,
    reviewsCount: 52,
    badges: [],
    relatedIds: ["p15", "p22"],
    tags: ["функциональный"],
  },
  {
    id: "p17",
    sku: "SSK-INV-040",
    slug: "myach-futbolnyj-5",
    name: "Мяч футбольный, размер 5",
    brand: "SSK Game",
    shortDescription:
      "Матчевый мяч размера 5, 32 панели, машинная сшивка.",
    description:
      "Футбольный мяч размера 5 для тренировок и любительских матчей. 32-панельная конструкция, ТПУ-покрытие, латексная камера. Подходит для зала и открытых площадок.",
    specs: [
      { label: "Размер", value: "5" },
      { label: "Панелей", value: "32" },
      { label: "Покрытие", value: "TPU" },
    ],
    categoryId: "cat-inventory",
    priceRub: 3490,
    oldPriceRub: null,
    sizes: ["5"],
    colors: [{ name: "Бело-чёрный", hex: "#ffffff" }],
    images: [
      { url: img("photo-1614632537190-23e4146777db"), alt: "Мяч футбольный" },
      { url: img("photo-1579952363873-27f3bade9f55"), alt: "Мяч — деталь" },
    ],
    rating: 4.7,
    reviewsCount: 94,
    badges: [],
    relatedIds: ["p18", "p9"],
    tags: ["футбол"],
  },
  {
    id: "p18",
    sku: "SSK-INV-041",
    slug: "myach-basketbolnyj-7",
    name: "Мяч баскетбольный, размер 7",
    brand: "SSK Game",
    shortDescription:
      "Индор/аутдор баскетбольный мяч, композитная кожа.",
    description:
      "Матчевый баскетбольный мяч размера 7. Композитная кожа с глубокими каналами, подходит для паркета и открытых площадок. Рекомендуется сезонное накачивание.",
    specs: [
      { label: "Размер", value: "7" },
      { label: "Покрытие", value: "Композитная кожа" },
      { label: "Индор / аутдор", value: "Оба" },
    ],
    categoryId: "cat-inventory",
    priceRub: 2990,
    oldPriceRub: null,
    sizes: ["7"],
    colors: [{ name: "Оранжевый", hex: "#f97316" }],
    images: [
      { url: img("photo-1546519638-68e109498ffc"), alt: "Мяч баскетбольный" },
      { url: img("photo-1577471488278-16eec37ffcc2"), alt: "Мяч — деталь" },
    ],
    rating: 4.6,
    reviewsCount: 68,
    badges: [],
    relatedIds: ["p17", "p9"],
    tags: ["баскетбол"],
  },
  {
    id: "p19",
    sku: "SSK-ACC-021",
    slug: "shejker-600ml",
    name: "Шейкер спортивный 600 мл",
    brand: "SSK Basic",
    shortDescription:
      "Шейкер с пружиной-миксером, герметичная крышка.",
    description:
      "Классический спортивный шейкер 600 мл со встроенной металлической пружиной для размешивания протеина и изотоника. Герметичная крышка с откидным клапаном.",
    specs: [
      { label: "Объём", value: "600 мл" },
      { label: "Материал", value: "PP, без BPA" },
    ],
    categoryId: "cat-accessories",
    priceRub: 490,
    oldPriceRub: null,
    sizes: ["600 мл"],
    colors: [
      { name: "Чёрный", hex: "#111111" },
      { name: "Синий", hex: "#2563eb" },
    ],
    images: [
      { url: img("photo-1579758629938-03607ccdbaba"), alt: "Шейкер" },
      { url: img("photo-1605296867304-46d5465a13f1"), alt: "Шейкер — деталь" },
    ],
    rating: 4.3,
    reviewsCount: 211,
    badges: [],
    relatedIds: ["p10", "p25"],
    tags: ["питание"],
  },
  {
    id: "p20",
    sku: "SSK-ACC-022",
    slug: "sumka-sportivnaya-40l",
    name: "Сумка спортивная 40 л",
    brand: "SSK Pro",
    shortDescription:
      "Дорожная спортивная сумка с отделением для обуви и плечевым ремнём.",
    description:
      "Прочная спортивная сумка объёмом 40 литров. Отдельное вентилируемое отделение для обуви, внутренний карман на молнии, мягкий съёмный плечевой ремень. Подходит для выездных соревнований и тренировок.",
    specs: [
      { label: "Объём", value: "40 л" },
      { label: "Материал", value: "Полиэстер 600D" },
      { label: "Отделение для обуви", value: "Есть" },
    ],
    categoryId: "cat-accessories",
    priceRub: 2490,
    oldPriceRub: null,
    sizes: ["40 л"],
    colors: [
      { name: "Чёрный", hex: "#111111" },
      { name: "Тёмно-синий", hex: "#1e3a8a" },
    ],
    images: [
      { url: img("photo-1547949003-9792a18a2601"), alt: "Сумка" },
      { url: img("photo-1553062407-98eeb64c6a62"), alt: "Сумка — деталь" },
    ],
    rating: 4.7,
    reviewsCount: 102,
    badges: ["HIT"],
    relatedIds: ["p21", "p10"],
    tags: ["выезд"],
  },
  {
    id: "p21",
    sku: "SSK-ACC-023",
    slug: "ryukzak-trenirovochnyj-25l",
    name: "Рюкзак тренировочный 25 л",
    brand: "SSK Pro",
    shortDescription:
      "Городской рюкзак для зала: отделение для ноутбука и мокрых вещей.",
    description:
      "Универсальный рюкзак 25 литров с отделением для ноутбука 15\", карманом для мокрых вещей и органайзером. Ремни из эргономичной пены, грудной и поясной стропы.",
    specs: [
      { label: "Объём", value: "25 л" },
      { label: "Ноутбук", value: "до 15\"" },
      { label: "Wet-карман", value: "Есть" },
    ],
    categoryId: "cat-accessories",
    priceRub: 3290,
    oldPriceRub: null,
    sizes: ["25 л"],
    colors: [{ name: "Тёмно-серый", hex: "#374151" }],
    images: [
      { url: img("photo-1553062407-98eeb64c6a62"), alt: "Рюкзак" },
      { url: img("photo-1547949003-9792a18a2601"), alt: "Рюкзак — деталь" },
    ],
    rating: 4.8,
    reviewsCount: 64,
    badges: ["NEW"],
    relatedIds: ["p20", "p10"],
    tags: ["город"],
  },
  {
    id: "p22",
    sku: "SSK-INV-050",
    slug: "kovrik-dlya-jogi",
    name: "Коврик для йоги и функциональных тренировок",
    brand: "SSK Basic",
    shortDescription:
      "Коврик 183×61 см, толщина 6 мм, антискользящее покрытие.",
    description:
      "Коврик из вспененного TPE для йоги и функциональных тренировок. Двусторонний рельеф: гладкая сторона для асан, рифлёная — для упора. В комплекте — эластичный ремень для переноски.",
    specs: [
      { label: "Размер", value: "183 × 61 см" },
      { label: "Толщина", value: "6 мм" },
      { label: "Материал", value: "TPE" },
    ],
    categoryId: "cat-inventory",
    priceRub: 1290,
    oldPriceRub: null,
    sizes: ["183×61 см"],
    colors: [
      { name: "Тёмно-синий", hex: "#1e3a8a" },
      { name: "Серый", hex: "#6b7280" },
    ],
    images: [
      { url: img("photo-1592432678016-e910b452f9a2"), alt: "Коврик" },
      { url: img("photo-1545205597-3d9d02c29597"), alt: "Коврик — деталь" },
    ],
    rating: 4.5,
    reviewsCount: 88,
    badges: [],
    relatedIds: ["p23", "p16"],
    tags: ["йога", "функциональный"],
  },
  {
    id: "p23",
    sku: "SSK-INV-051",
    slug: "jekspander-lenta-komplekt",
    name: "Эспандер-лента, комплект 5 нагрузок",
    brand: "SSK Pro",
    shortDescription:
      "Комплект тканевых эспандеров на 5 уровней сопротивления.",
    description:
      "Пять эспандеров-лент с разным сопротивлением (от 5 до 30 кг), тканевое покрытие. В комплекте тканевый мешок для хранения. Подходят для reha, разминки и функциональных блоков.",
    specs: [
      { label: "Комплект", value: "5 шт." },
      { label: "Сопротивление", value: "5, 10, 15, 20, 30 кг" },
    ],
    categoryId: "cat-inventory",
    priceRub: 1490,
    oldPriceRub: null,
    sizes: ["комплект"],
    colors: [{ name: "Микс цветов", hex: "#9ca3af" }],
    images: [
      { url: img("photo-1599901860904-17e6ed7083a0"), alt: "Эспандеры" },
      { url: img("photo-1518611012118-696072aa579a"), alt: "Эспандер — деталь" },
    ],
    rating: 4.6,
    reviewsCount: 134,
    badges: ["HIT"],
    relatedIds: ["p22", "p24"],
    tags: ["функциональный"],
  },
  {
    id: "p24",
    sku: "SSK-INV-052",
    slug: "skakalka-speed-rope",
    name: "Скакалка Speed Rope с подшипниками",
    brand: "SSK Pro",
    shortDescription:
      "Стальной трос, регулировка длины, подшипники ручек.",
    description:
      "Скоростная скакалка с тонким стальным тросом в PVC-оплётке и подшипниковыми ручками. Регулировка длины под рост. Для кардио, разминки и кроссфита.",
    specs: [
      { label: "Длина", value: "до 3,0 м" },
      { label: "Трос", value: "Сталь, 2,4 мм" },
    ],
    categoryId: "cat-inventory",
    priceRub: 1290,
    oldPriceRub: null,
    sizes: ["3,0 м"],
    colors: [{ name: "Чёрный", hex: "#111111" }],
    images: [
      { url: img("photo-1593032465175-481ac7f401f0"), alt: "Скакалка" },
      { url: img("photo-1518611012118-696072aa579a"), alt: "Скакалка — деталь" },
    ],
    rating: 4.7,
    reviewsCount: 87,
    badges: [],
    relatedIds: ["p22", "p23"],
    tags: ["кардио"],
  },
  {
    id: "p25",
    sku: "SSK-NUT-060",
    slug: "izotonik-500ml",
    name: "Изотоник «Клубный старт», 500 мл",
    brand: "SSK Nutrition",
    shortDescription:
      "Готовый к употреблению изотоник с электролитами, вкус цитрус.",
    description:
      "Готовый напиток для восстановления водно-солевого баланса на тренировках. Содержит натрий, калий, магний и витамин B6. Без сахара, с натуральным подсластителем.",
    specs: [
      { label: "Объём", value: "500 мл" },
      { label: "Вкус", value: "Цитрус" },
      { label: "Без сахара", value: "Да" },
    ],
    categoryId: "cat-nutrition",
    priceRub: 149,
    oldPriceRub: null,
    sizes: ["500 мл"],
    colors: [{ name: "Жёлтый", hex: "#facc15" }],
    images: [
      { url: img("photo-1622543925917-763c34d1a86e"), alt: "Изотоник" },
      { url: img("photo-1602143407151-7111542de6e8"), alt: "Бутылка" },
    ],
    rating: 4.4,
    reviewsCount: 41,
    badges: [],
    relatedIds: ["p10", "p19", "p26"],
    tags: ["гидрация"],
  },
  {
    id: "p26",
    sku: "SSK-NUT-061",
    slug: "energobatonchik-40g",
    name: "Энергобатончик орех-шоколад, 40 г",
    brand: "SSK Nutrition",
    shortDescription:
      "Батончик с орехами и тёмным шоколадом, без добавленного сахара.",
    description:
      "Питательный перекус перед тренировкой или на соревнованиях. Смесь миндаля, фундука, фиников и тёмного шоколада 70%.",
    specs: [
      { label: "Вес", value: "40 г" },
      { label: "Калорийность", value: "190 ккал" },
    ],
    categoryId: "cat-nutrition",
    priceRub: 120,
    oldPriceRub: null,
    sizes: ["40 г"],
    colors: [{ name: "Коричневый", hex: "#78350f" }],
    images: [
      { url: img("photo-1599599810694-57a2ca8276a8"), alt: "Батончик" },
      { url: img("photo-1606313564200-e75d5e30476c"), alt: "Батончик — вид" },
    ],
    rating: 4.5,
    reviewsCount: 73,
    badges: [],
    relatedIds: ["p25"],
    tags: ["перекус"],
  },
];

// ────────────────────────────────────────────────────────────────────
// Stock
// ────────────────────────────────────────────────────────────────────
const STOCK_OVERRIDES: Record<string, number> = {
  p13: 4,
  p15: 6,
  p12: 2,
  p5: 8,
};

export const stock: StockItem[] = products.map((p) => ({
  sku: p.sku,
  productId: p.id,
  quantity: STOCK_OVERRIDES[p.id] ?? 20 + ((p.id.charCodeAt(1) * 7) % 60),
  warehouse: "Склад ССК, главный корпус (спортблок, цоколь)",
}));

// ────────────────────────────────────────────────────────────────────
// Orders — demo set with full timeline
// ────────────────────────────────────────────────────────────────────
export const orders: Order[] = [
  {
    orderNumber: "SSK-2026-1042",
    status: "ready",
    statusLabel: "Готов к выдаче",
    statusDetail:
      "Заказ собран и ожидает вас в пункте выдачи. Срок хранения — 7 календарных дней.",
    pickupPoint: "Стойка ССК, спортблок (вт–пт 12:00–19:00)",
    items: [
      {
        name: "Футболка тренировочная ССК, белая",
        sku: "SSK-APR-001",
        imageUrl: img("photo-1521572163474-6864f9cf17ab", 200, 200),
        qty: 1,
        priceRub: 1890,
        size: "M",
      },
      {
        name: "Бутылка спортивная 750 мл",
        sku: "SSK-ACC-020",
        imageUrl: img("photo-1602143407151-7111542de6e8", 200, 200),
        qty: 1,
        priceRub: 590,
        size: "750 мл",
      },
    ],
    totalRub: 2480,
    customerName: "А. Иванов",
    timeline: [
      { date: "2026-03-30T10:00:00.000Z", status: "Оформлен", detail: "Заказ оформлен на сайте" },
      { date: "2026-03-30T10:05:00.000Z", status: "Оплачен", detail: "Оплата картой прошла успешно" },
      { date: "2026-04-01T14:20:00.000Z", status: "В обработке", detail: "Комплектация на складе" },
      { date: "2026-04-02T10:15:00.000Z", status: "Готов к выдаче", detail: "Заказ ожидает в пункте выдачи" },
    ],
    createdAt: "2026-03-30T10:00:00.000Z",
    updatedAt: "2026-04-02T10:15:00.000Z",
  },
  {
    orderNumber: "SSK-2026-1043",
    status: "processing",
    statusLabel: "В обработке",
    statusDetail:
      "Оплата подтверждена, комплектация на складе. Ожидаемая готовность: 1–2 рабочих дня.",
    pickupPoint: "Стойка ССК, спортблок (вт–пт 12:00–19:00)",
    items: [
      {
        name: "Мяч футбольный, размер 5",
        sku: "SSK-INV-040",
        imageUrl: img("photo-1614632537190-23e4146777db", 200, 200),
        qty: 1,
        priceRub: 3490,
        size: "5",
      },
    ],
    totalRub: 3490,
    customerName: "Д. Петров",
    timeline: [
      { date: "2026-04-02T16:40:00.000Z", status: "Оформлен", detail: "Заказ оформлен на сайте" },
      { date: "2026-04-02T16:45:00.000Z", status: "Оплачен", detail: "Оплата прошла" },
      { date: "2026-04-03T14:00:00.000Z", status: "В обработке", detail: "Передан на склад" },
    ],
    createdAt: "2026-04-02T16:40:00.000Z",
    updatedAt: "2026-04-03T14:00:00.000Z",
  },
  {
    orderNumber: "SSK-2026-1044",
    status: "completed",
    statusLabel: "Выдан",
    statusDetail: "Заказ получен клиентом 11 апреля 2026 в 14:22.",
    pickupPoint: "Стойка ССК, спортблок",
    items: [
      {
        name: "Худи клубная ССК",
        sku: "SSK-APR-004",
        imageUrl: img("photo-1556821840-3a63f95609a7", 200, 200),
        qty: 1,
        priceRub: 3990,
        size: "L",
      },
      {
        name: "Кепка клубная",
        sku: "SSK-APR-006",
        imageUrl: img("photo-1588850561407-ed78c282e89b", 200, 200),
        qty: 1,
        priceRub: 1290,
        size: "универсал",
      },
    ],
    totalRub: 5280,
    customerName: "М. Соколова",
    timeline: [
      { date: "2026-04-08T12:00:00.000Z", status: "Оформлен", detail: "Заказ оформлен" },
      { date: "2026-04-08T12:03:00.000Z", status: "Оплачен", detail: "Оплата картой" },
      { date: "2026-04-09T11:30:00.000Z", status: "В обработке", detail: "Комплектация" },
      { date: "2026-04-10T09:45:00.000Z", status: "Готов к выдаче", detail: "Ожидает клиента" },
      { date: "2026-04-11T14:22:00.000Z", status: "Выдан", detail: "Заказ получен" },
    ],
    createdAt: "2026-04-08T12:00:00.000Z",
    updatedAt: "2026-04-11T14:22:00.000Z",
  },
  {
    orderNumber: "SSK-2026-1045",
    status: "created",
    statusLabel: "Оформлен",
    statusDetail: "Ожидает подтверждения оплаты.",
    pickupPoint: "Стойка ССК, спортблок",
    items: [
      {
        name: "Кроссовки универсальные Run 2.0",
        sku: "SSK-FTW-010",
        imageUrl: img("photo-1542291026-7eec264c27ff", 200, 200),
        qty: 1,
        priceRub: 5890,
        size: "42",
      },
    ],
    totalRub: 5890,
    customerName: "И. Ковалёв",
    timeline: [
      { date: "2026-04-16T17:20:00.000Z", status: "Оформлен", detail: "Заказ оформлен" },
    ],
    createdAt: "2026-04-16T17:20:00.000Z",
    updatedAt: "2026-04-16T17:20:00.000Z",
  },
];

// ────────────────────────────────────────────────────────────────────
// Reviews — per product
// ────────────────────────────────────────────────────────────────────
export const reviews: Record<string, Review[]> = {
  p1: [
    {
      id: "r-p1-1",
      author: "Алексей К.",
      authorInitials: "АК",
      rating: 5,
      date: "2026-04-02",
      title: "Комфортная, дышит",
      body: "Взял для тренировок по волейболу. Не липнет к телу, на игре чувствуется вентиляция. Размерная сетка честная.",
      verified: true,
    },
    {
      id: "r-p1-2",
      author: "Мария С.",
      authorInitials: "МС",
      rating: 5,
      date: "2026-03-28",
      title: "Хорошая ткань, качественная печать",
      body: "После шести стирок логотип не потрескался. Рекомендую.",
      verified: true,
    },
    {
      id: "r-p1-3",
      author: "Роман Д.",
      authorInitials: "РД",
      rating: 4,
      date: "2026-03-14",
      title: "Размер в размер",
      body: "Заказывал L при росте 186 и 82 кг — сидит идеально. Один балл снимаю за упаковку, пришла слегка мятой.",
      verified: false,
    },
  ],
  p4: [
    {
      id: "r-p4-1",
      author: "Иван Р.",
      authorInitials: "ИР",
      rating: 5,
      date: "2026-04-05",
      title: "Тёплая и не мешковатая",
      body: "Наконец-то клубная худи, которая не выглядит как мешок. Карман кенгуру глубокий.",
      verified: true,
    },
    {
      id: "r-p4-2",
      author: "Ольга В.",
      authorInitials: "ОВ",
      rating: 5,
      date: "2026-04-01",
      title: "Качество вышивки на высоте",
      body: "Логотип вышит очень аккуратно. Ношу и в зал, и в университет.",
      verified: true,
    },
  ],
  p7: [
    {
      id: "r-p7-1",
      author: "Денис М.",
      authorInitials: "ДМ",
      rating: 5,
      date: "2026-04-10",
      title: "Отличные для зала",
      body: "Лёгкие, дышащие, амортизация приятная. Бегал 5 км на дорожке — ноги не устали.",
      verified: true,
    },
    {
      id: "r-p7-2",
      author: "Наталья С.",
      authorInitials: "НС",
      rating: 4,
      date: "2026-04-08",
      title: "Хороший вариант до 6 тыс.",
      body: "В своём ценовом сегменте — очень достойно. Подошва немного скользит на мокром полу.",
      verified: true,
    },
  ],
  p10: [
    {
      id: "r-p10-1",
      author: "Павел Н.",
      authorInitials: "ПН",
      rating: 5,
      date: "2026-04-11",
      title: "Удобный клапан",
      body: "Не протекает в сумке. Пью на велосипеде — одной рукой легко открывается.",
      verified: true,
    },
    {
      id: "r-p10-2",
      author: "Софья Г.",
      authorInitials: "СГ",
      rating: 4,
      date: "2026-04-09",
      title: "Всё ок, но царапается",
      body: "Пластик лёгкий, через месяц появились мелкие царапины. На функционал не влияет.",
      verified: false,
    },
  ],
  p13: [
    {
      id: "r-p13-1",
      author: "Андрей К.",
      authorInitials: "АК",
      rating: 5,
      date: "2026-03-20",
      title: "Качество на уровне",
      body: "Рифление отличное, втулки крутятся плавно. Брал для тренажёрного зала клуба — нареканий нет.",
      verified: true,
    },
  ],
  p15: [
    {
      id: "r-p15-1",
      author: "Егор П.",
      authorInitials: "ЕП",
      rating: 5,
      date: "2026-04-06",
      title: "Идеальный старт в силовой",
      body: "Разборный формат экономит место. Блины с резиновым покрытием — пол не царапает.",
      verified: true,
    },
  ],
};

// ────────────────────────────────────────────────────────────────────
// Knowledge base
// ────────────────────────────────────────────────────────────────────
export const knowledge: KnowledgeEntry[] = [
  {
    id: "kb-delivery",
    title: "Доставка и самовывоз",
    topic: "delivery",
    anchor: "dostavka",
    body:
      "Основной способ получения заказов — самовывоз в пункте выдачи Студенческого спортивного клуба (спортблок главного корпуса Финансового университета, вт–пт 12:00–19:00). Курьерская доставка по кампусу возможна для крупногабаритных заказов по предварительному согласованию с администратором. Перед визитом проверьте статус заказа через Telegram-бот или на странице «Статус заказа». Срок бесплатного хранения — 7 календарных дней.",
  },
  {
    id: "kb-returns",
    title: "Возврат и обмен",
    topic: "returns",
    anchor: "vozvrat",
    body:
      "Товары надлежащего качества можно вернуть в течение 14 дней с момента получения при условии сохранности ярлыков, упаковки и товарного вида. Исключения: продукция с индивидуальной вышивкой и товары категории «Питание». Возврат оформляется по заявлению на e-mail магазина или через Telegram-бот. Обмен размера возможен при наличии позиции на складе; на время обмена резервируется новая единица.",
  },
  {
    id: "kb-payment",
    title: "Оплата",
    topic: "payment",
    anchor: "oplata",
    body:
      "Оплата осуществляется банковской картой онлайн при оформлении заказа. Для юридических лиц предусмотрена предоплата по реквизитам на основании счёта. Электронный чек направляется на e-mail, указанный при оформлении. Магазин не хранит данные банковских карт: платежи обрабатывает сертифицированный провайдер.",
  },
  {
    id: "kb-warranty",
    title: "Гарантия и сервис",
    topic: "warranty",
    anchor: "garantiya",
    body:
      "На все товары действует гарантия производителя (как правило, 12 месяцев). Для инвентаря категории «Силовой зал» гарантия 24 месяца при соблюдении регламента эксплуатации. В случае заводского брака оформляется экспертиза и замена/возврат средств в течение 10 рабочих дней.",
  },
  {
    id: "kb-general",
    title: "Контакты поддержки",
    topic: "general",
    anchor: "kontakty",
    body:
      "По вопросам каталога, наличия, статуса заказа обращайтесь в Telegram-бот магазина (реагирует мгновенно) или по e-mail shop@ssk.finuniversity.ru. Претензии и кейсы, требующие документального оформления, эскалируются оператору с сохранением переписки.",
  },
  {
    id: "kb-size-guide",
    title: "Размерная сетка",
    topic: "size",
    anchor: "razmery",
    body:
      "Размерная сетка одежды соответствует типовой спортивной: XS (42), S (44), M (46–48), L (50), XL (52), XXL (54). Обувь маркируется в EU. Для уточнения пришлите рост, вес и обхват груди — подберём размер в Telegram-боте.",
  },
];

// ────────────────────────────────────────────────────────────────────
// Home banners (carousel)
// ────────────────────────────────────────────────────────────────────
export const banners: Banner[] = [
  {
    id: "b1",
    title: "Сезон 2026 — новая клубная коллекция",
    subtitle:
      "Тренировочные худи, олимпийки и кепки с обновлённым логотипом клуба",
    ctaLabel: "Смотреть коллекцию",
    ctaHref: "/catalog?category=odezhda",
    imageUrl: img("photo-1556906781-9a412961c28c", 1600, 700),
    accentColor: "#1e3a8a",
  },
  {
    id: "b2",
    title: "Скидки на силовой инвентарь",
    subtitle:
      "Гантели, грифы, диски — до 15% ниже сезонной цены",
    ctaLabel: "К предложениям",
    ctaHref: "/catalog?category=inventar",
    imageUrl: img("photo-1534438327276-14e5300c3a48", 1600, 700),
    accentColor: "#0f172a",
  },
  {
    id: "b3",
    title: "Готовимся к Спартакиаде",
    subtitle:
      "Матчевые мячи, форма и аксессуары для выездных стартов",
    ctaLabel: "Что берут сборные",
    ctaHref: "/catalog?q=мяч",
    imageUrl: img("photo-1579952363873-27f3bade9f55", 1600, 700),
    accentColor: "#059669",
  },
];

// ────────────────────────────────────────────────────────────────────
// Testimonials (for landing)
// ────────────────────────────────────────────────────────────────────
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    author: "Анна Воронина",
    role: "Капитан волейбольной команды ССК",
    avatarUrl: img("photo-1494790108377-be9c29b29330", 200, 200),
    body:
      "Заказываем форму для сборной уже второй сезон. Размерная сетка точная, вышивка выдерживает сезон интенсивных тренировок. Поддержка в Telegram отвечает почти мгновенно — очень удобно на выездных турах.",
    rating: 5,
  },
  {
    id: "t2",
    author: "Кирилл Афанасьев",
    role: "Тренер силового зала",
    avatarUrl: img("photo-1472099645785-5658abf4ff4e", 200, 200),
    body:
      "Беру инвентарь для персональных тренировок со студентами. Хороший подбор по бюджету, быстрый самовывоз в спортблоке. Разборные гантели — лучшее решение для компактной домашней зоны.",
    rating: 5,
  },
  {
    id: "t3",
    author: "Мария Соколова",
    role: "Студентка 3 курса, секция бега",
    avatarUrl: img("photo-1438761681033-6461ffad8d80", 200, 200),
    body:
      "Через бота в Telegram проверяла наличие перед полумарафоном — буквально за минуту получила размер и сроки выдачи. Никаких «ждите ответа администратора» до следующего дня.",
    rating: 5,
  },
];
