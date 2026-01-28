export type GalleryCategory = "vehicle-wraps" | "storefront" | "road-safety" | "banners" | "decals";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  imageUrl: string;
  description: string;
  material?: string;
  turnaround?: string;
}

export const galleryItems: GalleryItem[] = [
  // Vehicle Wraps - 8 items
  {
    id: "1",
    title: "Full Box Truck Wrap - Delivery Fleet",
    category: "vehicle-wraps",
    imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80",
    description: "Complete box truck wrap with bold branding for a local delivery company.",
    material: "3M Premium Wrap",
    turnaround: "5-7 days"
  },
  {
    id: "2",
    title: "Commercial Van Wrap - Service Company",
    category: "vehicle-wraps",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    description: "Professional van graphics for a service company fleet.",
    material: "Avery Dennison Vinyl",
    turnaround: "3-5 days"
  },
  {
    id: "3",
    title: "Pickup Truck Partial Wrap",
    category: "vehicle-wraps",
    imageUrl: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
    description: "Partial wrap with logo and contact information for a contractor.",
    material: "Cast Vinyl",
    turnaround: "2-3 days"
  },
  {
    id: "4",
    title: "Fleet Graphics - Multiple Vehicles",
    category: "vehicle-wraps",
    imageUrl: "https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?w=800&q=80",
    description: "Consistent fleet branding across multiple company vehicles.",
    material: "3M Controltac",
    turnaround: "1-2 weeks"
  },
  {
    id: "5",
    title: "Trailer Wrap - Mobile Advertising",
    category: "vehicle-wraps",
    imageUrl: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80",
    description: "Large format trailer wrap for maximum visibility on the road.",
    material: "Premium Wrap Film",
    turnaround: "5-7 days"
  },
  {
    id: "6",
    title: "Food Truck Full Wrap",
    category: "vehicle-wraps",
    imageUrl: "https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=800&q=80",
    description: "Eye-catching food truck design with menu graphics.",
    material: "3M IJ180",
    turnaround: "1 week"
  },
  {
    id: "7",
    title: "SUV Vehicle Branding",
    category: "vehicle-wraps",
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    description: "Sleek SUV wrap for a real estate professional.",
    material: "Avery Supreme",
    turnaround: "3-4 days"
  },
  {
    id: "8",
    title: "Sprinter Van Commercial Wrap",
    category: "vehicle-wraps",
    imageUrl: "https://images.unsplash.com/photo-1543465077-db45d34b88a5?w=800&q=80",
    description: "Full sprinter van wrap for a cleaning services company.",
    material: "3M 1080 Series",
    turnaround: "5-6 days"
  },

  // Storefront & Illuminated Signs - 8 items
  {
    id: "9",
    title: "Channel Letter Sign - Restaurant",
    category: "storefront",
    imageUrl: "https://images.unsplash.com/photo-1567449303183-ae0d6ed1c178?w=800&q=80",
    description: "Illuminated channel letters for a downtown restaurant.",
    material: "Aluminum & LED",
    turnaround: "2-3 weeks"
  },
  {
    id: "10",
    title: "Illuminated Box Sign - Retail",
    category: "storefront",
    imageUrl: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=800&q=80",
    description: "LED illuminated cabinet sign for a retail storefront.",
    material: "Aluminum Cabinet",
    turnaround: "2 weeks"
  },
  {
    id: "11",
    title: "Monument Sign - Business Park",
    category: "storefront",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description: "Freestanding monument sign for a commercial complex.",
    material: "Stone & Metal",
    turnaround: "3-4 weeks"
  },
  {
    id: "12",
    title: "Blade Sign - Coffee Shop",
    category: "storefront",
    imageUrl: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80",
    description: "Double-sided projecting blade sign for visibility from the street.",
    material: "Aluminum & Acrylic",
    turnaround: "1-2 weeks"
  },
  {
    id: "13",
    title: "LED Open Sign - Storefront",
    category: "storefront",
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    description: "Custom LED open sign with animated lighting effects.",
    material: "LED Neon Flex",
    turnaround: "1 week"
  },
  {
    id: "14",
    title: "Dimensional Letters - Office Building",
    category: "storefront",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    description: "3D dimensional logo letters for a corporate lobby.",
    material: "Brushed Aluminum",
    turnaround: "1-2 weeks"
  },
  {
    id: "15",
    title: "Awning Sign - Boutique Store",
    category: "storefront",
    imageUrl: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80",
    description: "Custom printed awning with logo for a boutique shop.",
    material: "Sunbrella Fabric",
    turnaround: "2 weeks"
  },
  {
    id: "16",
    title: "Pylon Sign - Gas Station",
    category: "storefront",
    imageUrl: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80",
    description: "Tall pylon sign with LED pricing display.",
    material: "Steel & LED",
    turnaround: "3-4 weeks"
  },

  // Road & Safety Signs - 7 items
  {
    id: "17",
    title: "Construction Zone Signs",
    category: "road-safety",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    description: "Complete set of construction zone safety signage.",
    material: "Aluminum & Reflective",
    turnaround: "3-5 days"
  },
  {
    id: "18",
    title: "Parking Lot Signs",
    category: "road-safety",
    imageUrl: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&q=80",
    description: "Custom parking lot directional and regulatory signs.",
    material: "Aluminum",
    turnaround: "3-5 days"
  },
  {
    id: "19",
    title: "Warning Signs - Industrial",
    category: "road-safety",
    imageUrl: "https://images.unsplash.com/photo-1590496793929-36417d3117de?w=800&q=80",
    description: "OSHA compliant warning signs for industrial facilities.",
    material: "Aluminum & Vinyl",
    turnaround: "2-3 days"
  },
  {
    id: "20",
    title: "Wayfinding Signage System",
    category: "road-safety",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    description: "Complete wayfinding system for a hospital campus.",
    material: "Aluminum Panel",
    turnaround: "2-3 weeks"
  },
  {
    id: "21",
    title: "Speed Limit Signs",
    category: "road-safety",
    imageUrl: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&q=80",
    description: "Regulatory speed limit signs for private roads.",
    material: "Reflective Aluminum",
    turnaround: "3-5 days"
  },
  {
    id: "22",
    title: "Fire Safety Signs",
    category: "road-safety",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    description: "Emergency exit and fire safety signage package.",
    material: "Photoluminescent",
    turnaround: "1-2 days"
  },
  {
    id: "23",
    title: "ADA Compliant Signs",
    category: "road-safety",
    imageUrl: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    description: "ADA compliant braille and tactile signage.",
    material: "Acrylic & Braille",
    turnaround: "1-2 weeks"
  },

  // Banners & Posters - 6 items
  {
    id: "24",
    title: "Grand Opening Banner",
    category: "banners",
    imageUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
    description: "Large format vinyl banner for a grand opening event.",
    material: "13oz Vinyl",
    turnaround: "2-3 days"
  },
  {
    id: "25",
    title: "Trade Show Backdrop",
    category: "banners",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    description: "Professional trade show backdrop with retractable banner stands.",
    material: "Premium Banner",
    turnaround: "3-5 days"
  },
  {
    id: "26",
    title: "Outdoor Event Banner",
    category: "banners",
    imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
    description: "Weather-resistant mesh banner for outdoor events.",
    material: "Mesh Banner",
    turnaround: "2-3 days"
  },
  {
    id: "27",
    title: "Pole Banners - Downtown",
    category: "banners",
    imageUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    description: "Street pole banners for a downtown business district.",
    material: "Double-sided Vinyl",
    turnaround: "1 week"
  },
  {
    id: "28",
    title: "Retractable Banner Stand",
    category: "banners",
    imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
    description: "Portable retractable banner stand for conferences.",
    material: "Premium Roll-up",
    turnaround: "2-3 days"
  },
  {
    id: "29",
    title: "Step and Repeat Banner",
    category: "banners",
    imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
    description: "Media wall banner for photo opportunities at events.",
    material: "Wrinkle-free Fabric",
    turnaround: "3-5 days"
  },

  // Decals & Window Graphics - 7 items
  {
    id: "30",
    title: "Window Vinyl Graphics - Retail",
    category: "decals",
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    description: "Custom storefront window graphics with business branding.",
    material: "Optically Clear Vinyl",
    turnaround: "2-3 days"
  },
  {
    id: "31",
    title: "Vehicle Logo Decals",
    category: "decals",
    imageUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80",
    description: "Die-cut logo decals for company vehicles.",
    material: "Premium Cast Vinyl",
    turnaround: "1-2 days"
  },
  {
    id: "32",
    title: "Floor Graphics - Retail",
    category: "decals",
    imageUrl: "https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=800&q=80",
    description: "Slip-resistant floor graphics for retail wayfinding.",
    material: "Anti-slip Laminate",
    turnaround: "2-3 days"
  },
  {
    id: "33",
    title: "Frosted Privacy Film",
    category: "decals",
    imageUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
    description: "Decorative frosted film with custom logo cutouts.",
    material: "Frosted Vinyl",
    turnaround: "1-2 days"
  },
  {
    id: "34",
    title: "Wall Graphics - Office",
    category: "decals",
    imageUrl: "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80",
    description: "Large format wall graphics for a modern office space.",
    material: "Removable Wall Vinyl",
    turnaround: "3-5 days"
  },
  {
    id: "35",
    title: "Door Decals - Business Hours",
    category: "decals",
    imageUrl: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800&q=80",
    description: "Professional door decals with business hours and logo.",
    material: "Cut Vinyl",
    turnaround: "1-2 days"
  },
  {
    id: "36",
    title: "Perforated Window Film",
    category: "decals",
    imageUrl: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    description: "One-way vision window film for advertising while maintaining visibility.",
    material: "Perforated Vinyl",
    turnaround: "2-3 days"
  }
];

export const categoryLabels: Record<GalleryCategory, string> = {
  "vehicle-wraps": "Vehicle Wraps",
  "storefront": "Storefront & Illuminated Signs",
  "road-safety": "Road / Traffic / Safety Signs",
  "banners": "Banners & Posters",
  "decals": "Decals & Window Graphics"
};

export const allCategories: GalleryCategory[] = ["vehicle-wraps", "storefront", "road-safety", "banners", "decals"];
