export interface BusinessInfo {
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
  email: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  socialLinks: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    google?: string;
  };
  mapEmbedUrl: string;
  googleReviewUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const businessInfo: BusinessInfo = {
  name: "JASHAN SIGNS",
  address: "Prince George",
  city: "Prince George",
  province: "BC",
  postalCode: "V2L 2L2",
  phone: "+1 (778) 890-2846",
  email: "brarsidhu01234@gmail.com",
  hours: {
    weekdays: "8:00 AM - 5:00 PM",
    saturday: "9:00 AM - 2:00 PM",
    sunday: "Closed"
  },
  socialLinks: {
    instagram: "https://instagram.com/jass_sidhu_2004"
  },
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d75857.74037726817!2d-122.84424825!3d53.9170641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x538898d12ed58f01%3A0x12ac1b2fcbeea6eb!2sPrince%20George%2C%20BC!5e0!3m2!1sen!2sca!4v1635000000000!5m2!1sen!2sca",
  googleReviewUrl: "https://g.page/jashansigns/review",
  coordinates: {
    lat: 53.9170641,
    lng: -122.84424825
  }
};
