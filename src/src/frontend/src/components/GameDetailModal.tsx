import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Game } from "../backend";
import { ShoppingCart, X } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getYouTubeEmbedUrl, isYouTubeUrl } from "@/lib/youtube";

interface GameDetailModalProps {
  game: Game | null;
  open: boolean;
  onClose: () => void;
}

export default function GameDetailModal({
  game,
  open,
  onClose,
}: GameDetailModalProps) {
  if (!game) return null;

  const whatsappUrl = `https://wa.me/918757242995?text=Hi,%20I%20want%20to%20buy%20${encodeURIComponent(game.title)}%20for%20₹${game.priceRupees}`;

  const handleBuyNow = () => {
    window.open(whatsappUrl, "_blank");
  };

  const platformText = game.platform === "PlayStation" ? "PS" : game.platform;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <ScrollArea className="max-h-[90vh]">
          <div className="relative">
            {/* Header with close button */}
            <DialogHeader className="absolute top-0 left-0 right-0 z-10 p-6 bg-gradient-to-b from-black/70 to-transparent">
              <div className="flex items-start justify-between">
                <DialogTitle className="text-white text-2xl font-bold pr-8">
                  {game.title}
                </DialogTitle>
              </div>
            </DialogHeader>

            {/* Game poster */}
            <div className="relative">
              <img
                src={game.posterUrl}
                alt={game.title}
                className="w-full h-96 object-cover"
              />
              
              {/* Badges on poster */}
              <div className="absolute top-6 right-6 flex gap-2">
                {game.onSale && (
                  <Badge className="bg-primary text-primary-foreground text-sm font-bold px-3 py-1.5 shadow-lg">
                    SALE!
                  </Badge>
                )}
                <Badge variant="secondary" className="text-sm font-semibold">
                  {platformText}
                </Badge>
              </div>

              {/* Price badge */}
              <div className="absolute bottom-6 right-6">
                <div className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-bold text-3xl shadow-lg">
                  ₹{game.priceRupees}/-
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Trailer video */}
              {game.trailerUrl && (
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">Trailer</h3>
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    {isYouTubeUrl(game.trailerUrl) ? (
                      <iframe
                        className="w-full h-full"
                        src={getYouTubeEmbedUrl(game.trailerUrl) || ''}
                        title={`${game.title} Trailer`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <video
                        controls
                        className="w-full h-full"
                        src={game.trailerUrl}
                      >
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {game.description}
                </p>
              </div>

              {/* Buy button */}
              <Button
                size="lg"
                className="w-full gap-2 font-bold text-lg py-6"
                onClick={handleBuyNow}
              >
                <ShoppingCart className="h-6 w-6" />
                Buy Now via WhatsApp
              </Button>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
