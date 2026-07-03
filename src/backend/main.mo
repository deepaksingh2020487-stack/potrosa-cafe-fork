import Map "mo:core/Map";
import List "mo:core/List";
import MixinViews "mo:caffeineai-data-viewer/MixinViews";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Storage "mo:caffeineai-object-storage/Storage";

import MenuTypes "types/menu";
import GalleryTypes "types/gallery";
import ReservationTypes "types/reservation";
import InquiryTypes "types/inquiry";
import ReviewTypes "types/review";
import SettingsTypes "types/settings";
import AdminTypes "types/admin";

import MenuMixin "mixins/menu-api";
import GalleryMixin "mixins/gallery-api";
import ReservationMixin "mixins/reservation-api";
import InquiryMixin "mixins/inquiry-api";
import ReviewMixin "mixins/review-api";
import SettingsMixin "mixins/settings-api";
import AdminMixin "mixins/admin-api";

actor {
  let menuCategories : List.List<MenuTypes.MenuCategory>;
  let menuItems : List.List<MenuTypes.MenuItem>;
  let galleryPhotos : List.List<GalleryTypes.GalleryPhoto>;
  let reservations : List.List<ReservationTypes.Reservation>;
  let inquiries : List.List<InquiryTypes.Inquiry>;
  let reviews : List.List<ReviewTypes.Review>;
  let adminUsers : Map.Map<Text, AdminTypes.AdminUser>;
  let adminSessions : Map.Map<Text, AdminTypes.AdminSession>;
  let siteSettings : { var value : SettingsTypes.SiteSettings };
  let nextMenuId : { var value : Nat };
  let nextGalleryId : { var value : Nat };
  let nextReservationId : { var value : Nat };
  let nextInquiryId : { var value : Nat };
  let nextReviewId : { var value : Nat };
  let nextAdminId : { var value : Nat };

  include MixinViews();
  include MixinObjectStorage();

  include MenuMixin(menuCategories, menuItems, nextMenuId);
  include GalleryMixin(galleryPhotos, nextGalleryId);
  include ReservationMixin(reservations, nextReservationId);
  include InquiryMixin(inquiries, nextInquiryId);
  include ReviewMixin(reviews, nextReviewId);
  include SettingsMixin(siteSettings);
  include AdminMixin(adminUsers, adminSessions, nextAdminId, reservations, inquiries, reviews, menuItems, galleryPhotos);
};
