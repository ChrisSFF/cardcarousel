import { Mail, Phone, Linkedin, Globe, Download, MessageCircle } from "lucide-react";
import { ContactInfo, BusinessCard } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { getLocationInfo, formatConnectionNote } from "@/utils/geolocation";

interface ContactDetailsPageProps {
  card: BusinessCard;
  contact: ContactInfo;
}

export function ContactDetailsPage({ card, contact }: ContactDetailsPageProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [connectionNote, setConnectionNote] = useState<string>("");
  const { toast } = useToast();

  // Generate connection note on component mount
  useEffect(() => {
    getLocationInfo().then(locationInfo => {
      const note = formatConnectionNote(locationInfo);
      setConnectionNote(note);
    });
  }, []);

  const handleDownloadVCard = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch("/api/vcard", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cardId: card.id,
          contact,
          card,
          connectionNote,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate vCard");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${contact.firstName}_${contact.lastName}.vcf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      toast({
        title: "Contact saved!",
        description: "The contact has been downloaded to your device.",
      });
    } catch (error) {
      toast({
        title: "Download failed",
        description: "There was an error downloading the contact. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header with profile */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            {contact.photoUrl ? (
              <img
                src={contact.photoUrl}
                alt={`${contact.firstName} ${contact.lastName}`}
                className="w-24 h-24 rounded-full border-2 border-border object-cover"
                data-testid="profile-photo"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-4xl font-bold text-muted-foreground border-2 border-border">
                {contact.firstName[0]}{contact.lastName[0]}
              </div>
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground tracking-tight" data-testid="contact-name">
              {contact.firstName} {contact.lastName}
            </h1>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mt-1" data-testid="contact-company">
              {card.jobTitle} • {card.company}
            </p>
          </div>
        </div>

        {/* Contact information card */}
        <Card className="p-6 space-y-4">
          {/* Email */}
          <a
            href={`mailto:${card.email}`}
            className="flex items-center gap-4 p-3 rounded-lg hover-elevate active-elevate-2 transition-all group"
            data-testid="link-email"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Mail className="w-5 h-5 text-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Email
              </p>
              <p className="text-sm font-medium text-foreground truncate">
                {card.email}
              </p>
            </div>
          </a>

          {/* Phone */}
          {contact.phone && (
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-4 p-3 rounded-lg hover-elevate active-elevate-2 transition-all group"
              data-testid="link-phone"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Phone
                </p>
                <p className="text-sm font-medium text-foreground">
                  {contact.phone}
                </p>
              </div>
            </a>
          )}

          {/* WhatsApp */}
          {contact.whatsapp && (
            <a
              href="https://wa.me/971558204566"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-3 rounded-lg hover-elevate active-elevate-2 transition-all group"
              data-testid="link-whatsapp"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <img src="/whatsapp-icon.png" alt="WhatsApp" className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  WhatsApp
                </p>
                <p className="text-sm font-medium text-foreground">
                  {contact.whatsapp}
                </p>
              </div>
            </a>
          )}

          {/* LinkedIn */}
          {contact.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-3 rounded-lg hover-elevate active-elevate-2 transition-all group"
              data-testid="link-linkedin"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <img src="/linkedin-icon.png" alt="LinkedIn" className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  LinkedIn
                </p>
                <p className="text-sm font-medium text-foreground truncate">
                  View Profile & Connect
                </p>
              </div>
            </a>
          )}

          {/* Website */}
          <a
            href={card.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-3 rounded-lg hover-elevate active-elevate-2 transition-all group"
            data-testid="link-website"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Globe className="w-5 h-5 text-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Website
              </p>
              <p className="text-sm font-medium text-foreground truncate">
                {card.website.replace(/^https?:\/\//, '')}
              </p>
            </div>
          </a>
        </Card>

        {/* Download button */}
        <Button
          onClick={handleDownloadVCard}
          disabled={isDownloading}
          className="w-full h-12 text-base font-semibold"
          size="lg"
          data-testid="button-download-vcard"
        >
          {isDownloading ? (
            <>
              <Download className="w-5 h-5 mr-2 animate-pulse" />
              Preparing Contact...
            </>
          ) : (
            <>
              <Download className="w-5 h-5 mr-2" />
              Add to Contacts
            </>
          )}
        </Button>

        {/* Connection Note */}
        {connectionNote && (
          <Card className="p-4 bg-muted/50">
            <p className="text-sm text-muted-foreground text-center italic">
              {connectionNote}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
