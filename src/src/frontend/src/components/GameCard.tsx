import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Game } from "../backend";
import { ShoppingCart } from "lucide-react";

interface GameCardProps {
  game: Game;
  onClick: () => void;
}

export default function GameCard({ game, onClick }: GameCardProps) {
  const whatsappUrl = `https://wa.me/918757242995?text=Hi,%20I%20want%20to%20buy%20${encodeURIComponent(game.title)}%20for%20₹${game.priceRupees}`;

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(whatsappUrl, "_blank");
  };

  const platformText = game.platform === "PlayStation" ? "PS" : game.platform;

  return (
    <Card
      className="overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 group relative"
      onClick={onClick}
    >
      <div className="relative">
        <img
          src={game.posterUrl}
          alt={game.title}
          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Sale badge - top left */}
        {game.onSale && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-primary text-primary-foreground text-sm font-bold px-3 py-1 shadow-lg">
              SALE!
            </Badge>
          </div>
        )}

        {/* Platform badge - top right */}
        <div className="absolute top-3 right-3">
          <Badge variant="secondary" className="text-xs font-semibold">
            {platformText}
          </Badge>
        </div>

        {/* Price badge - bottom right corner */}
        <div className="absolute bottom-3 right-3">
          <div className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-xl shadow-lg">
            ₹{game.priceRupees}/-
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-bold text-lg line-clamp-1">{game.title}</h3>
        <Button
          size="lg"
          className="w-full gap-2 font-semibold text-base"
          onClick={handleBuyNow}
        >
          <ShoppingCart className="h-5 w-5" />
          Buy Now
        </Button>
      </div>
    </Card>
  );
}
