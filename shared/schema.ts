import { z } from "zod";

// Business Card Schema
export const businessCardSchema = z.object({
  id: z.string(),
  person: z.string(), // Person identifier (e.g., 'chris', 'reem')
  company: z.string(),
  logoPlaceholder: z.string(),
  email: z.string().email(),
  website: z.string().url(),
  jobTitle: z.string().optional(),
  promo: z.object({
    title: z.string(),
    description: z.string(),
    qrCodeUrl: z.string().url(),
    voucherCode: z.string().optional(),
  }).optional(),
});

export type BusinessCard = z.infer<typeof businessCardSchema>;

// Contact Information Schema
export const contactInfoSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  linkedin: z.string().url().optional(),
  website: z.string().url().optional(),
  note: z.string().optional(),
  photoUrl: z.string().optional(),
});

export type ContactInfo = z.infer<typeof contactInfoSchema>;

// vCard Generation Request Schema
export const vCardRequestSchema = z.object({
  cardId: z.string(),
});

export type VCardRequest = z.infer<typeof vCardRequestSchema>;
