import { useState, useMemo } from "react";
import { useGetAllGames, useIsCallerAdmin } from "../hooks/useQueries";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import GameCard from "../components/GameCard";
import GameDetailModal from "../components/GameDetailModal";
import LoginButton from "../components/LoginButton";
import type { Game } from "../backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Settings, Heart, Gamepad2, Search, RefreshCw } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { SiPlaystation, SiSteam } from "react-icons/si";

interface HomePageProps {
  onNavigateToAdmin: () => void;
}

export default function HomePage({ onNavigateToAdmin }: HomePageProps) {
  const { data: games = [], isLoading, isFetching } = useGetAllGames();
  const { data: isAdmin } = useIsCallerAdmin();
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const isAuthenticated = !!identity;

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ["games"] });
  };

  // Filter games by search query
  const filteredGames = useMemo(() => {
    if (!searchQuery.trim()) return games;
    
    const query = searchQuery.toLowerCase();
    return games.filter((game) =>
      game.title.toLowerCase().includes(query)
    );
  }, [games, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <img
                src="/assets/generated/dgs-logo.dim_200x80.png-transparent"
                alt="Dragon Games Store"
                className="h-12 w-auto"
              />
            </div>

            {/* Platform logos */}
            <div className="flex items-center gap-6">
              <SiPlaystation className="h-8 w-8 text-foreground" />
              <Gamepad2 className="h-8 w-8 text-foreground" />
              <SiSteam className="h-8 w-8 text-foreground" />
            </div>

            {/* Auth and admin button */}
            <div className="flex items-center gap-3">
              <LoginButton />
              {isAuthenticated && isAdmin && (
                <Button
                  onClick={onNavigateToAdmin}
                  variant="outline"
                  className="gap-2"
                >
                  <Settings className="h-4 w-4" />
                  Admin Panel
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-12">
        {/* About section */}
        <section className="mb-12 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Welcome to Dragon Games Store
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Your trusted gaming partner for over 3 years! With 10,000+ successful
            game orders and a loyal customer base of 5,600+ gamers, we've built
            the highest trust ratings on Instagram, WhatsApp, and Facebook. We
            deliver genuine digital game keys for PC, Xbox, and PlayStation at
            unbeatable prices.
          </p>
        </section>

        {/* Games grid */}
        <section>
          {/* Search bar and controls */}
          <div className="mb-8 max-w-2xl mx-auto">
            <div className="flex gap-3 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search games by title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-base"
                />
              </div>
              <Button
                onClick={handleRefresh}
                variant="outline"
                size="icon"
                className="h-12 w-12 shrink-0"
                disabled={isFetching}
                title="Refresh games"
              >
                <RefreshCw className={`h-5 w-5 ${isFetching ? "animate-spin" : ""}`} />
              </Button>
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-sm text-muted-foreground">
                {games.length} {games.length === 1 ? "game" : "games"} in catalog
              </p>
              {searchQuery && (
                <p className="text-sm text-muted-foreground">
                  {filteredGames.length} {filteredGames.length === 1 ? "result" : "results"} found
                </p>
              )}
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">Loading games...</p>
            </div>
          ) : filteredGames.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">
                {searchQuery
                  ? `No games found matching "${searchQuery}"`
                  : "No games available yet. Check back soon!"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredGames.map((game) => (
                <GameCard
                  key={game.id.toString()}
                  game={game}
                  onClick={() => setSelectedGame(game)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Trust content section */}
        <section className="mt-20 -mx-4 sm:mx-0">
          <div className="bg-primary text-primary-foreground py-16 px-6 sm:rounded-xl">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Why Choose Dragon Games Store?
              </h2>
              <p className="text-lg md:text-xl leading-relaxed opacity-95">
                Dragon Games Store is a trusted platform for buying digital game keys. 
                With over 3 years in the industry, 10,000+ successful orders, and a 
                thriving community of 5,600+ satisfied customers, we have earned the 
                highest trust ratings on Instagram, WhatsApp, and Facebook. We guarantee 
                genuine game keys for PC, Xbox, and PlayStation at competitive prices 
                with reliable customer support.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="space-y-2">
                  <div className="text-4xl font-bold">3+</div>
                  <div className="text-base opacity-90">Years of Experience</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold">10,000+</div>
                  <div className="text-base opacity-90">Successful Orders</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold">5,600+</div>
                  <div className="text-base opacity-90">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-20">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">
            © 2026. Built with <Heart className="inline h-4 w-4 text-primary fill-primary" /> using{" "}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {/* Game detail modal */}
      <GameDetailModal
        game={selectedGame}
        open={!!selectedGame}
        onClose={() => setSelectedGame(null)}
      />
    </div>
  );
}
