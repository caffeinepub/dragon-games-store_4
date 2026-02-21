import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Principal "mo:core/Principal";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type Platform = { #PC; #Xbox; #PlayStation };

  module Platform {
    public func toText(p : Platform) : Text {
      switch (p) {
        case (#PC) { "PC" };
        case (#Xbox) { "Xbox" };
        case (#PlayStation) { "PlayStation" };
      };
    };
  };

  type Game = {
    id : Nat;
    title : Text;
    priceRupees : Float;
    platform : Platform;
    posterUrl : Text;
    trailerUrl : Text;
    description : Text;
    onSale : Bool;
  };

  public type UserProfile = {
    name : Text;
  };

  let games = Map.empty<Nat, Game>();
  var nextGameId = 0;

  // Initialize auth system. This must be the first statement!
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func addGame(
    title : Text,
    priceRupees : Float,
    platform : Platform,
    posterUrl : Text,
    trailerUrl : Text,
    description : Text,
    onSale : Bool,
  ) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add games");
    };

    let gameId = nextGameId;
    nextGameId += 1;

    let game : Game = {
      id = gameId;
      title;
      priceRupees;
      platform;
      posterUrl;
      trailerUrl;
      description;
      onSale;
    };

    games.add(gameId, game);
    gameId;
  };

  public shared ({ caller }) func updateGame(
    id : Nat,
    title : Text,
    priceRupees : Float,
    platform : Platform,
    posterUrl : Text,
    trailerUrl : Text,
    description : Text,
    onSale : Bool,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update games");
    };

    let game : Game = {
      id;
      title;
      priceRupees;
      platform;
      posterUrl;
      trailerUrl;
      description;
      onSale;
    };

    games.add(id, game);
  };

  public shared ({ caller }) func deleteGame(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete games");
    };

    if (not games.containsKey(id)) {
      Runtime.trap("Game not found");
    };

    games.remove(id);
  };

  public shared ({ caller }) func toggleSaleStatus(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can toggle sale status");
    };

    switch (games.get(id)) {
      case (null) { Runtime.trap("Game not found") };
      case (?game) {
        let updatedGame = {
          game with
          onSale = not game.onSale;
        };
        games.add(id, updatedGame);
      };
    };
  };

  public query ({ caller }) func getGame(id : Nat) : async ?Game {
    games.get(id);
  };

  public query ({ caller }) func getAllGames() : async [Game] {
    games.values().toArray();
  };
};
