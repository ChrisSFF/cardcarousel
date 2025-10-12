import { BusinessCard, ContactInfo } from "@shared/schema";

// Shared contact information for Christian Mischler
export const contactInfo: ContactInfo = {
  firstName: "Christian",
  lastName: "Mischler",
  email: "cm@sff.vc",
  phone: "+41 79 673 07 91",
  whatsapp: "+971 55 820 45 66",
  linkedin: "https://www.linkedin.com/in/christianmischler/",
  website: "https://sff.vc",
  note: "Looking forward to connecting!",
  photoUrl: "/profile.jpg",
};

// Business cards with different companies
export const businessCards: BusinessCard[] = [
  {
    id: "sff",
    company: "Swiss Founders Fund",
    logoPlaceholder: "/sff-logo.png",
    email: "cm@sff.vc",
    website: "https://sff.vc",
    jobTitle: "Partner",
    promo: {
      title: "Swiss Founders Fund",
      description: "Seed & Early Stage Investment Fund",
      qrCodeUrl: "https://www.sff.vc",
      voucherCode: "Provide your information through sff.vc to get a chance to present your startup.",
    },
  },
  {
    id: "deskimo",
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
