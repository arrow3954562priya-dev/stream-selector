import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/src/components/icon";
import { ScreenHeader } from "@/src/components/header";
import { useMeta } from "@/src/api";
import { useT } from "@/src/i18n";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function CourseDetail() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ name: string; bg: string; route: string; cat?: string }>();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t, lang } = useT();
  const meta = useMeta();

  const name = String(params.name ?? "");
  const bg = String(params.bg ?? "");
  const route = String(params.route ?? "");

  const keyMap = new Map((meta.data?.eligibility_key ?? []).map((k) => [k.key, lang === "ta" ? k.ta : k.en]));
  const bgTokens = bg.split("/").map((x) => x.replace("*", "").trim()).filter(Boolean);

  const askVazhi = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const q =
      lang === "ta"
        ? `${name} பற்றி மேலும் சொல்லுங்கள். எனக்கு இது பொருத்தமா?`
        : `Tell me more about ${name}. Is it a good fit for me?`;
    router.push({ pathname: "/(tabs)/counselor", params: { prefill: q } });
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader title={String(params.cat ?? "")} subtitle={lang === "ta" ? "பாடநெறி விவரம்" : "Course detail"} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 120 }}
      >
        <View style={styles.iconWrap}>
          <Icon name="school" size={28} color={colors.onBrandPrimary} />
        </View>
        <Text style={styles.courseTitle}>{name}</Text>

        <View style={styles.card}>
          <View style={styles.cardHead}>
            <Icon name="book-education-outline" size={18} color={colors.brandPrimary} />
            <Text style={styles.cardLabel}>{t("background")}</Text>
          </View>
          <Text style={styles.cardValue}>{bg}</Text>
          {bgTokens.map((tk) =>
            keyMap.get(tk) ? (
              <View key={tk} style={styles.keyLine}>
                <View style={styles.keyBadge}>
                  <Text style={styles.keyBadgeText}>{tk}</Text>
                </View>
                <Text style={styles.keyText}>{keyMap.get(tk)}</Text>
              </View>
            ) : null,
          )}
        </View>

        <View style={styles.card}>
          <View style={styles.cardHead}>
            <Icon name="map-marker-path" size={18} color={colors.brandPrimary} />
            <Text style={styles.cardLabel}>{t("admission")}</Text>
          </View>
          <Text style={styles.cardValue}>{route}</Text>
        </View>

        <View style={styles.noteCard}>
          <Icon name="information-outline" size={16} color={colors.info} />
          <Text style={styles.noteText}>
            {lang === "ta" ? meta.data?.disclaimer_ta : meta.data?.disclaimer_en}
          </Text>
        </View>
      </ScrollView>

      {/* Sticky thumb-zone action */}
      <View style={[styles.sticky, { paddingBottom: insets.bottom + spacing.sm }]}>
        <Pressable testID="ask-vazhi-button" style={styles.askBtn} onPress={askVazhi}>
          <Icon name="robot-happy-outline" size={20} color={colors.onBrandPrimary} />
          <Text style={styles.askText}>
            {lang === "ta" ? "இது பற்றி வழியிடம் கேளுங்கள்" : "Ask Vazhi about this"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: c.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  courseTitle: { fontSize: 24, fontWeight: "800", color: c.onSurface, lineHeight: 31, marginBottom: spacing.lg },
  card: {
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  cardHead: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.sm },
  cardLabel: { fontSize: 12, fontWeight: "700", color: c.muted, textTransform: "uppercase", letterSpacing: 0.5 },
  cardValue: { fontSize: 18, fontWeight: "700", color: c.onSurface },
  keyLine: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.md },
  keyBadge: {
    minWidth: 40,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    backgroundColor: c.brandTertiary,
    alignItems: "center",
  },
  keyBadgeText: { fontSize: 11, fontWeight: "800", color: c.onBrandTertiary },
  keyText: { flex: 1, fontSize: 13, color: c.onSurfaceSecondary, lineHeight: 19 },

  noteCard: {
    flexDirection: "row",
    gap: spacing.sm,
    backgroundColor: c.surfaceTertiary,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  noteText: { flex: 1, fontSize: 12, color: c.onSurfaceTertiary, lineHeight: 18 },

  sticky: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: c.surface,
    borderTopWidth: 0.5,
    borderTopColor: c.divider,
  },
  askBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    backgroundColor: c.brandPrimary,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
  },
  askText: { color: c.onBrandPrimary, fontSize: 16, fontWeight: "700" },
}));
