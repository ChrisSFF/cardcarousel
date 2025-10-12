import { useEffect } from "react";
import { CardStack } from "@/components/CardStack";
import { businessCards } from "@/data/cards";

export default function Home() {
  useEffect(() => {
    // Prevent scrolling when on home page
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    
    return () => {
      // Restore scrolling when leaving home page
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, []);

  return (
    <div className="h-screen bg-background flex items-center justify-center overflow-hidden">
      <div className="w-full">
        <CardStack cards={businessCards} />
      </div>
    </div>
  );
}
