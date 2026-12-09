export type Category = "Naturaleza" | "Aventura" | "Gastronomía" | "Cultura" | "Entretenimiento" | "Alojamiento";

export type Place = {
  id: string;
  name: string;
  location: string;
  category: Category;
  image: string;
  rating: number;
  distance: string;
  price: number;
  duration: string;
  description: string;
  latitude: number;
  longitude: number;
  hours: string;
  featured?: boolean;
  demo?: boolean;
};

export type Offer = {
  id: string;
  title: string;
  place: string;
  discount: string;
  image: string;
  distance: string;
  expires: string;
  terms: string;
};

export const categories: Array<{ name: Category; short: string }> = [
  { name: "Naturaleza", short: "Natural" },
  { name: "Aventura", short: "Rutas" },
  { name: "Gastronomía", short: "Sabores" },
  { name: "Cultura", short: "Arte" },
  { name: "Entretenimiento", short: "Noche" },
  { name: "Alojamiento", short: "Hospeda" },
];

export const places: Place[] = [
  {
    id: "quitsato",
    latitude: -0.0021,
    longitude: -78.4558,
    hours: "Mar–Dom · 09:00–17:00",
    name: "Museo de Sitio Quitsato",
    location: "Calacalí, Pichincha",
    category: "Cultura",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=900&q=85",
    rating: 4.8,
    distance: "18 km",
    price: 8,
    duration: "1 h 30 min",
    description: "Centro de interpretación astronómica y cultural sobre la línea ecuatorial.",
    featured: true,
    demo: true,
  },
  {
    id: "mitad-mundo",
    latitude: -0.0022,
    longitude: -78.4559,
    hours: "Lun–Dom · 09:00–17:00",
    name: "Mitad del Mundo",
    location: "San Antonio de Pichincha",
    category: "Entretenimiento",
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&w=900&q=85",
    rating: 4.7,
    distance: "14 km",
    price: 12,
    duration: "2 h",
    description: "Monumento, museos interactivos y artesanía ecuatoriana en un recorrido familiar.",
    featured: true,
    demo: true,
  },
  {
    id: "pululahua",
    latitude: 0.0302,
    longitude: -78.5004,
    hours: "Lun–Dom · 08:00–17:00",
    name: "Reserva Geobotánica Pululahua",
    location: "Quito Rural",
    category: "Naturaleza",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
    rating: 4.9,
    distance: "21 km",
    price: 5,
    duration: "3 h",
    description: "Senderos volcánicos, miradores y agricultura dentro de una caldera habitada.",
    featured: true,
    demo: true,
  },
  {
    id: "nono",
    latitude: -0.0715,
    longitude: -78.5738,
    hours: "Lun–Dom · 07:00–16:00",
    name: "Sendero de Nono",
    location: "Nono, Pichincha",
    category: "Aventura",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85",
    rating: 4.6,
    distance: "26 km",
    price: 10,
    duration: "4 h",
    description: "Caminata de bosque nublado con avistamiento de aves y miradores naturales.",
    demo: true,
  },
  {
    id: "mindo",
    latitude: -0.0544,
    longitude: -78.7784,
    hours: "Lun–Dom · 09:00–16:30",
    name: "Jardín de Mariposas",
    location: "Mindo, Pichincha",
    category: "Naturaleza",
    image: "https://images.unsplash.com/photo-1549608276-5786777e6587?auto=format&fit=crop&w=900&q=85",
    rating: 4.8,
    distance: "73 km",
    price: 15,
    duration: "5 h",
    description: "Experiencia natural entre mariposas, orquídeas y recintos amazónicos.",
    demo: true,
  },
  {
    id: "mercado",
    latitude: -0.0009,
    longitude: -78.5149,
    hours: "Sáb–Dom · 07:00–15:00",
    name: "Mercado El Arenal",
    location: "Calacalí",
    category: "Gastronomía",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
    rating: 4.5,
    distance: "16 km",
    price: 6,
    duration: "1 h",
    description: "Comida tradicional, dulces artesanales y productos de agricultores locales.",
    demo: true,
  },
];

export const offers: Offer[] = [
  {
    id: "almuerzo",
    title: "20% en almuerzo ecuatoriano",
    place: "Sabores del Ande",
    discount: "-20%",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    distance: "2.4 km",
    expires: "Hoy hasta 18:00",
    terms: "Un cupón por persona. Presentarlo antes de pedir la cuenta.",
  },
  {
    id: "hacienda",
    title: "Noche + desayuno regional",
    place: "Hacienda Calacalí",
    discount: "Desde $42",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
    distance: "16 km",
    expires: "Válido hasta 30 sep",
    terms: "Reserva con 24 horas de anticipación.",
  },
  {
    id: "taller",
    title: "Taller de artesanía local",
    place: "La Casa del Barro",
    discount: "-15%",
    image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=85",
    distance: "8.7 km",
    expires: "Sábados",
    terms: "Incluye materiales y pieza final.",
  },
];
