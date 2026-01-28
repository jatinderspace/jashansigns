export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  service: string;
  date: string;
  location?: string;
}

export const reviews: Review[] = [
  {
    id: "1",
    name: "Mike Thompson",
    rating: 5,
    text: "JASHAN SIGNS did an incredible job wrapping our entire fleet of delivery trucks. The quality is outstanding and the turnaround was faster than expected. Highly recommend!",
    service: "Truck Wraps",
    date: "2025-01-15",
    location: "Prince George, BC"
  },
  {
    id: "2",
    name: "Sarah Mitchell",
    rating: 5,
    text: "Our new storefront sign looks absolutely stunning. The team was professional from design to installation. We've already noticed more foot traffic!",
    service: "Storefront Signs",
    date: "2025-01-10",
    location: "Prince George, BC"
  },
  {
    id: "3",
    name: "Dave Wilson",
    rating: 5,
    text: "Fast, professional, and the price was very fair. Got vehicle decals for my landscaping company and they look fantastic. Will definitely use again.",
    service: "Vehicle Decals",
    date: "2024-12-28",
    location: "Fort St. John, BC"
  },
  {
    id: "4",
    name: "Jennifer Adams",
    rating: 4,
    text: "Great experience overall. The banners we ordered for our grand opening were vibrant and exactly what we needed. Minor delay but communication was excellent.",
    service: "Banners",
    date: "2024-12-20",
    location: "Prince George, BC"
  },
  {
    id: "5",
    name: "Robert Chen",
    rating: 5,
    text: "These guys are the real deal. Had all our safety signage done for our warehouse. Everything was up to code and installed perfectly. Top notch service!",
    service: "Safety Signage",
    date: "2024-12-15",
    location: "Vanderhoof, BC"
  },
  {
    id: "6",
    name: "Lisa Brown",
    rating: 5,
    text: "The birthday yard sign for my daughter was perfect! Everyone at the party loved it. Great quality and the design process was so easy.",
    service: "Personal Signs",
    date: "2024-12-10",
    location: "Prince George, BC"
  },
  {
    id: "7",
    name: "James Patterson",
    rating: 5,
    text: "We've been using JASHAN SIGNS for years for all our construction site signage. Reliable, durable, and always delivered on time.",
    service: "Industrial Signage",
    date: "2024-11-30",
    location: "Quesnel, BC"
  },
  {
    id: "8",
    name: "Amanda Foster",
    rating: 4,
    text: "Beautiful window graphics for our salon. The frosted privacy film looks elegant and our branding really pops. Very happy with the results.",
    service: "Window Graphics",
    date: "2024-11-25",
    location: "Prince George, BC"
  },
  {
    id: "9",
    name: "Chris Martinez",
    rating: 5,
    text: "The full wrap on my food truck is a showstopper! People stop to take photos of it. Best advertising investment I've ever made.",
    service: "Vehicle Wraps",
    date: "2024-11-18",
    location: "Prince George, BC"
  },
  {
    id: "10",
    name: "Patricia Hughes",
    rating: 5,
    text: "Professional from start to finish. The A-frame signs we got are perfect for our daily specials. Already ordered a second set!",
    service: "A-Frame Signs",
    date: "2024-11-10",
    location: "Prince George, BC"
  },
  {
    id: "11",
    name: "Mark Stevens",
    rating: 5,
    text: "Excellent work on our fleet branding. 15 vehicles all matching perfectly. The team worked around our schedule to minimize downtime.",
    service: "Fleet Branding",
    date: "2024-10-28",
    location: "Mackenzie, BC"
  },
  {
    id: "12",
    name: "Emily Watson",
    rating: 5,
    text: "They helped design and install signage for our entire new building. From the lobby to the parking lot, everything looks cohesive and professional.",
    service: "Commercial Signage",
    date: "2024-10-15",
    location: "Prince George, BC"
  }
];

export const getAverageRating = (): number => {
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Math.round((total / reviews.length) * 10) / 10;
};

export const getRatingDistribution = (): Record<number, number> => {
  const distribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach(review => {
    distribution[review.rating]++;
  });
  return distribution;
};
