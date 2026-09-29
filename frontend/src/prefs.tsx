import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

import { storage } from "@/src/utils/storage";
import { ColorScheme, SchemeOverrideContext, setColorScheme } from "@/src/theme";

export type ThemeMode = "light" | "dark" | "system";
export type Lang = "en" | "ta";

const THEME_KEY = "pref.themeMode";
const LANG_KEY = "pref.lang";

type PrefsValue = {
  themeMode: ThemeMode;
  setThemeMode: (m: ThemeMode) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  ready: boolean;
};

const PrefsContext = createContext<PrefsValue | null>(null);

function applyTheme(mode: ThemeMode) {
  setColorScheme(mode === "system" ? null : mode);
}

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>("system");
  const [lang, setLangState] = useState<Lang>("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const savedTheme = (await storage.getItem<ThemeMode>(THEME_KEY, "system")) ?? "system";
      const savedLang = (await storage.getItem<Lang>(LANG_KEY, "en")) ?? "en";
      setThemeModeState(savedTheme);
      setLangState(savedLang);
      applyTheme(savedTheme);
      setReady(true);
    })();
  }, []);

  const setThemeMode = useCallback((m: ThemeMode) => {
    setThemeModeState(m);
    applyTheme(m);
    storage.setItem(THEME_KEY, m);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    storage.setItem(LANG_KEY, l);
  }, []);

  const override: ColorScheme | null = themeMode === "system" ? null : themeMode;

  return (
    <PrefsContext.Provider value={{ themeMode, setThemeMode, lang, setLang, ready }}>
      <SchemeOverrideContext.Provider value={override}>{children}</SchemeOverrideContext.Provider>
    </PrefsContext.Provider>
  );
}

export function usePrefs(): PrefsValue {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs must be used within PrefsProvider");
  return ctx;
}
