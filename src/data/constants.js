export const WHATSAPP_PHONE = "13054174092";
export const WHATSAPP_MESSAGE = "Hola, quisiera apoyar a The Golden Years Foundation...";
export const CONTACT_EMAIL = "info@thegoldenyearsfoundation.com";
export const CONTACT_PHONE = "786-442-5540";
export const CONTACT_PHONE_LINK = "tel:+17864425540";

export const whatsappInfo = {
  number: WHATSAPP_PHONE,
  message: WHATSAPP_MESSAGE,
  email: "info@thegoldenyearsfoundation.com"
};

export const impactStats = [
  { value: "400–500", label: "Seniors in the pilot building", labelEs: "Adultos mayores en el edificio piloto" },
  { value: "3", label: "Target buildings in the complex", labelEs: "Edificios del complejo" },
  { value: "1,200–1,500", label: "Total potential reach (complex)", labelEs: "Alcance potencial total (complejo)" },
];

export const helpCards = [
  {
    title: "Food Security",
    titleEs: "Seguridad alimentaria",
    desc: "Regular delivery of essential groceries to protect nutrition and stability.",
    descEs: "Entrega regular de alimentos esenciales para proteger la nutrición y la estabilidad.",
    icon: "🍱",
    image: "/images/food.webp",
  },
  {
    title: "Financial Assistance",
    titleEs: "Ayuda monetaria",
    desc: "Financial help with phone bills, FPL electricity, rent and medicines not covered by insurance.",
    descEs: "Ayuda econ\u00f3mica para pagar el tel\u00e9fono, la luz (FPL), la renta y las medicinas que el seguro no cubre.",
    icon: "\ud83d\udcb5",
    emojis: "\ud83d\udcf1 \ud83d\udca1 \ud83c\udfe0",
    image: "/images/ayuda-monetaria.webp",
    bullets: [
      ["Phone, FPL (electricity) and rent payments", "Pagos de tel\u00e9fono, FPL (luz) y renta"],
      ["Medicines not covered by insurance", "Medicinas que el seguro no cubre"],
      ["Every request is reviewed by our team", "Cada solicitud es revisada por nuestro equipo"],
    ],
  },
  {
    title: "Personal Hygiene",
    titleEs: "Higiene personal",
    desc: "Hygiene kits to maintain health, dignity, and daily well-being.",
    descEs: "Kits de higiene para mantener la salud, la dignidad y el bienestar diario.",
    icon: "🧼",
    image: "/images/hygiene_donations.webp",
  },
];

export const supportCards = [
  {
    title: "In-Kind Donations",
    titleEs: "Donaciones en especie",
    desc: "Your contribution fuels food deliveries and hygiene kits.",
    descEs: "Su aporte impulsa las entregas de alimentos y los kits de higiene.",
    icon: "❤️",
    type: "donacion_especie",
    image: "/images/donation.webp"
  },
  {
    title: "Volunteering",
    titleEs: "Voluntariado",
    desc: "Help with deliveries, organization, and companionship. Your time changes lives.",
    descEs: "Ayude con entregas, organización y compañía. Su tiempo cambia vidas.",
    icon: "🤝",
    type: "voluntariado",
    image: "/images/volunteer_white_logo.webp"
  },
  {
    title: "Partnerships",
    titleEs: "Alianzas",
    desc: "Companies and institutions can support with resources, logistics, and matching grants.",
    descEs: "Empresas e instituciones pueden apoyar con recursos, logística y donaciones equivalentes.",
    icon: "🏢",
    type: "alianza",
    image: "/images/volunteer_network_gyf.webp"
  },
];

export const heroCarouselImages = [
  "/images/entregas/hero-entrega-comunidad.webp",
  "/images/hero.webp",
  "/images/events_thanksgiving.webp",
  "/images/events_mothers_day.webp",
  "/images/events_gathering.webp"
];

export const miniImpactStats = [
  { emoji: '🏠', value: '500+', label: 'Seniors Reached', labelEs: 'Adultos mayores atendidos' },
  { emoji: '📦', value: '2,400+', label: 'Deliveries Made', labelEs: 'Entregas realizadas' },
  { emoji: '🏙️', value: '3', label: 'Buildings', labelEs: 'Edificios' },
  { emoji: '💚', value: '100%', label: 'Commitment', labelEs: 'Compromiso' },
];

export const servicePills = [
  { icon: '🍱', label: 'Food Dignity', labelEs: 'Alimentación digna' },
  { icon: '🧼', label: 'Hygiene Kits', labelEs: 'Kits de higiene' },
  { icon: '🎂', label: 'Birthdays & Holidays', labelEs: 'Cumpleaños y festividades' },
  { icon: '📊', label: 'Full Transparency', labelEs: 'Transparencia total' },
];

export const donationAmounts = [1, 5, 10, 15, 25, 50, 100];
