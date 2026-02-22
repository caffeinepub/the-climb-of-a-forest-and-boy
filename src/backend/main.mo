import Map "mo:core/Map";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  type Score = {
    caller : Principal;
    height : Nat;
  };

  module Score {
    public func compare(score1 : Score, score2 : Score) : Order.Order {
      Nat.compare(score2.height, score1.height);
    };
  };

  let scoreStore = Map.empty<Principal, Nat>();

  public shared ({ caller }) func saveScore(height : Nat) : async () {
    switch (scoreStore.get(caller)) {
      case (?existingHeight) {
        if (existingHeight >= height) { Runtime.trap("New height must beat old high score. ") };
      };
      case (null) {};
    };
    scoreStore.add(caller, height);
  };

  public query ({ caller }) func getScore() : async Nat {
    switch (scoreStore.get(caller)) {
      case (null) { 0 };
      case (?score) { score };
    };
  };

  public query func getLeaderboard() : async [Score] {
    scoreStore.toArray().map(func((caller, height)) { { caller; height } }).sort();
  };
};
