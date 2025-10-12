import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactInfoSchema, businessCardSchema } from "@shared/schema";
import { z } from "zod";

// Request schema for vCard generation
const vCardGenerationSchema = z.object({
  contact: contactInfoSchema,
  card: businessCardSchema,
  connectionNote: z.string().optional(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // vCard generation endpoint
  app.post("/api/vcard", async (req, res) => {
    try {
      // Validate request body
      const validation = vCardGenerationSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Invalid request data",
          details: validation.error.errors 
        });
      }

      const { contact, card, connectionNote } = validation.data;

      // Generate vCard content
      const vCardContent = generateVCard(contact, card, connectionNote);

      // Set headers for vCard download
      res.setHeader("Content-Type", "text/vcard; charset=utf-8");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${contact.firstName}_${contact.lastName}.vcf"`
      );

      res.send(vCardContent);
    } catch (error) {
      console.error("Error generating vCard:", error);
      res.status(500).json({ error: "Failed to generate vCard" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

// Generate vCard (VCF) content
function generateVCard(contact: any, card: any, connectionNote?: string): string {
  const lines: string[] = [];

  // vCard 3.0 format
  lines.push("BEGIN:VCARD");
  lines.push("VERSION:3.0");

  // Full name
  lines.push(`FN:${contact.firstName} ${contact.lastName}`);

  // Structured name (Last;First;Middle;Prefix;Suffix)
  lines.push(`N:${contact.lastName};${contact.firstName};;;`);

  // Organization and title
  if (card.company) {
    lines.push(`ORG:${card.company}`);
  }
  if (card.jobTitle) {
    lines.push(`TITLE:${card.jobTitle}`);
  }

  // Email - prioritize company email from card, then contact email
  if (card.email) {
    lines.push(`EMAIL;TYPE=INTERNET,WORK:${card.email}`);
  }
  if (contact.email && contact.email !== card.email) {
    lines.push(`EMAIL;TYPE=INTERNET:${contact.email}`);
  }

  // Phone
  if (contact.phone) {
    lines.push(`TEL;TYPE=CELL:${contact.phone}`);
  }

  // WhatsApp - iOS-compatible format with custom label
  if (contact.whatsapp) {
    lines.push(`item1.TEL:${contact.whatsapp}`);
    lines.push(`item1.X-ABLabel:WhatsApp`);
  }

  // Website - company website
  if (card.website) {
    lines.push(`URL;TYPE=WORK:${card.website}`);
  }

  // Personal website if different
  if (contact.website && contact.website !== card.website) {
    lines.push(`URL:${contact.website}`);
  }

  // LinkedIn - iOS-compatible format with custom label
  if (contact.linkedin) {
    lines.push(`item2.URL:${contact.linkedin}`);
    lines.push(`item2.X-ABLabel:LinkedIn`);
  }

  // Profile photo - use URI with proper iOS format
  if (contact.photoUrl) {
    // Convert relative URL to absolute if needed
    let photoUrl = contact.photoUrl;
    if (!photoUrl.startsWith("http")) {
      // Build absolute URL from environment or use localhost for development
      const domain = process.env.REPLIT_DOMAINS 
        ? `https://${process.env.REPLIT_DOMAINS.split(",")[0]}`
        : "http://localhost:5000";
      photoUrl = `${domain}${photoUrl.startsWith("/") ? "" : "/"}${photoUrl}`;
    }
    lines.push(`PHOTO;TYPE=JPEG;VALUE=URL:${photoUrl}`);
  }

  // Note - use connection note if provided, otherwise use contact note
  if (connectionNote) {
    lines.push(`NOTE:${connectionNote}`);
  } else if (contact.note) {
    lines.push(`NOTE:${contact.note}`);
  }

  // Add a unique identifier
  lines.push(`UID:${card.id}-${Date.now()}`);

  // Timestamp
  const now = new Date();
  const timestamp = now.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  lines.push(`REV:${timestamp}`);

  lines.push("END:VCARD");

  return lines.join("\r\n");
}
