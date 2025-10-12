import { Mail, Phone, Linkedin, Globe, Download, MessageCircle, ChevronRight, ExternalLink } from "lucide-react";
import { ContactInfo, BusinessCard } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { getLocationInfo, formatConnectionNote } from "@/utils/geolocation";
import { motion, AnimatePresence, PanInfo } from "framer-motion";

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

  // Swipe handling
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleDragEnd = (e: any, { offset, velocity }: PanInfo) => {
    const swipe = swipePower(offset.x, velocity.x);

    if (card.promo) {
      if (swipe < -swipeConfidenceThreshold && !showPromo) {
        setShowPromo(true);
      } else if (swipe > swipeConfidenceThreshold && showPromo) {
        setShowPromo(false);
      }
    }
  };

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
        {/* Header with profile - Always visible */}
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

        {/* Swipeable content area - fixed container */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {!showPromo ? (
              <motion.div
                key="contact"
                initial={{ x: 0 }}
                animate={{ x: 0 }}
                exit={{ x: -400, opacity: 0 }}
                transition={{ duration: 0.3 }}
                drag={card.promo ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={handleDragEnd}
                className="w-full"
              >
                <div className="space-y-4">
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

                    {/* Phone - hide for Deskimo */}
                    {contact.phone && card.id !== 'deskimo' && (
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

                  {/* Swipe hint - only show if there's a promo */}
                  {card.promo && (
                    <div 
                      className="flex items-center justify-center gap-2 text-muted-foreground cursor-pointer hover-elevate active-elevate-2 p-2 rounded-lg transition-all"
                      onClick={() => setShowPromo(true)}
                      data-testid="button-show-promo"
                    >
                      <p className="text-xs">
                        {card.id === 'sff' ? 'For more info on SFF, swipe left' : 'Swipe left for exclusive offer'}
                      </p>
                      <ChevronRight className="w-4 h-4 animate-pulse" />
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="promo"
                initial={{ x: 400, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 400, opacity: 0 }}
                transition={{ duration: 0.3 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={handleDragEnd}
                className="w-full"
              >
                <div className="space-y-4">
                  {/* Promo card */}
                  {card.promo && (
                    <div
                      className="rounded-2xl shadow-xl p-8"
                      style={{
                        background: card.id === 'sff' 
                          ? "linear-gradient(135deg, #E63946 0%, #C1121F 100%)"
                          : card.id === 'deskimo'
                          ? "linear-gradient(135deg, #1E6FD9 0%, #1557B0 100%)"
                          : card.id === 'rentalready'
                          ? "linear-gradient(135deg, #3D4F6D 0%, #2C3A52 100%)"
                          : "linear-gradient(135deg, #8B3A4A 0%, #6B2A3A 100%)",
                      }}
                    >
                      <div className="flex flex-col items-center justify-center space-y-6 text-white">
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
                            {card.id === 'sff' || card.id === 'rentalready' ? (
                              <p className="text-sm opacity-95 max-w-xs mx-auto leading-relaxed whitespace-pre-line">
                                {card.promo.voucherCode}
                              </p>
                            ) : (
                              <>
                                <p className="text-xs uppercase tracking-wider opacity-90">
                                  {card.id === 'guestready' ? "15% off your next stay, use code" : "Voucher Code"}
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
                      </div>
                    </div>
                  )}

                  {/* Swipe hint */}
                  <div 
                    className="flex items-center justify-center gap-2 text-white cursor-pointer hover:opacity-100 transition-all p-2 rounded-lg"
                    onClick={() => setShowPromo(false)}
                    data-testid="button-show-contact"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180 animate-pulse" />
                    <p className="text-xs opacity-90">Swipe right for contact details</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Download button and Connection Note - Always visible below swipeable area */}
        {!showPromo && (
          <>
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

            {connectionNote && (
              <Card className="p-4 bg-muted/50">
                <p className="text-sm text-muted-foreground text-center italic whitespace-pre-line">
                  {connectionNote}
                </p>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}
