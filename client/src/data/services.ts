import { Truck, Car, Store, AlertTriangle, Flag, Square, Triangle, Heart } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  features: string[];
  examples: string[];
  startingPrice?: string;
}

export const services: Service[] = [
  {
    id: "truck-wraps",
    title: "Truck Wraps & Vehicle Wraps",
    shortDescription: "Full or partial wraps that turn your fleet into mobile billboards.",
    fullDescription: "Transform your vehicles into powerful marketing tools with our professional truck and vehicle wraps. Using premium 3M and Avery vinyl, we create stunning designs that protect your paint while advertising your business 24/7.",
    icon: "Truck",
    features: [
      "Full and partial wrap options",
      "Premium 3M & Avery materials",
      "5-7 year durability",
      "Paint protection",
      "Professional installation"
    ],
    examples: ["Box trucks", "Pickup trucks", "Trailers", "Vans", "RVs"],
    startingPrice: "$1,500"
  },
  {
    id: "vehicle-decals",
    title: "Vehicle Decals & Fleet Branding",
    shortDescription: "Cost-effective decals and graphics for consistent fleet branding.",
    fullDescription: "Create a unified brand presence across your entire fleet with our vehicle decals and fleet branding solutions. From simple logo applications to complex multi-vehicle designs, we ensure consistency and professionalism.",
    icon: "Car",
    features: [
      "Logo and text decals",
      "Fleet consistency",
      "Easy application",
      "Weather-resistant vinyl",
      "Quick turnaround"
    ],
    examples: ["Company logos", "Contact information", "DOT numbers", "Taglines"],
    startingPrice: "$150"
  },
  {
    id: "storefront-signs",
    title: "Commercial Storefront Signs",
    shortDescription: "Eye-catching storefront signage that draws customers in.",
    fullDescription: "Make a lasting first impression with professional storefront signage. From illuminated channel letters to elegant dimensional signs, we create impactful displays that establish your brand presence and attract customers.",
    icon: "Store",
    features: [
      "Channel letters",
      "Dimensional signage",
      "Illuminated options",
      "Weather-resistant materials",
      "Permit assistance"
    ],
    examples: ["Retail stores", "Restaurants", "Offices", "Medical facilities"],
    startingPrice: "$500"
  },
  {
    id: "safety-signage",
    title: "Industrial Safety Signage",
    shortDescription: "OSHA-compliant safety signs for workplace compliance.",
    fullDescription: "Keep your workplace safe and compliant with our industrial safety signage. We produce OSHA, ANSI, and WHMIS compliant signs in various materials designed to withstand harsh industrial environments.",
    icon: "AlertTriangle",
    features: [
      "OSHA/ANSI compliant",
      "WHMIS labels",
      "Durable materials",
      "Custom warnings",
      "Reflective options"
    ],
    examples: ["Warning signs", "Exit signs", "Hazard labels", "Safety instructions"],
    startingPrice: "$25"
  },
  {
    id: "banners-posters",
    title: "Banners & Posters",
    shortDescription: "High-impact banners and posters for events and promotions.",
    fullDescription: "Capture attention with vibrant banners and posters perfect for events, promotions, and temporary signage needs. We offer various sizes and materials including vinyl, mesh, and fabric options.",
    icon: "Flag",
    features: [
      "Indoor & outdoor options",
      "Multiple size options",
      "Grommets & pole pockets",
      "Wind slits available",
      "Same-day rush available"
    ],
    examples: ["Event banners", "Trade show displays", "Sale promotions", "Grand openings"],
    startingPrice: "$75"
  },
  {
    id: "window-graphics",
    title: "Window Graphics",
    shortDescription: "Transform your windows into advertising space.",
    fullDescription: "Maximize your storefront real estate with professional window graphics. From privacy films to full window wraps, we help you balance visibility, branding, and functionality.",
    icon: "Square",
    features: [
      "Perforated vinyl",
      "Frosted films",
      "Full color graphics",
      "Privacy options",
      "UV protection"
    ],
    examples: ["Store hours", "Sale promotions", "Brand messaging", "Privacy screens"],
    startingPrice: "$100"
  },
  {
    id: "a-frame-signs",
    title: "A-Frame & Sandwich Boards",
    shortDescription: "Portable sidewalk signs that drive foot traffic.",
    fullDescription: "Attract walk-by customers with eye-catching A-frame and sandwich board signs. Perfect for restaurants, retail stores, and service businesses looking to boost visibility.",
    icon: "Triangle",
    features: [
      "Double-sided display",
      "Weather-resistant",
      "Interchangeable inserts",
      "Portable & lightweight",
      "Custom designs"
    ],
    examples: ["Daily specials", "Open/closed signs", "Directional signs", "Menu boards"],
    startingPrice: "$150"
  },
  {
    id: "personal-signs",
    title: "Custom Personal Signs",
    shortDescription: "Personalized signs for birthdays, events, and celebrations.",
    fullDescription: "Celebrate life's special moments with custom personal signs. From birthday yard signs to graduation banners, we create memorable displays that make your events extra special.",
    icon: "Heart",
    features: [
      "Full customization",
      "Photo integration",
      "Quick turnaround",
      "Indoor & outdoor",
      "Various sizes"
    ],
    examples: ["Birthday signs", "Graduation banners", "Wedding signs", "Memorial displays"],
    startingPrice: "$50"
  }
];

export const getServiceIcon = (iconName: string) => {
  const icons: Record<string, any> = {
    Truck,
    Car,
    Store,
    AlertTriangle,
    Flag,
    Square,
    Triangle,
    Heart
  };
  return icons[iconName] || Store;
};
