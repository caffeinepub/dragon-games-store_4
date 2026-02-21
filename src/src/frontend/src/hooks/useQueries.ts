import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";
import type { Game, Platform, UserProfile } from "../backend";

// Get all games (public)
export function useGetAllGames() {
  const { actor, isFetching } = useActor();
  return useQuery<Game[]>({
    queryKey: ["games"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGames();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get single game (public)
export function useGetGame(id: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Game | null>({
    queryKey: ["game", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getGame(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

// Check if caller is admin
export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get caller user profile
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

// Save user profile
export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Actor not available");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

// Add game (admin only)
export function useAddGame() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (game: {
      title: string;
      priceRupees: number;
      platform: Platform;
      posterUrl: string;
      trailerUrl: string;
      description: string;
      onSale: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addGame(
        game.title,
        game.priceRupees,
        game.platform,
        game.posterUrl,
        game.trailerUrl,
        game.description,
        game.onSale
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["games"] });
    },
  });
}

// Update game (admin only)
export function useUpdateGame() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (game: {
      id: bigint;
      title: string;
      priceRupees: number;
      platform: Platform;
      posterUrl: string;
      trailerUrl: string;
      description: string;
      onSale: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateGame(
        game.id,
        game.title,
        game.priceRupees,
        game.platform,
        game.posterUrl,
        game.trailerUrl,
        game.description,
        game.onSale
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["games"] });
    },
  });
}

// Delete game (admin only)
export function useDeleteGame() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteGame(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["games"] });
    },
  });
}

// Toggle sale status (admin only)
export function useToggleSaleStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.toggleSaleStatus(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["games"] });
    },
  });
}
