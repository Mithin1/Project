export const site = {
  name: "Udupi Gardenia",
  phone: "+91 82175 16279",
  phoneRaw: "918217516279",
  short: "JP Nagar 8th Phase",
  addressShort: "JP Nagar 8th Phase, Bengaluru 560083",
  address:
    "50, Uttarahalli Hobli, Gottigere Main Road, Near Royal County, Jambusawari Dinne, Royal County, JP Nagar 8th Phase, Bengaluru, Karnataka 560083",
  maps: "https://maps.app.goo.gl/afaA1Bek1CSvyT2eA?g_st=ac",
  reviewUrl:
    "https://www.google.com/maps/search/?api=1&query=Udupi%20Gardenia%2C%20JP%20Nagar%208th%20Phase%2C%20Bengaluru",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=50%2C%20Uttarahalli%20Hobli%2C%20Gottigere%20Main%20Road%2C%20Near%20Royal%20County%2C%20Jambusawari%20Dinne%2C%20Royal%20County%2C%20JP%20Nagar%208th%20Phase%2C%20Bengaluru%2C%20Karnataka%20560083%2C%20India.",
  mapEmbed:
    "https://maps.google.com/maps?q=Udupi%20Gardenia%2C%20JP%20Nagar%208th%20Phase%2C%20Bengaluru&z=15&output=embed",
  hours: "6:00 AM – 10:30 PM, every day",
  openLabel: "Open daily",
};

export const whatsappLink =
  `https://wa.me/${site.phoneRaw}?text=` +
  encodeURIComponent(
    "Hello Udupi Gardenia! I visited your website and would like to place an order. Please share the details."
  );

export const orderMessage = (message) =>
  `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(message)}`;

export const categories = [
  { slug: "south-indian-breakfast", label: "South Indian Breakfast" },
  { slug: "dosa-specialities", label: "Dosa Specialities" },
  { slug: "traditional-karnataka", label: "Traditional Karnataka" },
  { slug: "meals", label: "Meals" },
  { slug: "north-indian", label: "North Indian" },
  { slug: "chinese", label: "Indo-Chinese" },
  { slug: "beverages", label: "Beverages" },
];

export const dishes = [
  {
    slug: "idly",
    name: "Idly",
    price: 50,
    category: "south-indian-breakfast",
    desc: "Two soft steamed rice cakes with sambar and coconut chutney.",
    img: "/images/idly.webp",
    tag: "Guest favourite",
  },
  {
    slug: "idly-vada",
    name: "Idly Vada",
    price: 60,
    category: "south-indian-breakfast",
    desc: "One idly and one vada — the classic breakfast pair.",
    img: "/images/idly-vada.webp",
    tag: "Guest favourite",
  },
  {
    slug: "bisibele-bath",
    name: "Bisibele Bath",
    price: 80,
    category: "traditional-karnataka",
    desc: "Karnataka one-pot rice with lentils, vegetables and spice.",
    img: "/images/bisibele-bath.webp",
    tag: "Guest favourite",
  },
  {
    slug: "ghee-masala-dosa",
    name: "Ghee Masala Dosa",
    price: 110,
    category: "dosa-specialities",
    desc: "Our signature dosa, ghee-roasted and filled with potato masala.",
    img: "/images/ghee-masala-dosa.webp",
    tag: "Guest favourite",
  },
  {
    slug: "open-butter-masala-dosa",
    name: "Open Butter Masala Dosa",
    price: 130,
    category: "dosa-specialities",
    desc: "Served open-faced with butter, masala and chutney on top.",
    img: "/images/open-butter-masala-dosa.webp",
    tag: "Guest favourite",
  },
  {
    slug: "south-indian-meals",
    name: "South Indian Meals",
    price: 180,
    category: "meals",
    desc: "Rice, sambar, rasam, palya, curd, pickle and papad.",
    img: "/images/south-indian-meals.webp",
    tag: "Guest favourite",
  },
  {
    slug: "paneer-butter-masala",
    name: "Paneer Butter Masala",
    price: 230,
    category: "north-indian",
    desc: "Paneer cubes in a slow-cooked tomato and butter gravy, finished with cream.",
    img: "/images/paneer-butter-masala.webp",
    tag: "House gravy",
  },
  {
    slug: "veg-dum-biryani",
    name: "Veg Dum Biryani",
    price: 190,
    category: "north-indian",
    desc: "Basmati rice layered with vegetables, saffron and fried onion, served with raita.",
    img: "/images/veg-dum-biryani.webp",
    tag: "Served with raita",
  },
  {
    slug: "butter-naan-dal-tadka",
    name: "Butter Naan & Dal Tadka",
    price: 170,
    category: "north-indian",
    desc: "Two butter-brushed naans with yellow dal tempered with cumin and ghee.",
    img: "/images/butter-naan-dal-tadka.webp",
    tag: "Best with naan",
  },
  {
    slug: "gobi-manchurian",
    name: "Gobi Manchurian",
    price: 150,
    category: "chinese",
    desc: "Crisp cauliflower florets tossed in a chilli-garlic sauce with spring onion.",
    img: "/images/gobi-manchurian.webp",
    tag: "Evening favourite",
  },
  {
    slug: "veg-hakka-noodles",
    name: "Veg Hakka Noodles",
    price: 160,
    category: "chinese",
    desc: "Wok-tossed noodles with carrot, capsicum, cabbage and spring onion.",
    img: "/images/veg-hakka-noodles.webp",
    tag: "Wok tossed",
  },
  {
    slug: "veg-fried-rice",
    name: "Veg Fried Rice",
    price: 150,
    category: "chinese",
    desc: "Rice stir-fried with peas, carrot, beans and a light soy glaze.",
    img: "/images/veg-fried-rice.webp",
    tag: "Kids love it",
  },
  {
    slug: "filter-coffee",
    name: "Filter Coffee",
    price: 35,
    category: "beverages",
    desc: "Chicory-blend decoction with hot milk, poured tall and frothy in a davara.",
    img: "/images/filter-coffee.webp",
    tag: "Brewed all day",
  },
  {
    slug: "badam-milk",
    name: "Badam Milk",
    price: 70,
    category: "beverages",
    desc: "Warm almond milk with saffron, cardamom and slivered nuts.",
    img: "/images/badam-milk.webp",
    tag: "Warm & sweet",
  },
  {
    slug: "fresh-lime-soda",
    name: "Fresh Lime Soda",
    price: 60,
    category: "beverages",
    desc: "Fresh lime, chilled soda and mint — sweet, salted or plain.",
    img: "/images/fresh-lime-soda.webp",
    tag: "Fresh & fizzy",
  },
];

export const stats = [
  { icon: "leaf", value: "100%", label: "Pure vegetarian" },
  { icon: "sun", value: "Since 6 AM", label: "Fresh daily" },
  { icon: "calendar", value: "7", label: "Days a week" },
  { icon: "pin", value: "JP Nagar", label: "8th Phase" },
  { icon: "flame", value: "Ghee roasted", label: "To order" },
];

export const story = {
  eyebrow: "Our story",
  title: ["A", "vegetarian", "kitchen", "built", "on", "Udupi", "tradition", "and", "everyday", "warmth."],
  lead:
    "Udupi Gardenia is a welcoming vegetarian restaurant serving traditional South Indian favourites alongside North Indian and Indo-Chinese dishes — for families, students and anyone looking for an honest everyday meal.",
  features: [
    {
      icon: "leaf",
      title: "Traditional vegetarian cooking",
      text: "Pure vegetarian kitchen — no shortcuts, no compromise on the recipes we grew up with.",
    },
    {
      icon: "sun",
      title: "Freshly prepared, all day",
      text: "Batter ground in-house, sambar and chutneys made in small batches through the day.",
    },
    {
      icon: "utensils",
      title: "South Indian specialities",
      text: "Ghee dosas, idly-vada, bisibele bath, akki roti and Karnataka favourites.",
    },
    {
      icon: "users",
      title: "Comfortable family dining",
      text: "Spacious seating for families, students and teams looking for an everyday meal.",
    },
  ],
};

export const combo = {
  eyebrow: "Chef's pick today",
  price: 130,
  title: ["Ghee", "masala", "dosa", "+", "filter", "coffee"],
  text:
    "Our most-loved breakfast pair: a dosa roasted in pure ghee with potato masala, plus a hot davara of filter coffee. Save ₹15 when you order them together, 6 AM to 11 AM.",
  available: "Available 6 AM – 11 AM",
  img: "/images/dosa-and-coffee.webp",
  orderUrl: orderMessage(
    "Hello Udupi Gardenia! I would like to order today's special — Ghee Masala Dosa + Filter Coffee."
  ),
};

export const gallery = [
  { img: "/images/dosa-and-coffee.webp", caption: "Ghee masala dosa, roasted to order" },
  { img: "/images/idly-vada.webp", caption: "Idly and vada with coconut chutney" },
  { img: "/images/south-indian-meals.webp", caption: "Traditional South Indian meals" },
  { img: "/images/coffee-poured.webp", caption: "Filter coffee, poured the old way" },
  { img: "/images/akki-roti.webp", caption: "Akki roti with white butter" },
  { img: "/images/paneer-butter-masala.webp", caption: "Paneer butter masala" },
  { img: "/images/dining.webp", caption: "Our dining room on a busy evening" },
  { img: "/images/ghee-masala-dosa.webp", caption: "The dosa that started it all" },
];

export const storyImages = {
  room: "/images/dining.webp",
  plate: "/images/idly-vada-plate.webp",
};

export const marqueeTop = [
  "Batter ground daily",
  "Ghee roasted to order",
  "Pure vegetarian kitchen",
  "Breakfast from 6 AM",
  "Seven days a week",
  "JP Nagar 8th Phase",
];

export const marqueeBottom = [
  "Fresh batter daily",
  "Ghee roasted to order",
  "Pure vegetarian",
  "Since 6 AM",
  "Seven days a week",
];

export const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const formatPrice = (n) => `₹${n}`;
