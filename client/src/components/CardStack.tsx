import { useState, useEffect } from "react";
import { BusinessCard } from "@shared/schema";
import { BusinessCardFlip } from "./BusinessCardFlip";
import { motion, PanInfo } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

interface CardStackProps {
  cards: BusinessCard[];
}

export function CardStack({ cards: initialCards }: CardStackProps) {
  const [cards, setCards] = useState(initialCards);
  const [exitDirection, setExitDirection] = useState(0);
  const [renderVersion, setRenderVersion] = useState(0);
  
  // Reset cards when initialCards prop changes (e.g., switching between people)
  useEffect(() => {
    setCards(initialCards);
    setExitDirection(0);
    setRenderVersion(0);
  }, [initialCards]);
  
  // Preload all card logos and profile image
  const logoUrls = cards.map(card => card.logoPlaceholder).filter(url => url.startsWith('/'));
  const allImageUrls = [...logoUrls, '/profile.jpg'];
  const imagesLoaded = useImagePreloader(allImageUrls);

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleDragEnd = (e: any, { offset, velocity }: PanInfo) => {
    const swipe = swipePower(offset.x, velocity.x);

    // Check if swipe is strong enough or offset is large enough
    if (swipe > swipeConfidenceThreshold || Math.abs(offset.x) > 100) {
      // Determine direction
      setExitDirection(offset.x > 0 ? 1 : -1);
      
      // Move the top card to the bottom of the stack after animation
      setTimeout(() => {
        setCards((prev) => {
          const [topCard, ...rest] = prev;
          return [...rest, topCard];
        });
        setExitDirection(0);
        setRenderVersion(v => v + 1);
      }, 300);
    }
  };

  // Only render 2 cards: current and next (no cards behind to bleed through)
  // But during exit animation, only show the exiting card
  const MAX_VISIBLE_CARDS = 2;
  const cardsToShow = exitDirection !== 0 ? 1 : MAX_VISIBLE_CARDS;
  const visibleCards = cards.slice(0, cardsToShow);

  return (
    <div className="relative w-full" data-testid="card-stack">
      <div className="relative h-[600px] w-full bg-background">
        {/* Render cards in reverse order so top card is rendered last (on top) */}
        {visibleCards.map((card, index) => {
          const isTopCard = index === 0;
          const offset = index * 8; // Vertical offset for stacking effect
          const scale = 1 - index * 0.05; // Scale down next card slightly
          const opacity = 1; // Both cards fully visible

          return (
            <motion.div
              key={`${card.id}-${index}-${renderVersion}`}
              className="absolute inset-0"
              style={{
                zIndex: MAX_VISIBLE_CARDS - index,
              }}
              initial={false}
              animate={{
                y: offset,
                scale: scale,
                opacity: opacity,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
            >
              {isTopCard && exitDirection !== 0 ? (
                // Animating out
                <motion.div
                  drag={isTopCard ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.7}
                  onDragEnd={handleDragEnd}
                  initial={{ x: 0, rotate: 0 }}
                  animate={{
                    x: exitDirection * 500,
                    rotate: exitDirection * 20,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                >
                  <BusinessCardFlip card={card} isActive={true} />
                </motion.div>
              ) : (
                // Normal state
                <motion.div
                  drag={isTopCard ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.7}
                  onDragEnd={isTopCard ? handleDragEnd : undefined}
                  whileDrag={isTopCard ? { scale: 1.05, cursor: "grabbing" } : {}}
                >
                  <BusinessCardFlip card={card} isActive={isTopCard} />
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Swipe hint */}
      <p className="text-center text-xs text-muted-foreground mt-6">
        Swipe to show next card
      </p>
    </div>
  );
}
