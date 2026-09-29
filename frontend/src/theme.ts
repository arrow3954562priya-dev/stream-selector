// Design tokens for Pathway / Vazhikatti. Light + Dark, warm terracotta accent.
// Keys mirror the "color" block of /app/design_guidelines.json.

import { createContext, useContext, useMemo } from "react";
import { Appearance, StyleSheet, useColorScheme } from "react-native";

export type ColorScheme = "light" | "dark";

const light = {
  surface: "#FCFBF9",
  onSurface: "#1C1A18",
  surfaceSecondary: "#F4F2EE",
  onSurfaceSecondary: "#383531",
  surfaceTertiary: "#EAE7E1",
  onSurfaceTertiary: "#54504A",
  surfaceInverse: "#262422",
  onSurfaceInverse: "#F9F8F6",
  muted: "#78736B",

  brand: "#D45D3C",
  onBrand: "#FFFFFF",
  brandPrimary: "#D45D3C",
  onBrandPrimary: "#FFFFFF",
  brandSecondary: "#E88165",
  onBrandSecondary: "#FFFFFF",
  brandTertiary: "#F9DED6",
  onBrandTertiary: "#8F361C",

  success: "#327A54",
  onSuccess: "#FFFFFF",
  warning: "#C78222",
  onWarning: "#FFFFFF",
  error: "#B83A3A",
  onError: "#FFFFFF",
  info: "#4A6C7A",
  onInfo: "#FFFFFF",

  border: "#E5E1DA",
  borderStrong: "#C2BCB3",
  divider: "#EFEBE4",
};

const dark: typeof light = {
  surface: "#181615",
  onSurface: "#F7F5F2",
  surfaceSecondary: "#24211F",
  onSurfaceSecondary: "#DCD7D1",
  surfaceTertiary: "#2E2A28",
  onSurfaceTertiary: "#A8A39C",
  surfaceInverse: "#EAE7E1",
  onSurfaceInverse: "#1C1A18",
  muted: "#8A847C",

  brand: "#E67353",
  onBrand: "#FFFFFF",
  brandPrimary: "#E67353",
  onBrandPrimary: "#FFFFFF",
  brandSecondary: "#F09A81",
  onBrandSecondary: "#FFFFFF",
  brandTertiary: "#47241A",
  onBrandTertiary: "#FADCD4",

  success: "#44A873",
  onSuccess: "#FFFFFF",
  warning: "#E69C30",
  onWarning: "#FFFFFF",
  error: "#DE5454",
  onError: "#FFFFFF",
  info: "#6692A3",
  onInfo: "#FFFFFF",

  border: "#3A3633",
  borderStrong: "#5C5652",
  divider: "#2A2725",
};

export type ThemeColors = typeof light;

export const defaultScheme = "light" satisfies ColorScheme;

export const themes: { light: ThemeColors; dark?: ThemeColors } = { light, dark };

export function setColorScheme(scheme: ColorScheme | null) {
  Appearance.setColorScheme?.(scheme ?? "unspecified");
}

setColorScheme?.(themes.dark ? null : defaultScheme);

// A user override for the color scheme. `null` means "follow the device".
// Provided by PrefsProvider so the in-app toggle works on web AND native
// (Appearance.setColorScheme is a no-op on react-native-web).
export const SchemeOverrideContext = createContext<ColorScheme | null>(null);

export function useTheme(): { scheme: ColorScheme; colors: ThemeColors } {
  const override = useContext(SchemeOverrideContext);
  const system = useColorScheme();
  const resolved = override ?? (system && themes[system] ? system : defaultScheme);
  const scheme: ColorScheme = themes[resolved] ? resolved : defaultScheme;
  return { scheme, colors: themes[scheme] ?? themes.light };
}

export function makeStyles<T extends StyleSheet.NamedStyles<T> | StyleSheet.NamedStyles<any>>(
  factory: (colors: ThemeColors) => T & StyleSheet.NamedStyles<any>,
): () => T {
  return function useStyles(): T {
    const { colors } = useTheme();
    return useMemo(() => StyleSheet.create(factory(colors)), [colors]);
  };
}

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, "2xl": 32, "3xl": 48 } as const;
export const radius = { sm: 6, md: 12, lg: 20, pill: 999 } as const;
