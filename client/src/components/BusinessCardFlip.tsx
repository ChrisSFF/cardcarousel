import { useState, useMemo, useEffect } from "react";
import type React from "react";
import { QRCodeSVG } from "qrcode.react";
import { BusinessCard } from "@shared/schema";
import { motion } from "framer-motion";
import { getContactInfo } from "@/data/cards";
import { useLocation } from "wouter";

interface BusinessCardFlipProps {
  card: BusinessCard;
  isActive: boolean;
}

export function BusinessCardFlip({ card, isActive }: BusinessCardFlipProps) {
  // Always start with front side showing
  const [isFlipped, setIsFlipped] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [rotationY, setRotationY] = useState(0);
  const contactInfo = getContactInfo(card.person);
  const [, navigate] = useLocation();
  
  // Reset flip state when card becomes active or when card changes
  useEffect(() => {
    setIsFlipped(false);
    setIsAnimating(false);
    setRotationY(0);
  }, [card.id, isActive]);
  
  // Add timestamp to URL so connection time is fixed when QR code is scanned
  // Use useMemo to ensure the timestamp is only generated once, preventing QR code flicker
  const timestamp = useMemo(() => Date.now(), [card.person, card.id]);
  const cardUrl = useMemo(() => {
    return `${window.location.origin}/${card.person}/${card.id}?t=${timestamp}`;
  }, [card.person, card.id, timestamp]);

  const handleTap = () => {
    if (isActive && card.promo) {
      setIsAnimating(true);
      setIsFlipped(!isFlipped);
    }
  };

  const handleNavigateToContact = (e: React.MouseEvent<HTMLDivElement | HTMLButtonElement>) => {
    e.stopPropagation();
    // Navigate without query params for in-app routing (query params only needed for QR code scans)
    navigate(`/${card.person}/${card.id}`);
  };
  
  // Control face visibility based on rotation progress
  // Front is visible when rotation < 90 degrees, back is visible when rotation > 90 degrees
  const showFront = rotationY < 90;
  const showBack = rotationY > 90;

  return (
    <div 
      className="relative w-full max-w-md mx-auto px-4 py-8"
      style={{ perspective: "1000px", height: "600px" }}
    >
      {/* Background overlay - visible during flip animation to hide cards below */}
      {(isFlipped || isAnimating) && (
        <div className="absolute inset-0 bg-background z-0" />
      )}
      
      <motion.div
        className="relative w-full h-full cursor-pointer z-10"
        style={{ transformStyle: "preserve-3d" }}
        initial={{ rotateY: 0 }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        onUpdate={(latest) => {
          if (typeof latest.rotateY === 'number') {
            setRotationY(Math.abs(latest.rotateY));
          }
        }}
        onAnimationComplete={() => setIsAnimating(false)}
        onClick={handleTap}
        data-testid={`card-${card.id}`}
      >
        {/* Front of card */}
        {showFront && (
          <div
            className="absolute inset-0 rounded-2xl bg-card shadow-xl"
            style={{ 
              backfaceVisibility: "hidden",
              zIndex: isFlipped ? 1 : 2
            }}
          >
          <div className="flex flex-col items-center justify-center h-full p-8 space-y-6">
            {/* Logo */}
            <div className="flex items-center justify-center h-24 w-full relative">
              {card.logoPlaceholder.startsWith('/') ? (
                <img 
                  src={card.logoPlaceholder} 
                  alt={card.company}
                  loading={isActive ? "eager" : "lazy"}
                  decoding="async"
                  className={`w-auto object-contain ${
                    card.id === 'sff' || card.id === 'sff-patrick' ? 'h-16' : 
                    card.id === 'propera' ? 'h-10' :
                    card.id === 'guestready' || card.id === 'guestready-patrick' || card.id === 'rentalready' || card.id === 'rentalready-patrick' ? 'h-20' : 
                    'h-20'
                  }`}
                />
              ) : card.logoPlaceholder === 'yield.' ? (
                <>
                  {card.id === 'yield-properties-crypto' && (
                    <img 
                      src="/bitcoin-icon.png" 
                      alt="Bitcoin" 
                      loading="lazy"
                      decoding="async"
                      className="absolute w-16 h-16 opacity-30"
                      style={{ 
                        right: 'calc(50% - 80px)',
                        top: '50%',
                        transform: 'translate(0, -50%) rotate(-25deg)',
                        zIndex: 0
                      }}
                    />
                  )}
                  <div 
                    className="text-4xl font-bold tracking-tight relative z-10"
                    style={{ 
                      color: 'rgb(26, 26, 26)',
                      fontFamily: 'League Spartan, sans-serif',
                      fontWeight: 700
                    }}
                  >
                    yield.
                  </div>
                </>
              ) : (
                <div className="text-2xl font-bold text-foreground tracking-tight">
                  {card.logoPlaceholder}
                </div>
              )}
            </div>

            {/* QR Code - Clickable */}
            <div 
              onClick={handleNavigateToContact}
              className="p-5 rounded-lg shadow-lg cursor-pointer hover:shadow-2xl transition-shadow" 
              style={{ backgroundColor: '#FFFFFF' }} 
              data-testid={`qr-code-${card.id}`}
            >
              <QRCodeSVG
                value={cardUrl}
                size={200}
                level="H"
                includeMargin={false}
                bgColor="#FFFFFF"
                fgColor="#000000"
              />
            </div>

            {/* Name and position */}
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-semibold text-foreground tracking-tight">
                {contactInfo ? `${contactInfo.firstName} ${contactInfo.lastName}` : 'Unknown'}
              </h2>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                {card.jobTitle}
              </p>
            </div>

            {/* View Contact Details Button */}
            <button
              onClick={handleNavigateToContact}
              className="text-sm text-primary hover:underline font-medium"
              data-testid={`link-contact-details-${card.id}`}
            >
              View Contact Details
            </button>

            {/* Tap hint */}
            {card.promo && (
              <p className="text-xs text-muted-foreground mt-4">
                {card.id === 'sff' || card.id === 'sff-patrick' ? 'Tap to see more info on SFF' : 
                 card.id === 'propera' ? 'Tap to see more info on Propera' :
                 card.id === 'yield-properties' ? 'Tap to see more info on Yield Properties' :
                 card.id === 'yield-properties-crypto' ? 'Tap for free consultation' :
                 card.id === 'yield-interiors' ? 'Tap to see more info on Yield Interiors' :
                 'Tap to see promotion'}
              </p>
            )}
          </div>
        </div>
        )}
        {/* Back of card - Promotional content */}
        {card.promo && showBack && (
          <div
            className="absolute inset-0 rounded-2xl shadow-xl overflow-hidden"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              zIndex: isFlipped ? 2 : 1,
              background: card.id === 'sff' || card.id === 'sff-patrick'
                ? "linear-gradient(135deg, #E63946 0%, #C1121F 100%)" // Red from Swiss flag
                : card.id === 'deskimo'
                ? "linear-gradient(135deg, #1E6FD9 0%, #1557B0 100%)" // Blue from Deskimo logo
                : card.id === 'rentalready' || card.id === 'rentalready-patrick'
                ? "linear-gradient(135deg, #3D4F6D 0%, #2C3A52 100%)" // Navy blue from RentalReady logo
                : card.id === 'yield-properties' || card.id === 'yield-properties-crypto' || card.id === 'yield-interiors' || card.id === 'propera'
                ? "#000000" // Black for Yield cards and Propera
                : "linear-gradient(135deg, #8B3A4A 0%, #6B2A3A 100%)", // Deep red from GuestReady logo
            }}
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
            <div className="flex flex-col items-center justify-center h-full p-8 space-y-6 text-white relative z-10">
              {/* Promo title */}
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold tracking-tight">
                  {card.promo.title}
                </h3>
                <p className="text-sm opacity-95">
                  {card.promo.description}
                </p>
              </div>

              {/* Promo QR Code */}
              <div className={card.id === 'yield-properties' || card.id === 'yield-properties-crypto' || card.id === 'yield-interiors' || card.id === 'propera' ? "bg-black p-5 rounded-lg shadow-lg" : "bg-white p-5 rounded-lg shadow-lg"} data-testid={`promo-qr-${card.id}`}>
                <QRCodeSVG
                  value={card.promo.qrCodeUrl}
                  size={180}
                  level="H"
                  includeMargin={false}
                  bgColor={card.id === 'yield-properties' || card.id === 'yield-properties-crypto' || card.id === 'yield-interiors' || card.id === 'propera' ? "#000000" : "#FFFFFF"}
                  fgColor={card.id === 'yield-properties' || card.id === 'yield-properties-crypto' || card.id === 'yield-interiors' || card.id === 'propera' ? "#FFFFFF" : "#000000"}
                />
              </div>

              {/* Voucher code or additional text */}
              {card.promo.voucherCode && (
                <div className="text-center space-y-2 mt-4">
                  {card.id === 'sff' || card.id === 'sff-patrick' || card.id === 'propera' || card.id === 'rentalready' || card.id === 'rentalready-patrick' || card.id === 'yield-properties' || card.id === 'yield-properties-crypto' || card.id === 'yield-interiors' ? (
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
          </div>
        )}
      </motion.div>
    </div>
  );
}
