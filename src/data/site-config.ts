import { AirVent, Droplets, Zap, Paintbrush, Home } from "lucide-react";

export const siteConfig = {
  name: "Professional Home Maintenance Services",
  location: "Dubai",
  phone: "0567006313",
  phoneDisplay: "056 700 6313",
  whatsapp: "971567006313", // International format for WhatsApp link
  whatsappDisplay: "056 700 6313",
  availability: "24/7 Available",
  email: "info@professionalhomemaintenance.com", // Placeholder
  address: "Dubai, United Arab Emirates",
};

export const services = [
  {
    id: "ac-repair",
    title: "AC Repair & Installation",
    description: "Professional cooling solutions, including emergency repairs, gas refilling, and new unit installations.",
    icon: AirVent,
    details: [
      "Emergency AC breakdown repair",
      "Gas charging and leak detection",
      "Filter cleaning and coil deep wash",
      "New AC unit installation",
      "Thermostat replacement and repair"
    ]
  },
  {
    id: "plumbing",
    title: "Plumbing Services",
    description: "Fixing leaks, installing fixtures, and emergency pipe repairs for residential and commercial properties.",
    icon: Droplets,
    details: [
      "Leaking pipe and faucet repair",
      "Water heater installation and repair",
      "Toilet and sink blockage removal",
      "Kitchen and bathroom plumbing",
      "Water pump repair and maintenance"
    ]
  },
  {
    id: "electrical",
    title: "Electrical Work",
    description: "Safe and reliable electrical repairs, wiring, and socket installations by certified technicians.",
    icon: Zap,
    details: [
      "Short circuit fault finding",
      "Light fixture and chandelier installation",
      "Socket and switch replacement",
      "Electrical panel (DB) dressing",
      "Full villa/apartment wiring"
    ]
  },
  {
    id: "painting",
    title: "Painting & Gypsum Work",
    description: "High-quality interior and exterior painting, decorative gypsum designs, and wall repairs.",
    icon: Paintbrush,
    details: [
      "Premium interior and exterior painting",
      "Gypsum ceiling and partition work",
      "Wall crack and moisture repair",
      "Wallpaper installation",
      "Epoxy floor coating"
    ]
  },
  {
    id: "renovation",
    title: "Full Apartment Renovation",
    description: "Complete home makeover services, from flooring to ceiling, tailored to your premium lifestyle.",
    icon: Home,
    details: [
      "Kitchen and bathroom remodeling",
      "Flooring (tiles, parquet, marble) installation",
      "Civil and masonry work",
      "Smart home system integration",
      "End-to-end project management"
    ]
  },
];

export const features = [
  { title: "Fast & Reliable Service", description: "Quick response times for all your home needs." },
  { title: "Experienced Team", description: "Professional technicians with years of expertise." },
  { title: "Affordable Prices", description: "Competitive rates without compromising on quality." },
  { title: "24/7 Emergency Support", description: "We are always available when you need us most." },
];
