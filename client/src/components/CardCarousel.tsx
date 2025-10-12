import { useState, useEffect } from "react";
import { BusinessCard } from "@shared/schema";
import { BusinessCardFlip } from "./BusinessCardFlip";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

interface CardCarouselProps {
  cards: BusinessCard[];
}

export function CardCarousel({ cards }: CardCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  
  // Preload all card logos and profile image
  const logoUrls = cards.map(card => card.logoPlaceholder).filter(url => url.startsWith('/'));
  const allImageUrls = [...logoUrls, '/profile.jpg'];
  const imagesLoaded = useImagePreloader(allImageUrls);

  const swipeConfidenceThreshold = 3000; // Lowered for easier swiping
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    const newIndex = currentIndex + newDirection;
    if (newIndex >= 0 && newIndex < cards.length) {
      setDirection(newDirection);
      setCurrentIndex(newIndex);
    }
  };

  const handleDragEnd = (e: any, { offset, velocity }: PanInfo) => {
    const swipe = swipePower(offset.x, velocity.x);

    // Also check for simple offset threshold for slow swipes
    if (swipe < -swipeConfidenceThreshold || offset.x < -50) {
      paginate(1);
    } else if (swipe > swipeConfidenceThreshold || offset.x > 50) {
      paginate(-1);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div className="relative w-full" data-testid="card-carousel">
      {/* Card container */}
      <div className="relative h-[600px] w-full">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="absolute inset-0"
          >
            <BusinessCardFlip
              card={cards[currentIndex]}
              isActive={true}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center items-center gap-2 mt-6" data-testid="pagination-dots">
        {cards.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-8 bg-primary"
                : "w-2 bg-border hover-elevate"
            }`}
            aria-label={`Go to card ${index + 1}`}
            data-testid={`dot-${index}`}
          />
        ))}
      </div>

      {/* Swipe hint */}
      <p className="text-center text-xs text-muted-foreground mt-4">
        Swipe left or right to switch cards
      </p>
    </div>
  );
}
