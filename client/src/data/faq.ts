export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "What is the typical turnaround time for a project?",
    answer: "Turnaround time varies by project type and complexity. Simple decals can be ready in 1-2 days, banners typically take 3-5 days, and vehicle wraps usually require 1-2 weeks including design time. Rush services are available for urgent projects at an additional cost."
  },
  {
    id: "2",
    question: "What file formats do you accept for design work?",
    answer: "We accept most common design file formats including AI (Adobe Illustrator), PSD (Photoshop), PDF, EPS, SVG, and high-resolution PNG/JPEG files. For best results, vector files (AI, EPS, SVG) are preferred. Don't have design files? No problem - our in-house design team can create custom designs from scratch."
  },
  {
    id: "3",
    question: "Do you offer installation services?",
    answer: "Yes! We provide professional installation for all our products, from small window decals to full vehicle wraps and large commercial signs. Our experienced installers ensure proper application for maximum durability and appearance. Mobile installation is available throughout Prince George and surrounding areas."
  },
  {
    id: "4",
    question: "How do your signs hold up in Northern BC weather?",
    answer: "We use premium materials specifically rated for Canadian weather conditions. Our vinyl products are rated for temperatures from -40°C to +70°C and are UV-resistant to prevent fading. Most of our exterior signage carries a 5-7 year warranty against weather damage, cracking, and peeling."
  },
  {
    id: "5",
    question: "What warranty do you offer on your products?",
    answer: "Warranty varies by product type: Vehicle wraps carry a 5-7 year warranty, commercial signs typically have a 3-5 year warranty, and banners are warrantied for 2 years of outdoor use. Installation workmanship is guaranteed for the life of the product. We stand behind our work and will address any issues promptly."
  },
  {
    id: "6",
    question: "Can you match my existing brand colors exactly?",
    answer: "Absolutely! We use Pantone color matching and can match any existing brand colors accurately. Just provide us with your Pantone codes, physical samples, or existing branded materials and we'll ensure perfect color consistency across all your signage."
  },
  {
    id: "7",
    question: "Do I need permits for my sign? Can you help with that?",
    answer: "Many commercial signs require municipal permits, especially illuminated and larger signs. We're familiar with Prince George's sign bylaws and can assist you with the permit application process. We'll advise you on requirements and help ensure your signage meets all local regulations."
  },
  {
    id: "8",
    question: "How do I care for and maintain my vehicle wrap?",
    answer: "To maximize the life of your vehicle wrap: hand wash or use touchless car washes only, avoid high-pressure washing at edges, keep the vehicle out of prolonged direct sunlight when possible, and promptly clean any fuel spills, bird droppings, or tree sap. We provide detailed care instructions with every installation."
  }
];
