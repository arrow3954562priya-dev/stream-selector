import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";

import { Icon } from "@/src/components/icon";
import { ScreenHeader } from "@/src/components/header";
import { Stream, useBoard, useBoards } from "@/src/api";
import { useT } from "@/src/i18n";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function BoardScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t, lang } = useT();
  const board = useBoard(String(code));
  const boards = useBoards();
  const L = (o: any, k: string) => o[`${k}_${lang}`];
  const b = board.data;

  // Group streams under their section headings (Academic / Vocational / Science ...).
  const sections: { title: string; items: Stream[] }[] = [];
  b?.streams.forEach((s) => {
    const title = L(s, "section");
    const last = sections[sections.length - 1];
    if (last && last.title === title) last.items.push(s);
    else sections.push({ title, items: [s] });
  });

  return (
    <View style={styles.screen}>
      <ScreenHeader title={b ? L(b, "name") : ""} subtitle={b ? L(b, "short") : undefined} />
      {board.isLoading ? (
        <ActivityIndicator color={colors.brandPrimary} style={{ marginTop: spacing["2xl"] }} />
      ) : board.isError || !b ? (
        <View style={styles.errorBox}>
          <Text style={styles.muted}>{t("loadError")}</Text>
          <Pressable testID="board-retry" onPress={() => board.refetch()} style={styles.retryBtn}>
            <Text style={styles.retryText}>{t("retry")}</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          testID="board-scroll"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing["2xl"] }}
        >
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>{t("boardStructure")}</Text>
            <Text style={styles.infoText}>{L(b, "structure")}</Text>
            <View style={styles.authRow}>
              <Icon name="shield-check" size={16} color={colors.onBrandTertiary} />
              <Text style={styles.authText}>
                {L(b, "authority")} · {b.website}
              </Text>
            </View>
          </View>

          <Text style={styles.pickTitle}>{t("pickStream")}</Text>
          {sections.map((sec) => (
            <View key={sec.title} style={{ marginBottom: spacing.lg }}>
              <Text style={styles.section}>{sec.title}</Text>
              <View style={{ gap: spacing.md }}>
                {sec.items.map((s) => (
                  <Pressable
                    key={s.code}
                    testID={`stream-card-${s.code}`}
                    style={styles.streamCard}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      router.push({ pathname: "/stream", params: { board: b.code, code: s.code } });
                    }}
                  >
                    <View style={styles.streamIcon}>
                      <Icon name={s.icon as any} size={24} color={colors.onBrandPrimary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.streamName}>{L(s, "name")}</Text>
                      <Text style={styles.streamSubs} numberOfLines={2}>
                        {(lang === "ta" ? s.core_ta : s.core_en).join(" + ")}
                      </Text>
                      {s.group_codes ? (
                        <Text style={styles.codes}>
                          {t("groupCodes")}: {s.group_codes}
                        </Text>
                      ) : null}
                    </View>
                    <Icon name="chevron-right" size={22} color={colors.muted} />
                  </Pressable>
                ))}
              </View>
            </View>
          ))}

          {L(b, "note") ? (
            <View style={styles.noteCard}>
              <Icon name="lightbulb-on-outline" size={18} color={colors.brandPrimary} />
              <Text style={styles.noteText}>{L(b, "note")}</Text>
            </View>
          ) : null}

          {boards.data ? (
            <View testID="board-comparison" style={{ marginTop: spacing.lg }}>
              <Text style={styles.pickTitle}>{t("compareBoards")}</Text>
              {boards.data.comparison.map((row) => (
                <View key={row.feature_en} style={styles.cmpCard}>
                  <Text style={styles.cmpFeature}>{row[`feature_${lang}`]}</Text>
                  {(["TN", "CBSE"] as const).map((bc) => (
                    <View key={bc} style={[styles.cmpRow, bc === b.code && styles.cmpRowActive]}>
                      <Text style={styles.cmpBoard}>{bc === "TN" ? t("stateBoard") : "CBSE"}</Text>
                      <Text style={styles.cmpText}>{row[`${bc}_${lang}`]}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          ) : null}
        </ScrollView>
      )}
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  muted: { color: c.muted },
  errorBox: { alignItems: "center", padding: spacing.xl, gap: spacing.md },
  retryBtn: {
    backgroundColor: c.brandPrimary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  retryText: { color: c.onBrandPrimary, fontWeight: "700" },
  infoCard: { backgroundColor: c.brandTertiary, borderRadius: radius.md, padding: spacing.lg },
  infoLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: c.onBrandTertiary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  infoText: { fontSize: 14, color: c.onBrandTertiary, lineHeight: 21 },
  authRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: spacing.md },
  authText: { flex: 1, fontSize: 12, fontWeight: "700", color: c.onBrandTertiary },
  pickTitle: { fontSize: 18, fontWeight: "800", color: c.onSurface, marginTop: spacing.xl, marginBottom: spacing.md },
  section: {
    fontSize: 12,
    fontWeight: "800",
    color: c.brandPrimary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  streamCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
  },
  streamIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    backgroundColor: c.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
  streamName: { fontSize: 15, fontWeight: "700", color: c.onSurface },
  streamSubs: { fontSize: 12, color: c.muted, marginTop: 2, lineHeight: 17 },
  codes: { fontSize: 11, fontWeight: "700", color: c.brandPrimary, marginTop: 4 },
  noteCard: {
    flexDirection: "row",
    gap: spacing.sm,
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
  },
  noteText: { flex: 1, fontSize: 13, color: c.onSurface, lineHeight: 19 },
  cmpCard: {
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  cmpFeature: { fontSize: 14, fontWeight: "800", color: c.onSurface },
  cmpRow: { borderLeftWidth: 3, borderLeftColor: c.border, paddingLeft: spacing.sm },
  cmpRowActive: { borderLeftColor: c.brandPrimary },
  cmpBoard: { fontSize: 11, fontWeight: "800", color: c.brandPrimary, textTransform: "uppercase" },
  cmpText: { fontSize: 13, color: c.onSurface, lineHeight: 19, marginTop: 2 },
}));
