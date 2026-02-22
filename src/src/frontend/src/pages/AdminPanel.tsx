import { useState } from "react";
import {
  useGetAllGames,
  useAddGame,
  useUpdateGame,
  useDeleteGame,
  useToggleSaleStatus,
} from "../hooks/useQueries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ArrowLeft, Plus, Pencil, Trash2, Tag, X } from "lucide-react";
import type { Game } from "../backend";
import { Platform } from "../backend";

interface AdminPanelProps {
  onNavigateToHome: () => void;
}

export default function AdminPanel({ onNavigateToHome }: AdminPanelProps) {
  const { data: games = [], isLoading } = useGetAllGames();
  const addGame = useAddGame();
  const updateGame = useUpdateGame();
  const deleteGame = useDeleteGame();
  const toggleSale = useToggleSaleStatus();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [deletingGameId, setDeletingGameId] = useState<bigint | null>(null);

  // Form state
  const [formData, setFormData] = useState<{
    title: string;
    priceRupees: string;
    platform: Platform;
    posterUrl: string;
    trailerUrl: string;
    description: string;
    onSale: boolean;
  }>({
    title: "",
    priceRupees: "",
    platform: Platform.PC,
    posterUrl: "",
    trailerUrl: "",
    description: "",
    onSale: false,
  });

  const [imagePreview, setImagePreview] = useState<string>("");

  const resetForm = () => {
    setFormData({
      title: "",
      priceRupees: "",
      platform: Platform.PC,
      posterUrl: "",
      trailerUrl: "",
      description: "",
      onSale: false,
    });
    setImagePreview("");
    setShowAddForm(false);
    setEditingGame(null);
  };

  const handleEdit = (game: Game) => {
    setFormData({
      title: game.title,
      priceRupees: game.priceRupees.toString(),
      platform: game.platform,
      posterUrl: game.posterUrl,
      trailerUrl: game.trailerUrl,
      description: game.description,
      onSale: game.onSale,
    });
    setImagePreview(game.posterUrl);
    setEditingGame(game);
    setShowAddForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const price = parseFloat(formData.priceRupees);
    if (isNaN(price) || price <= 0) {
      toast.error("Please enter a valid price");
      return;
    }

    try {
      if (editingGame) {
        await updateGame.mutateAsync({
          id: editingGame.id,
          title: formData.title,
          priceRupees: price,
          platform: formData.platform,
          posterUrl: formData.posterUrl,
          trailerUrl: formData.trailerUrl,
          description: formData.description,
          onSale: formData.onSale,
        });
        toast.success("Game updated successfully!");
      } else {
        await addGame.mutateAsync({
          title: formData.title,
          priceRupees: price,
          platform: formData.platform,
          posterUrl: formData.posterUrl,
          trailerUrl: formData.trailerUrl,
          description: formData.description,
          onSale: formData.onSale,
        });
        toast.success("Game added successfully!");
      }
      resetForm();
    } catch (error) {
      console.error("Failed to save game:", error);
      toast.error("Failed to save game. Please try again.");
    }
  };

  const handleDelete = async () => {
    if (!deletingGameId) return;

    try {
      await deleteGame.mutateAsync(deletingGameId);
      toast.success("Game deleted successfully!");
      setDeletingGameId(null);
    } catch (error) {
      console.error("Failed to delete game:", error);
      toast.error("Failed to delete game. Please try again.");
    }
  };

  const handleToggleSale = async (gameId: bigint) => {
    try {
      await toggleSale.mutateAsync(gameId);
      toast.success("Sale status updated!");
    } catch (error) {
      console.error("Failed to toggle sale status:", error);
      toast.error("Failed to update sale status.");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be less than 2MB");
      return;
    }

    // Check file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData({ ...formData, posterUrl: base64String });
        setImagePreview(base64String);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Failed to read image:", error);
      toast.error("Failed to read image file");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                onClick={onNavigateToHome}
                variant="ghost"
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Store
              </Button>
              <h1 className="text-2xl font-bold">Admin Panel</h1>
            </div>
            <Button onClick={() => setShowAddForm(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Add New Game
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Game Management</CardTitle>
            <CardDescription>
              Add, edit, or remove games from your store ({games.length} {games.length === 1 ? "game" : "games"} total)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Loading games...</p>
              </div>
            ) : games.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">
                  No games yet. Click "Add New Game" to get started!
                </p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Platform</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Sale Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {games.map((game) => (
                    <TableRow key={game.id.toString()}>
                      <TableCell className="font-medium">{game.title}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {game.platform === "PlayStation" ? "PS" : game.platform}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-semibold">
                        ₹{game.priceRupees}/-
                      </TableCell>
                      <TableCell>
                        <Button
                          variant={game.onSale ? "default" : "outline"}
                          size="sm"
                          className="gap-2"
                          onClick={() => handleToggleSale(game.id)}
                          disabled={toggleSale.isPending}
                        >
                          {game.onSale ? (
                            <>
                              <Tag className="h-3 w-3" />
                              On Sale
                            </>
                          ) : (
                            <>
                              <X className="h-3 w-3" />
                              Not on Sale
                            </>
                          )}
                        </Button>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(game)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => setDeletingGameId(game.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Add/Edit Game Dialog */}
      <Dialog open={showAddForm} onOpenChange={(open) => !open && resetForm()}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingGame ? "Edit Game" : "Add New Game"}
            </DialogTitle>
            <DialogDescription>
              {editingGame
                ? "Update the game details below"
                : "Fill in the details to add a new game to your store"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price (₹) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.priceRupees}
                    onChange={(e) =>
                      setFormData({ ...formData, priceRupees: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="platform">Platform *</Label>
                  <Select
                    value={formData.platform}
                    onValueChange={(value) =>
                      setFormData({ ...formData, platform: value as Platform })
                    }
                  >
                    <SelectTrigger id="platform">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PC">PC</SelectItem>
                      <SelectItem value="Xbox">Xbox</SelectItem>
                      <SelectItem value="PlayStation">PlayStation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="posterUrl">Poster Image *</Label>
                <div className="space-y-3">
                  {/* File upload */}
                  <div>
                    <Input
                      id="posterFile"
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="cursor-pointer"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Upload an image (max 2MB) or enter a URL below
                    </p>
                  </div>
                  
                  {/* URL input */}
                  <Input
                    id="posterUrl"
                    type="text"
                    value={formData.posterUrl}
                    onChange={(e) =>
                      setFormData({ ...formData, posterUrl: e.target.value })
                    }
                    placeholder="Or paste image URL: https://example.com/poster.jpg"
                  />
                  
                  {/* Image preview */}
                  {imagePreview && (
                    <div className="relative rounded-lg overflow-hidden border border-border">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-48 object-cover"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={() => {
                          setFormData({ ...formData, posterUrl: "" });
                          setImagePreview("");
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="trailerUrl">Trailer Video URL *</Label>
                <Input
                  id="trailerUrl"
                  type="url"
                  value={formData.trailerUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, trailerUrl: e.target.value })
                  }
                  placeholder="YouTube URL or direct video link"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Supports YouTube links (youtube.com, youtu.be) and direct video URLs
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={4}
                  required
                />
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="onSale"
                  checked={formData.onSale}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, onSale: checked })
                  }
                />
                <Label htmlFor="onSale" className="cursor-pointer">
                  Mark as on sale (shows SALE badge)
                </Label>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={resetForm}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={addGame.isPending || updateGame.isPending}
              >
                {addGame.isPending || updateGame.isPending
                  ? "Saving..."
                  : editingGame
                    ? "Update Game"
                    : "Add Game"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={!!deletingGameId}
        onOpenChange={(open) => !open && setDeletingGameId(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Game</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this game? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeletingGameId(null)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteGame.isPending}
            >
              {deleteGame.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
