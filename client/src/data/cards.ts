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
    photoUrl: "/profile.jpg",
  },
  // Add Reem's contact info here in the future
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
      qrCodeUrl: "https://deskimo.me/new",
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
