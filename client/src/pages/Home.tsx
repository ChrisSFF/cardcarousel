import { CardStack } from "@/components/CardStack";
import { businessCards } from "@/data/cards";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center overflow-hidden">
      <div className="w-full">
        <CardStack cards={businessCards} />
      </div>
    </div>
  );
}
