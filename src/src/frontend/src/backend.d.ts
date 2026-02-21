import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Game {
    id: bigint;
    title: string;
    description: string;
    platform: Platform;
    trailerUrl: string;
    priceRupees: number;
    posterUrl: string;
    onSale: boolean;
}
export interface UserProfile {
    name: string;
}
export enum Platform {
    PC = "PC",
    Xbox = "Xbox",
    PlayStation = "PlayStation"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addGame(title: string, priceRupees: number, platform: Platform, posterUrl: string, trailerUrl: string, description: string, onSale: boolean): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteGame(id: bigint): Promise<void>;
    getAllGames(): Promise<Array<Game>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getGame(id: bigint): Promise<Game | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    toggleSaleStatus(id: bigint): Promise<void>;
    updateGame(id: bigint, title: string, priceRupees: number, platform: Platform, posterUrl: string, trailerUrl: string, description: string, onSale: boolean): Promise<void>;
}
