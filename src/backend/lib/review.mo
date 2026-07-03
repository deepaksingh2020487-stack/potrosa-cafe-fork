import List "mo:core/List";
import Types "../types/review";

module {
  public type Review = Types.Review;
  public type ReviewInput = Types.ReviewInput;
  public type ReviewStatus = Types.ReviewStatus;

  public func listReviews(reviews : List.List<Review>) : [Review] {
    reviews.toArray();
  };

  public func listApprovedReviews(reviews : List.List<Review>) : [Review] {
    reviews.filter(func(r : Review) : Bool { r.status == #approved }).toArray();
  };

  public func addReview(reviews : List.List<Review>, review : Review) : () {
    reviews.add(review);
  };

  public func updateStatus(reviews : List.List<Review>, id : Nat, status : ReviewStatus) : () {
    reviews.mapInPlace(func(r : Review) : Review {
      if (r.id == id) { { r with status = status } } else { r }
    });
  };

  public func deleteReview(reviews : List.List<Review>, id : Nat) : () {
    let filtered = reviews.filter(func(r : Review) : Bool { r.id != id });
    reviews.clear();
    reviews.addAll(filtered.values());
  };
};
