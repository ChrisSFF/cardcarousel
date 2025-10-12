import { useEffect } from "react";
import { CardStack } from "@/components/CardStack";
import { businessCards } from "@/data/cards";

export default function Home() {
  useEffect(() => {
    // Prevent scrolling when on home page (including mobile)
    const originalStyle = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };

    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = '0';
    document.body.style.width = '100%';
    document.documentElement.style.overflow = 'hidden';
    
    // Prevent touch move events on mobile
    const preventScroll = (e: TouchEvent) => {
      e.preventDefault();
    };
    
    document.addEventListener('touchmove', preventScroll, { passive: false });
    
    return () => {
      // Restore scrolling when leaving home page
      document.body.style.overflow = originalStyle.overflow;
      document.body.style.position = originalStyle.position;
      document.body.style.top = originalStyle.top;
      document.body.style.width = originalStyle.width;
      document.documentElement.style.overflow = '';
      document.removeEventListener('touchmove', preventScroll);
    };
  }, []);

  return (
    <div className="h-screen bg-background flex items-center justify-center overflow-hidden touch-none">
      <div className="w-full">
        <CardStack cards={businessCards} />
      </div>
    </div>
  );
}
