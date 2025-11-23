import { Mail, Phone, Linkedin, Globe, Download, MessageCircle, ChevronRight, ExternalLink } from "lucide-react";
import { ContactInfo, BusinessCard } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { getLocationInfo, formatConnectionNote } from "@/utils/geolocation";
import { motion } from "framer-motion";

interface ContactDetailsPageProps {
  card: BusinessCard;
  contact: ContactInfo;
}

export function ContactDetailsPage({ card, contact }: ContactDetailsPageProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [connectionNote, setConnectionNote] = useState<string>("");
  const [showPromo, setShowPromo] = useState(false);
  const { toast } = useToast();

  // Generate connection note on component mount
  useEffect(() => {
    // Get timestamp from URL parameter
    const params = new URLSearchParams(window.location.search);
    const timestampParam = params.get('t');
    
    getLocationInfo(timestampParam).then(locationInfo => {
      const note = formatConnectionNote(locationInfo);
      setConnectionNote(note);
    });
  }, []);

  const handleFlip = () => {
    if (card.promo) {
      setShowPromo(!showPromo);
    }
  };

  const handleDownloadVCard = async () => {
    setIsDownloading(true);
    try {
      // Detect if device is iPhone/iPad
      const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
      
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

      if (isIOS) {
        // For iOS: Use data URI to open native contacts interface
        const vCardText = await response.text();
        const dataUri = `data:text/vcard;charset=utf-8,${encodeURIComponent(vCardText)}`;
        window.location.href = dataUri;
      } else {
        // For other devices: Download the file
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        
        const a = document.createElement("a");
        a.href = url;
        a.download = `${contact.firstName}_${contact.lastName}.vcf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        setTimeout(() => {
          window.URL.revokeObjectURL(url);
        }, 100);

        const isAndroid = /Android/i.test(navigator.userAgent);
        toast({
          title: "Contact ready!",
          description: isAndroid 
            ? "Tap the downloaded file to add to your contacts."
            : "The contact has been downloaded to your device.",
        });
      }
    } catch (error) {
      toast({
        title: "Failed to open contact",
        description: "There was an error. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header with profile - Always visible */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            {contact.photoUrl ? (
              <picture>
                <source srcSet={contact.photoUrl} type="image/webp" />
                <source srcSet={contact.photoUrl.replace('.webp', '.jpg')} type="image/jpeg" />
                <img
                  src={contact.photoUrl}
                  alt={`${contact.firstName} ${contact.lastName}`}
                  loading="eager"
                  decoding="async"
                  className="w-24 h-24 rounded-full border-2 border-border object-cover object-top"
                  data-testid="profile-photo"
                />
              </picture>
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

        {/* Add to Contacts Button - Always visible at top */}
        {!showPromo && (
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
        )}

        {/* Flippable content area */}
        <div className="relative" style={{ perspective: "1000px" }}>
          <motion.div
            className="relative w-full"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateY: showPromo ? 180 : 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            {/* Front of card - Contact Information */}
            <div 
              className="w-full"
              style={{ backfaceVisibility: "hidden" }}
            >
              <Card className="p-6 space-y-3" data-testid="contact-card">
                    {/* Email */}
                    <a
                      href={`mailto:${card.email}`}
                      className="flex items-center gap-4 p-2.5 rounded-lg hover-elevate active-elevate-2 transition-all group"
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

                    {/* Phone - hide for Deskimo */}
                    {contact.phone && card.id !== 'deskimo' && (
                      <a
                        href={`tel:${contact.phone}`}
                        className="flex items-center gap-4 p-2.5 rounded-lg hover-elevate active-elevate-2 transition-all group"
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
                        href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-2.5 rounded-lg hover-elevate active-elevate-2 transition-all group"
                        data-testid="link-whatsapp"
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <img src="/whatsapp-icon.png" alt="WhatsApp" loading="lazy" decoding="async" className="w-5 h-5" />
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
                        className="flex items-center gap-4 p-2.5 rounded-lg hover-elevate active-elevate-2 transition-all group"
                        data-testid="link-linkedin"
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <img src="/linkedin-icon.png" alt="LinkedIn" loading="lazy" decoding="async" className="w-5 h-5" />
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
                      className="flex items-center gap-4 p-2.5 rounded-lg hover-elevate active-elevate-2 transition-all group"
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
            </div>

            {/* Back of card - Promotional Content */}
            {card.promo && (
              <div 
                className="absolute inset-0 w-full"
                style={{ 
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)"
                }}
              >
                <Card 
                  className="p-8 py-12 flex flex-col items-center justify-center cursor-pointer overflow-hidden relative"
                  style={{
                    background: card.id === 'sff' || card.id === 'sff-patrick'
                      ? "linear-gradient(135deg, #E63946 0%, #C1121F 100%)"
                      : card.id === 'deskimo'
                      ? "linear-gradient(135deg, #1E6FD9 0%, #1557B0 100%)"
                      : card.id === 'rentalready' || card.id === 'rentalready-patrick'
                      ? "linear-gradient(135deg, #3D4F6D 0%, #2C3A52 100%)"
                      : card.id === 'yield-properties' || card.id === 'yield-properties-crypto' || card.id === 'yield-interiors' || card.id === 'propera'
                      ? "#000000"
                      : "linear-gradient(135deg, #8B3A4A 0%, #6B2A3A 100%)"
                  }}
                  data-testid="promo-card"
                  onClick={handleFlip}
                >
                  {card.id === 'yield-properties-crypto' && (
                    <img 
                      src="/bitcoin-icon.png" 
                      alt="Bitcoin" 
                      loading="lazy"
                      decoding="async"
                      className="absolute w-40 h-40 opacity-20"
                      style={{ 
                        right: '-20px',
                        top: '-20px',
                        transform: 'rotate(-25deg)',
                        zIndex: 0
                      }}
                    />
                  )}
                  <div className="flex flex-col items-center justify-center space-y-6 text-white w-full relative z-10">
                    {/* Promo title */}
                    <div className="text-center space-y-2">
                      <h3 className="text-2xl font-bold tracking-tight">
                        {card.promo.title}
                      </h3>
                      <p className="text-sm opacity-95">
                        {card.promo.description}
                      </p>
                    </div>

                    {/* Promo Link Button */}
                    <a
                      href={card.promo.qrCodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                      data-testid="link-promo"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button
                        variant="secondary"
                        className="w-full bg-white text-foreground hover:bg-white/90 h-12 text-base font-semibold"
                        size="lg"
                      >
                        {card.id === 'deskimo' ? 'Get the app' : 'Visit Website'}
                        <ExternalLink className="w-5 h-5 ml-2" />
                      </Button>
                    </a>

                    {/* Voucher code or additional text */}
                    {card.promo.voucherCode && (
                      <div className="text-center space-y-2 mt-4">
                        {card.id === 'sff' || card.id === 'sff-patrick' || card.id === 'rentalready' || card.id === 'rentalready-patrick' || card.id === 'yield-properties' || card.id === 'yield-properties-crypto' || card.id === 'yield-interiors' || card.id === 'propera' ? (
                          <p className="text-sm opacity-95 max-w-xs mx-auto leading-relaxed whitespace-pre-line">
                            {card.promo.voucherCode}
                          </p>
                        ) : (
                          <>
                            <p className="text-xs uppercase tracking-wider opacity-90">
                              {card.id === 'guestready' || card.id === 'guestready-patrick' ? "15% off your next stay, use code" : "Voucher Code"}
                            </p>
                            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/30">
                              <code className="text-2xl font-mono font-bold tracking-wider">
                                {card.promo.voucherCode}
                              </code>
                            </div>
                          </>
                        )}
                      </div>
                    )}

                    {/* Tap hint */}
                    <p className="text-xs opacity-75 mt-4">
                      Tap to flip back
                    </p>
                  </div>
                </Card>
              </div>
            )}
          </motion.div>
        </div>

        {/* Tap hint - positioned below the flippable container */}
        {card.promo && !showPromo && (
          <div className="flex items-center justify-center">
            <div 
              className="flex items-center justify-center gap-2 text-foreground cursor-pointer hover-elevate active-elevate-2 px-6 py-3 rounded-lg border border-border bg-card transition-all"
              onClick={handleFlip}
              data-testid="button-show-promo"
            >
              <ChevronRight className="w-4 h-4" />
              <p className="text-sm font-medium">
                {card.id === 'sff' || card.id === 'sff-patrick' ? 'Tap to see more info on SFF' : 
                 card.id === 'propera' ? 'Tap to see more info on Propera' :
                 card.id === 'yield-properties' ? 'Interested in learning more?' :
                 card.id === 'yield-properties-crypto' ? 'Don\'t FOMO' :
                 card.id === 'yield-interiors' ? 'Reimagine your space' :
                 'Tap for exclusive offer'}
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
