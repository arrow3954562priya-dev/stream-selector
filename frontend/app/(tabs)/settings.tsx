import { router } from "expo-router";
import { ScrollView, Text, View, Pressable } from "react-native";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/src/components/icon";
import { useMeta } from "@/src/api";
import { useT } from "@/src/i18n";
import { ThemeMode, Lang, usePrefs } from "@/src/prefs";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function Settings() {
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t, lang } = useT();
  const { themeMode, setThemeMode, lang: curLang, setLang } = usePrefs();
  const meta = useMeta();

  const themeOptions: { key: ThemeMode; icon: string; label: string }[] = [
    { key: "light", icon: "white-balance-sunny", label: t("light") },
    { key: "dark", icon: "weather-night", label: t("dark") },
    { key: "system", icon: "cellphone", label: t("system") },
  ];
  const langOptions: { key: Lang; label: string }[] = [
    { key: "en", label: "English" },
    { key: "ta", label: "தமிழ்" },
  ];

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.lg, paddingBottom: spacing["2xl"] }}
      >
        <Text style={styles.title}>{t("settings")}</Text>

        {/* Appearance */}
        <Text style={styles.section}>{t("appearance")}</Text>
        <View style={styles.segment}>
          {themeOptions.map((opt) => {
            const active = themeMode === opt.key;
            return (
              <Pressable
                key={opt.key}
                testID={`theme-${opt.key}`}
                style={[styles.segmentItem, active && styles.segmentActive]}
                onPress={() => {
                  Haptics.selectionAsync();
                  setThemeMode(opt.key);
                }}
              >
                <Icon name={opt.icon as any} size={20} color={active ? colors.onBrandPrimary : colors.onSurfaceSecondary} />
                <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{opt.label}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Language */}
        <Text style={styles.section}>{t("language")}</Text>
        <View style={styles.segment}>
          {langOptions.map((opt) => {
            const active = curLang === opt.key;
            return (
              <Pressable
                key={opt.key}
                testID={`lang-${opt.key}`}
                style={[styles.segmentItem, active && styles.segmentActive]}
                onPress={() => {
                  Haptics.selectionAsync();
                  setLang(opt.key);
                }}
              >
                <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{opt.label}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Mobile Test QR Code */}
        <Text style={styles.section}>{t("testOnMobile")}</Text>
        <Pressable
          testID="settings-mobile-qr-button"
          style={styles.mobileQrCard}
          onPress={() => {
            Haptics.selectionAsync();
            router.push("/mobile-qr");
          }}
        >
          <View style={styles.mobileQrIconWrap}>
            <Icon name="qrcode-scan" size={24} color={colors.onBrandTertiary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.mobileQrTitle}>{t("mobileQrTitle")}</Text>
            <Text style={styles.mobileQrSub} numberOfLines={2}>{t("mobileQrSub")}</Text>
          </View>
          <Icon name="chevron-right" size={22} color={colors.muted} />
        </Pressable>

        {/* Eligibility key */}
        <Text style={styles.section}>{t("eligibilityKey")}</Text>
        <View style={styles.card}>
          {meta.data?.eligibility_key.map((k, i) => (
            <View key={k.key} style={[styles.keyRow, i > 0 && styles.keyRowBorder]}>
              <View style={styles.keyBadge}>
                <Text style={styles.keyBadgeText}>{k.key}</Text>
              </View>
              <Text style={styles.keyText}>{lang === "ta" ? k.ta : k.en}</Text>
            </View>
          ))}
        </View>

        {/* About / disclaimer */}
        <Text style={styles.section}>{t("about")}</Text>
        <View style={styles.card}>
          <Text style={styles.aboutTitle}>{t("disclaimer")}</Text>
          <Text style={styles.aboutText}>
            {lang === "ta" ? meta.data?.disclaimer_ta : meta.data?.disclaimer_en}
          </Text>
        </View>

        <Text style={styles.foot}>{t("poweredNote")}</Text>
      </ScrollView>
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  title: { fontSize: 28, fontWeight: "800", color: c.onSurface, marginBottom: spacing.lg },
  section: {
    fontSize: 13,
    fontWeight: "700",
    color: c.muted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  segment: {
    flexDirection: "row",
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    padding: spacing.xs,
    gap: spacing.xs,
  },
  segmentItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
  },
  segmentActive: { backgroundColor: c.brandPrimary },
  segmentText: { fontSize: 14, fontWeight: "600", color: c.onSurfaceSecondary },
  segmentTextActive: { color: c.onBrandPrimary },

  mobileQrCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
  },
  mobileQrIconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    backgroundColor: c.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
  },
  mobileQrTitle: { fontSize: 15, fontWeight: "700", color: c.onSurface },
  mobileQrSub: { fontSize: 12, color: c.muted, marginTop: 2, lineHeight: 17 },

  card: {
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
  },
  keyRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.sm },
  keyRowBorder: { borderTopWidth: 0.5, borderTopColor: c.divider },
  keyBadge: {
    minWidth: 44,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    backgroundColor: c.brandTertiary,
    alignItems: "center",
  },
  keyBadgeText: { fontSize: 12, fontWeight: "800", color: c.onBrandTertiary },
  keyText: { flex: 1, fontSize: 13, color: c.onSurfaceSecondary, lineHeight: 20 },

  aboutTitle: { fontSize: 14, fontWeight: "700", color: c.onSurface, marginBottom: spacing.sm },
  aboutText: { fontSize: 13, color: c.onSurfaceSecondary, lineHeight: 20 },

  foot: { fontSize: 11, color: c.muted, textAlign: "center", marginTop: spacing.xl, lineHeight: 17 },
}));
