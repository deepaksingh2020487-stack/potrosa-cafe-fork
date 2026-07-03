import List "mo:core/List";
import Types "../types/review";
import ReviewLib "../lib/review";
import Time "mo:core/Time";
import Int "mo:core/Int";

mixin (
  reviews : List.List<Types.Review>,
  nextReviewId : { var value : Nat },
) {
  public query func listReviews() : async [Types.Review] {
    ReviewLib.listReviews(reviews);
  };

  public query func listApprovedReviews() : async [Types.Review] {
    ReviewLib.listApprovedReviews(reviews);
  };

  public shared func submitReview(input : Types.ReviewInput) : async Nat {
    let id = nextReviewId.value;
    nextReviewId.value := id + 1;
    let createdAt = Int.toNat(Time.now() / 1000000000);
    let review : Types.Review = {
      id;
      name = input.name;
      rating = input.rating;
      text = input.text;
      photo = input.photo;
      status = #pending;
      createdAt;
    };
    ReviewLib.addReview(reviews, review);
    id;
  };

  public shared func updateReviewStatus(id : Nat, status : Types.ReviewStatus) : async () {
    ReviewLib.updateStatus(reviews, id, status);
  };

  public shared func deleteReview(id : Nat) : async () {
    ReviewLib.deleteReview(reviews, id);
  };
};
