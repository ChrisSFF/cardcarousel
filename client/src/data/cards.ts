import { BusinessCard, ContactInfo } from "@shared/schema";

// Contact information organized by person
export const contactInfoByPerson: Record<string, ContactInfo> = {
  chris: {
    firstName: "Christian",
    lastName: "Mischler",
    email: "cm@sff.vc",
    phone: "+41 79 673 07 91",
    whatsapp: "+971 55 820 45 66",
    linkedin: "https://www.linkedin.com/in/christianmischler/",
    website: "https://sff.vc",
    note: "Looking forward to connecting!",
    photoUrl: "/profile.webp",
  },
  reem: {
    firstName: "Reem",
    lastName: "Al Khatib",
    email: "reem.alkhatib@yieldproperties.ae",
    whatsapp: "+971 56 557 8866",
    linkedin: "https://www.linkedin.com/in/reemkalkhatib/",
    website: "https://yieldproperties.ae",
    note: "Looking forward to connecting!",
    photoUrl: "/reem-profile.webp",
  },
  patrick: {
    firstName: "Patrick",
    lastName: "Degen",
    email: "pd@sff.vc",
    phone: "+41 79 449 60 60",
    whatsapp: "+41 79 449 60 60",
    linkedin: "https://www.linkedin.com/in/patrick-degen/",
    website: "https://sff.vc",
    note: "Looking forward to connecting!",
    photoUrl: "/patrick-profile.webp",
  },
};

// All business cards
export const businessCards: BusinessCard[] = [
  {
    id: "sff",
    person: "chris",
    company: "Swiss Founders Fund",
    logoPlaceholder: "/sff-logo.png",
    email: "cm@sff.vc",
    website: "https://sff.vc",
    jobTitle: "Partner",
    promo: {
      title: "Swiss Founders Fund",
      description: "Seed & Early Stage Investment Fund",
      qrCodeUrl: "https://www.sff.vc",
      voucherCode: "Submit your startup at sff.vc for a chance to be invited to pitch.",
    },
  },
  {
    id: "deskimo",
    person: "chris",
    company: "Deskimo",
    logoPlaceholder: "/deskimo-logo.png",
    email: "christian.mischler@deskimo.com",
    website: "https://deskimo.com",
    jobTitle: "Co-Founder",
    promo: {
      title: "Try Deskimo for free",
      description: "Redeem the voucher code below for AED 30 credit",
      qrCodeUrl: "https://deskimo.me/now",
      voucherCode: "FIREIHAZ",
    },
  },
  {
    id: "guestready",
    person: "chris",
    company: "GuestReady",
    logoPlaceholder: "/guestready-logo.png",
    email: "christian.mischler@guestready.com",
    website: "https://guestready.com",
    jobTitle: "Co-Founder & Chairman",
    promo: {
      title: "GuestReady",
      description: "Europe's leading urban short-term rental management company.",
      qrCodeUrl: "https://book.guestready.com",
      voucherCode: "FRIENDOFCHRIS",
    },
  },
  {
    id: "rentalready",
    person: "chris",
    company: "RentalReady",
    logoPlaceholder: "/rentalready-logo.png",
    email: "christian.mischler@rentalready.com",
    website: "https://rentalready.com",
    jobTitle: "Co-Founder & Chairman",
    promo: {
      title: "RentalReady",
      description: "The most advanced PMS for vacation rentals.",
      qrCodeUrl: "https://www.rentalready.com",
      voucherCode: "Get 3 months free – mention this offer in your sales call.",
    },
  },
  {
    id: "yield-properties",
    person: "reem",
    company: "Yield Properties",
    logoPlaceholder: "yield.",
    email: "reem.alkhatib@yieldproperties.ae",
    website: "https://yieldproperties.ae",
    jobTitle: "Founder & CEO",
    promo: {
      title: "Yield Properties",
      description: "Buy. Furnish. Lease. Relax.",
      qrCodeUrl: "https://yieldproperties.ae",
      voucherCode: "Your trusted real estate investment partner in the UAE",
    },
  },
  {
    id: "yield-properties-crypto",
    person: "reem",
    company: "Yield Properties",
    logoPlaceholder: "yield.",
    email: "reem.alkhatib@yieldproperties.ae",
    website: "https://yieldproperties.ae/crypto",
    jobTitle: "Founder & CEO",
    promo: {
      title: "Free Consultation",
      description: "Book a 15mins complimentary consultation",
      qrCodeUrl: "https://yieldproperties.ae/crypto",
      voucherCode: "Scale into RWA before the bear hits",
    },
  },
  {
    id: "yield-interiors",
    person: "reem",
    company: "Yield Interiors",
    logoPlaceholder: "/yield-interiors-logo.jpeg",
    email: "reem.alkhatib@yieldinteriors.com",
    website: "https://yieldinteriors.com",
    jobTitle: "Founder & CEO",
    promo: {
      title: "Yield Interiors",
      description: "Transforming spaces with exceptional design",
      qrCodeUrl: "https://yieldinteriors.com",
      voucherCode: "Contact us for a complimentary design consultation.",
    },
  },
  {
    id: "sff-patrick",
    person: "patrick",
    company: "Swiss Founders Fund",
    logoPlaceholder: "/sff-logo.png",
    email: "pd@sff.vc",
    website: "https://www.sff.vc",
    jobTitle: "Partner",
    promo: {
      title: "Swiss Founders Fund",
      description: "Seed & Early Stage Investment Fund",
      qrCodeUrl: "https://www.sff.vc",
      voucherCode: "Submit your startup at sff.vc for a chance to be invited to pitch.",
    },
  },
  {
    id: "propera",
    person: "patrick",
    company: "Propera",
    logoPlaceholder: "/propera-logo.png",
    email: "pd@propera.ch",
    website: "https://www.propera.ch",
    jobTitle: "Co-Founder",
    promo: {
      title: "AI-Powered Drone Technology",
      description: "Lassen Sie ihr Gebäude durch Propera scannen",
      qrCodeUrl: "https://propera.ch",
      voucherCode: "Wir erkennen Fassadenprobleme auf den Millimeter genau!",
    },
  },
  {
    id: "guestready-patrick",
    person: "patrick",
    company: "GuestReady",
    logoPlaceholder: "/guestready-logo.png",
    email: "patrick.degen@guestready.com",
    website: "https://www.guestready.com",
    jobTitle: "Co-Founder & CFO",
    promo: {
      title: "GuestReady",
      description: "Europe's leading urban short-term rental management company.",
      qrCodeUrl: "https://book.guestready.com",
      voucherCode: "FRIENDOFPATRICK",
    },
  },
  {
    id: "rentalready-patrick",
    person: "patrick",
    company: "RentalReady",
    logoPlaceholder: "/rentalready-logo.png",
    email: "patrick.degen@rentalready.com",
    website: "https://www.rentalready.com",
    jobTitle: "Co-Founder & CFO",
    promo: {
      title: "RentalReady",
      description: "The most advanced PMS for vacation rentals.",
      qrCodeUrl: "https://www.rentalready.com",
      voucherCode: "Get 3 months free – mention this offer in your sales call.",
    },
  },
];

// Helper function to get cards for a specific person
export function getCardsByPerson(person: string): BusinessCard[] {
  return businessCards.filter((card) => card.person === person);
}

// Helper function to get contact info for a specific person
export function getContactInfo(person: string): ContactInfo | undefined {
  return contactInfoByPerson[person];
}

// Legacy export for backwards compatibility (can be removed once all references are updated)
export const contactInfo = contactInfoByPerson.chris;
