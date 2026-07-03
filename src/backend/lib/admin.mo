import List "mo:core/List";
import Map "mo:core/Map";
import Types "../types/admin";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Iter "mo:core/Iter";

module {
  public type AdminUser = Types.AdminUser;
  public type AdminRole = Types.AdminRole;
  public type AdminSession = Types.AdminSession;
  public type AnalyticsOverview = Types.AnalyticsOverview;

  public func login(admins : Map.Map<Text, AdminUser>, sessions : Map.Map<Text, AdminSession>, username : Text, password : Text) : ?AdminSession {
    switch (admins.get(username)) {
      case (?user) {
        if (user.passwordHash == password) {
          let token = username # "-" # Time.now().toText();
          let session : AdminSession = {
            token;
            username;
            role = user.role;
            expiresAt = Int.toNat(Time.now() / 1000000000) + 86400;
          };
          sessions.add(token, session);
          ?session;
        } else {
          null;
        };
      };
      case null { null };
    };
  };

  public func logout(sessions : Map.Map<Text, AdminSession>, token : Text) : () {
    sessions.remove(token);
  };

  public func validateSession(sessions : Map.Map<Text, AdminSession>, token : Text) : ?AdminSession {
    switch (sessions.get(token)) {
      case (?session) {
        let now = Int.toNat(Time.now() / 1000000000);
        if (session.expiresAt > now) {
          ?session;
        } else {
          sessions.remove(token);
          null;
        };
      };
      case null { null };
    };
  };

  public func createAdmin(admins : Map.Map<Text, AdminUser>, username : Text, passwordHash : Text, role : AdminRole) : () {
    let user : AdminUser = {
      username;
      passwordHash;
      role;
      createdAt = Int.toNat(Time.now() / 1000000000);
    };
    admins.add(username, user);
  };

  public func deleteAdmin(admins : Map.Map<Text, AdminUser>, username : Text) : () {
    admins.remove(username);
  };

  public func listAdmins(admins : Map.Map<Text, AdminUser>) : [AdminUser] {
    admins.values().toArray();
  };

  public func getAnalytics(
    reservations : Nat,
    inquiries : Nat,
    reviews : Nat,
    pendingReviews : Nat,
    menuItems : Nat,
    galleryPhotos : Nat,
  ) : AnalyticsOverview {
    {
      totalReservations = reservations;
      totalInquiries = inquiries;
      totalReviews = reviews;
      pendingReviews = pendingReviews;
      menuItemCount = menuItems;
      galleryPhotoCount = galleryPhotos;
    };
  };
};
