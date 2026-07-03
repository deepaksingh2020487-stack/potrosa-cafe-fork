module {
  public type AdminUser = {
    username : Text;
    passwordHash : Text;
    role : AdminRole;
    createdAt : Nat;
  };

  public type AdminRole = {
    #admin;
    #staff;
  };

  public type AdminSession = {
    token : Text;
    username : Text;
    role : AdminRole;
    expiresAt : Nat;
  };

  public type AnalyticsOverview = {
    totalReservations : Nat;
    totalInquiries : Nat;
    totalReviews : Nat;
    pendingReviews : Nat;
    menuItemCount : Nat;
    galleryPhotoCount : Nat;
  };
};
