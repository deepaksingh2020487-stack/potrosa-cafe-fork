import Types "../types/settings";

module {
  public type SiteSettings = Types.SiteSettings;

  public func getSettings(settings : SiteSettings) : SiteSettings {
    settings;
  };

  public func updateSettings(settings : SiteSettings, newSettings : SiteSettings) : SiteSettings {
    newSettings;
  };
};
