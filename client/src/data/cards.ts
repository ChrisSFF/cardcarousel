import { BusinessCard, ContactInfo } from "@shared/schema";

// Shared contact information for Christian Mischler
export const contactInfo: ContactInfo = {
  firstName: "Christian",
  lastName: "Mischler",
  email: "christian@example.com",
  phone: "+41 79 123 45 67",
  linkedin: "https://www.linkedin.com/in/christianmischler",
  website: "https://christianmischler.com",
  note: "Looking forward to connecting!",
  photoUrl: "/profile.svg",
};

// Business cards with different companies
export const businessCards: BusinessCard[] = [
  {
    id: "swiss-founders-fund",
    company: "Swiss Founders Fund",
    logoPlaceholder: "/sff-logo.png",
    email: "christian@swissfounders.fund",
    website: "https://swissfounders.fund",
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
    email: "christian@deskimo.com",
    website: "https://deskimo.me",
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
    email: "christian@guestready.com",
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
    email: "christian@rentalready.com",
    website: "https://www.rentalready.com",
    jobTitle: "Co-Founder & Chairman",
    promo: {
      title: "RentalReady",
      description: "The most advanced PMS for vacation rentals.",
      qrCodeUrl: "https://www.rentalready.com",
      voucherCode: "Try RentalReady 3 months free.\nIn a sales call refer to our conversation to redeem the promotion.",
    },
  },
];
