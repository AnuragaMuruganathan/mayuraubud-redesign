export const WHATSAPP = "6281231366418";
export const PHONE_DISPLAY = "+62 812 3136 6418";
export const EMAIL = "info@mayuraubud.com";
export const MAPS = "https://maps.app.goo.gl/aC6pLpEB7EMaohWg7";
export const INSTAGRAM = "https://www.instagram.com/mayuraubudretreat";
export const FACEBOOK = "https://www.facebook.com/mayuraubudretreat";
export const ADDRESS = ["Jl. Bangkilesan, Banjar Kawan", "Desa Mas, Ubud, Gianyar", "Bali, Indonesia"];

export const wa = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { id: "stay", label: "Stay" },
  { id: "offers", label: "Offers" },
  { id: "wellness", label: "Wellness" },
  { id: "experiences", label: "Experiences" },
  { id: "dining", label: "Dining" },
  { id: "gallery", label: "Gallery" },
  { id: "journal", label: "Journal" },
  { id: "contact", label: "Contact" },
] as const;

export const ROOMS = [
  {
    key: "deluxe",
    name: "Deluxe Room",
    img: "villa-1",
    size: "40 sqm",
    text: "Natural textures, carved Balinese details and a calm view over the Ubud greenery.",
  },
  {
    key: "suite",
    name: "Suite Room",
    img: "villa-2",
    size: "45 sqm",
    text: "Extra room, more privacy and an unhurried stay in the heart of Ubud.",
  },
] as const;

export const OFFERS = [
  {
    title: "Simply Mayura",
    img: "offer-room-only",
    badge: "Save 50%",
    perks: ["Deluxe or Suite", "Welcome drink", "Wi-Fi", "Ubud shuttle"],
    cta: "Check offer",
    fit: "cover",
  },
  {
    title: "Wake Up in Ubud",
    img: "offer-breakfast",
    badge: "Save 50%",
    perks: ["Deluxe or Suite", "Breakfast included", "Welcome drink", "Ubud shuttle"],
    cta: "Check offer",
    fit: "cover",
  },
  {
    title: "Balinese Living Yoga",
    img: "package-yoga",
    badge: "",
    perks: ["2 nights, Deluxe Room", "Daily breakfast for 2", "Lunch for 2"],
    cta: "Discover package",
    fit: "contain",
  },
] as const;

export const WELLNESS = [
  {
    title: "Yoga",
    script: "Retreat",
    img: "experience-meditation",
    pos: "50% 62%",
    points: ["Guided yoga sessions", "Breathwork and meditation", "Mindful Balinese living"],
  },
  {
    title: "Spa",
    script: "Retreat",
    img: "wellness-spa",
    pos: "50% 45%",
    points: ["Balinese spa ritual", "Botanical body treatment", "Rest and rejuvenation"],
  },
] as const;

export const EXPERIENCES = [
  { title: "Floating Breakfast", img: "experience-floating-breakfast", text: "Breakfast served on the pool, framed by tropical green." },
  { title: "Canang Sari Making", img: "experience-canang", text: "Craft Bali's daily offering and learn its meaning." },
  { title: "Balinese Dance", img: "experience-dance", text: "Story and devotion told through movement." },
  { title: "Village Trekking", img: "experience-trekking", text: "Rice-field paths and everyday village life." },
  { title: "Cycling Ubud", img: "experience-cycling", text: "Quiet corners of Ubud on two wheels." },
] as const;

export const GALLERY = [
  { title: "The Sanctuary", img: "gallery-1", pos: "50% 60%" },
  { title: "Wellness", img: "gallery-2", pos: "60% 50%" },
  { title: "Private Retreats", img: "gallery-3", pos: "50% 55%" },
  { title: "Gastronomy", img: "gallery-4", pos: "50% 60%" },
  { title: "The Spirit of Ubud", img: "gallery-5", pos: "40% 50%" },
] as const;

export const JOURNAL = [
  { title: "Living the Ubud Way", img: "journal-1", text: "The rituals, offerings and quiet rhythms of Bali's cultural heart." },
  { title: "The Art of Stillness", img: "journal-2", text: "How mindful pauses and quiet spaces reshape the way we travel." },
  { title: "Designing with Nature", img: "journal-3", text: "Tropical architecture, natural materials and the Ubud landscape." },
] as const;
