import { CardCarousel } from "@/components/CardCarousel";
import { businessCards } from "@/data/cards";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-full">
        <CardCarousel cards={businessCards} />
      </div>
    </div>
  );
}
