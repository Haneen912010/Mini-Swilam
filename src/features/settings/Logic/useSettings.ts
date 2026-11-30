
import { useState } from "react";
import type { AppSettings } from "./settings.types";
import { getSettings, saveSettings } from "./settings.storage";

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(getSettings);


  function updateSetting<K extends keyof AppSettings>(
    key: K,
    value: AppSettings[K]
  ) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  function saveChanges() {
    saveSettings(settings);
  }

  return { settings, updateSetting, saveChanges };
}
