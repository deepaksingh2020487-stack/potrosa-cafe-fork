import Map "mo:core/Map";
import List "mo:core/List";
import Types "../types/admin";
import AdminLib "../lib/admin";
import MenuTypes "../types/menu";
import GalleryTypes "../types/gallery";
import ReservationTypes "../types/reservation";
import InquiryTypes "../types/inquiry";
import ReviewTypes "../types/review";

mixin (
  adminUsers : Map.Map<Text, Types.AdminUser>,
  adminSessions : Map.Map<Text, Types.AdminSession>,
  nextAdminId : { var value : Nat },
  reservations : List.List<ReservationTypes.Reservation>,
  inquiries : List.List<InquiryTypes.Inquiry>,
  reviews : List.List<ReviewTypes.Review>,
  menuItems : List.List<MenuTypes.MenuItem>,
  galleryPhotos : List.List<GalleryTypes.GalleryPhoto>,
) {
  public shared func adminLogin(username : Text, password : Text) : async ?Types.AdminSession {
    AdminLib.login(adminUsers, adminSessions, username, password);
  };

  public shared func adminLogout(token : Text) : async () {
    AdminLib.logout(adminSessions, token);
  };

  public query func validateAdminSession(token : Text) : async ?Types.AdminSession {
    AdminLib.validateSession(adminSessions, token);
  };

  public shared func createAdminUser(username : Text, passwordHash : Text, role : Types.AdminRole) : async () {
    AdminLib.createAdmin(adminUsers, username, passwordHash, role);
  };

  public shared func deleteAdminUser(username : Text) : async () {
    AdminLib.deleteAdmin(adminUsers, username);
  };

  public query func listAdminUsers() : async [Types.AdminUser] {
    AdminLib.listAdmins(adminUsers);
  };

  public query func getAnalyticsOverview() : async Types.AnalyticsOverview {
    let reservationCount = reservations.toArray().size();
    let inquiryCount = inquiries.toArray().size();
    let reviewCount = reviews.toArray().size();
    let pendingReviewCount = reviews.filter(func(r : ReviewTypes.Review) : Bool { r.status == #pending }).toArray().size();
    let menuItemCount = menuItems.toArray().size();
    let galleryPhotoCount = galleryPhotos.toArray().size();
    AdminLib.getAnalytics(reservationCount, inquiryCount, reviewCount, pendingReviewCount, menuItemCount, galleryPhotoCount);
  };
};
