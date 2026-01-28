export interface PricingItem {
  id: string;
  name: string;
  description: string;
  startingPrice: number;
  unit: string;
  popular?: boolean;
  features: string[];
}

export const pricingItems: PricingItem[] = [
  {
    id: "vinyl-decal",
    name: "Basic Vinyl Decal",
    description: "Simple logo or text decals for vehicles or windows",
    startingPrice: 50,
    unit: "per decal",
    features: ["Cut vinyl", "Single color", "5-year durability", "Easy application"]
  },
  {
    id: "vehicle-lettering",
    name: "Vehicle Lettering",
    description: "Professional text and logo application for company vehicles",
    startingPrice: 150,
    unit: "per side",
    features: ["Multi-color options", "Custom sizing", "Professional install", "DOT compliant"]
  },
  {
    id: "banner",
    name: "Vinyl Banner",
    description: "Full-color printed banners for events and promotions",
    startingPrice: 75,
    unit: "per banner",
    features: ["13oz vinyl", "Full color print", "Grommets included", "Indoor/outdoor"]
  },
  {
    id: "storefront",
    name: "Storefront Sign",
    description: "Professional business signage for storefronts",
    startingPrice: 500,
    unit: "per sign",
    popular: true,
    features: ["Custom design", "Weather-resistant", "Illumination options", "Permit help"]
  },
  {
    id: "partial-wrap",
    name: "Partial Vehicle Wrap",
    description: "Strategic wrap coverage for maximum impact",
    startingPrice: 800,
    unit: "per vehicle",
    features: ["Premium vinyl", "Custom design", "3-5 year durability", "Paint protection"]
  },
  {
    id: "full-wrap",
    name: "Full Truck Wrap",
    description: "Complete vehicle transformation with full coverage",
    startingPrice: 2500,
    unit: "per vehicle",
    popular: true,
    features: ["Full coverage", "Premium 3M vinyl", "5-7 year durability", "Design included"]
  },
  {
    id: "window-graphics",
    name: "Window Graphics",
    description: "Custom window vinyl for branding and privacy",
    startingPrice: 100,
    unit: "per window",
    features: ["See-through option", "Privacy films", "UV protection", "Easy removal"]
  },
  {
    id: "a-frame",
    name: "A-Frame Sign",
    description: "Portable sidewalk signs for daily promotions",
    startingPrice: 150,
    unit: "per sign",
    features: ["Double-sided", "Interchangeable", "Weather-resistant", "Portable"]
  }
];

export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  size: string;
  quantity: number;
  timeline: string;
  notes: string;
}

export const serviceSizes = [
  { value: "small", label: "Small (under 2 sq ft)" },
  { value: "medium", label: "Medium (2-10 sq ft)" },
  { value: "large", label: "Large (10-50 sq ft)" },
  { value: "xl", label: "Extra Large (50+ sq ft)" },
  { value: "full-vehicle", label: "Full Vehicle" },
  { value: "custom", label: "Custom / Not Sure" }
];

export const timelines = [
  { value: "rush", label: "Rush (1-3 days) +50%" },
  { value: "standard", label: "Standard (1-2 weeks)" },
  { value: "flexible", label: "Flexible (2-4 weeks)" },
  { value: "planning", label: "Just Planning Ahead" }
];

export const calculateEstimate = (serviceType: string, size: string, quantity: number, timeline: string): { min: number; max: number } => {
  const baseService = pricingItems.find(p => p.id === serviceType);
  if (!baseService) return { min: 0, max: 0 };

  let basePrice = baseService.startingPrice;
  
  const sizeMultipliers: Record<string, number> = {
    small: 1,
    medium: 1.5,
    large: 2.5,
    xl: 4,
    "full-vehicle": 3,
    custom: 2
  };

  const timelineMultipliers: Record<string, number> = {
    rush: 1.5,
    standard: 1,
    flexible: 0.9,
    planning: 1
  };

  const sizeMultiplier = sizeMultipliers[size] || 1;
  const timelineMultiplier = timelineMultipliers[timeline] || 1;

  const calculated = basePrice * sizeMultiplier * timelineMultiplier * quantity;
  
  return {
    min: Math.round(calculated * 0.8),
    max: Math.round(calculated * 1.3)
  };
};
