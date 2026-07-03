import Types "../types/settings";
import SettingsLib "../lib/settings";

mixin (siteSettings : { var value : Types.SiteSettings }) {
  public query func getSiteSettings() : async Types.SiteSettings {
    SettingsLib.getSettings(siteSettings.value);
  };

  public shared func updateSiteSettings(settings : Types.SiteSettings) : async () {
    siteSettings.value := SettingsLib.updateSettings(siteSettings.value, settings);
  };
};
