import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactInfoSchema, businessCardSchema } from "@shared/schema";
import { z } from "zod";
import axios from "axios";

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

      // Generate vCard content (now async to fetch photo)
      const vCardContent = await generateVCard(contact, card, connectionNote);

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
async function generateVCard(contact: any, card: any, connectionNote?: string): Promise<string> {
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

  // LinkedIn - iOS social profile format
  if (contact.linkedin) {
    lines.push(`X-SOCIALPROFILE;TYPE=linkedin:${contact.linkedin}`);
  }

  // Profile photo - iOS requires base64-encoded JPEG embedded in vCard
  if (contact.photoUrl) {
    try {
      // Convert relative URL to absolute if needed
      let photoUrl = contact.photoUrl;
      if (!photoUrl.startsWith("http")) {
        // Build absolute URL from environment or use localhost for development
        const domain = process.env.REPLIT_DOMAINS 
          ? `https://${process.env.REPLIT_DOMAINS.split(",")[0]}`
          : "http://localhost:5000";
        photoUrl = `${domain}${photoUrl.startsWith("/") ? "" : "/"}${photoUrl}`;
      }

      // Fetch the image
      const response = await axios.get(photoUrl, { 
        responseType: 'arraybuffer',
        timeout: 5000 
      });
      
      // Convert to base64
      const base64Image = Buffer.from(response.data, 'binary').toString('base64');
      
      // Apply line folding: vCard 3.0 requires lines ≤ 75 characters
      // First line: "PHOTO;ENCODING=b;TYPE=JPEG:" + first chunk of base64
      const photoPrefix = "PHOTO;ENCODING=b;TYPE=JPEG:";
      const firstLineLength = 75 - photoPrefix.length; // ~50 chars
      const firstLine = photoPrefix + base64Image.substring(0, firstLineLength);
      lines.push(firstLine);
      
      // Remaining lines: continuation lines with leading space, max 74 chars each
      let remaining = base64Image.substring(firstLineLength);
      while (remaining.length > 0) {
        lines.push(" " + remaining.substring(0, 74));
        remaining = remaining.substring(74);
      }
    } catch (error) {
      console.error("Failed to fetch/encode photo:", error);
      // Continue without photo if fetch fails
    }
  }

  // Note - use connection note if provided, otherwise use contact note
  // iOS may not always display notes, but we include them properly formatted
  if (connectionNote) {
    // Escape special characters and apply line folding if needed
    const escapedNote = connectionNote.replace(/\\/g, '\\\\').replace(/\n/g, '\\n');
    lines.push(`NOTE:${escapedNote}`);
  } else if (contact.note) {
    const escapedNote = contact.note.replace(/\\/g, '\\\\').replace(/\n/g, '\\n');
    lines.push(`NOTE:${escapedNote}`);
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
