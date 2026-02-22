import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";

module {
  type OldPlatform = { #PC; #Xbox; #PlayStation };

  type OldGame = {
    id : Nat;
    title : Text;
    priceRupees : Float;
    platform : OldPlatform;
    posterUrl : Text;
    trailerUrl : Text;
    description : Text;
    onSale : Bool;
  };

  type OldActor = {
    games : Map.Map<Nat, OldGame>;
    userProfiles : Map.Map<Principal, { name : Text }>;
    nextGameId : Nat;
  };

  public func run(old : OldActor) : OldActor {
    old;
  };
};
