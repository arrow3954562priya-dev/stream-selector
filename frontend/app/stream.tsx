import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";

import { Icon } from "@/src/components/icon";
import { ScreenHeader } from "@/src/components/header";
import { useBoard, useCategories, useMeta } from "@/src/api";
import { useT } from "@/src/i18n";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function StreamScreen() {
  const params = useLocalSearchParams<{ board: string; code: string }>();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t, lang, pick } = useT();
  const board = useBoard(String(params.board));
  const meta = useMeta();
  const [selected, setSelected] = useState<number | null>(null);

  const stream = board.data?.streams.find((s) => s.code === params.code);
  const groups = stream ? (selected !== null ? stream.options[selected].groups : stream.groups) : [];
  const groupKey = groups.join(",");
  const cats = useCategories(groupKey || undefined);
  const L = (o: any, k: string) => o[`${k}_${lang}`];

  const maps = (meta.data?.groups ?? []).filter((g) => groups.includes(g.code));

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={stream ? L(stream, "name") : ""}
        subtitle={board.data ? L(board.data, "name") : undefined}
      />
      {board.isLoading ? (
        <ActivityIndicator color={colors.brandPrimary} style={{ marginTop: spacing["2xl"] }} />
      ) : !stream ? (
        <View style={styles.errorBox}>
          <Text style={styles.hint}>{t("loadError")}</Text>
          <Pressable testID="stream-retry" onPress={() => board.refetch()} style={styles.retryBtn}>
            <Text style={styles.retryText}>{t("retry")}</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          testID="stream-scroll"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing["2xl"] }}
        >
          {stream.group_codes ? (
            <View style={styles.codeBadge}>
              <Text style={styles.codeBadgeText}>
                {t("groupCodes")}: {stream.group_codes}
              </Text>
            </View>
          ) : null}

          <Text style={styles.label}>{t("coreSubjects")}</Text>
          <View style={styles.chips}>
            {(lang === "ta" ? stream.core_ta : stream.core_en).map((s) => (
              <View key={s} style={styles.coreChip}>
                <Text style={styles.coreChipText}>{s}</Text>
              </View>
            ))}
          </View>

          {stream.options.length ? (
            <>
              <Text style={styles.label}>{L(stream, "options_title")}</Text>
              <Text style={styles.hint}>{t("tapToRefine")}</Text>
              <View style={styles.chips}>
                {stream.options.map((o, i) => {
                  const on = selected === i;
                  return (
                    <Pressable
                      key={o.label_en}
                      testID={`stream-option-${i}`}
                      style={[styles.optChip, on && styles.optChipOn]}
                      onPress={() => {
                        Haptics.selectionAsync();
                        setSelected(on ? null : i);
                      }}
                    >
                      {on ? <Icon name="check" size={14} color={colors.onBrandPrimary} /> : null}
                      <Text style={[styles.optText, on && styles.optTextOn]}>{L(o, "label")}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </>
          ) : null}

          {maps.map((g) => (
            <View key={g.code} style={styles.mapCard}>
              <Text style={styles.mapLabel}>
                {t("quickMap")} · {g.code}
              </Text>
              <Text style={styles.mapText}>{lang === "ta" ? g.map_ta : g.map_en}</Text>
            </View>
          ))}

          <Text style={styles.recTitle}>{t("recommended")}</Text>
          {cats.isLoading ? (
            <ActivityIndicator color={colors.brandPrimary} style={{ marginTop: spacing.lg }} />
          ) : (
            <View style={{ gap: spacing.md }}>
              {cats.data?.categories.map((cat) => {
                const p = pick(cat, "title");
                return (
                  <Pressable
                    key={cat.code}
                    testID={`stream-category-${cat.code}`}
                    style={styles.catRow}
                    onPress={() => {
                      Haptics.selectionAsync();
                      router.push({ pathname: "/category/[code]", params: { code: cat.code, group: groupKey } });
                    }}
                  >
                    <View style={styles.catIcon}>
                      <Icon name={cat.icon as any} size={20} color={colors.onBrandTertiary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.catTitle} numberOfLines={1}>
                        {p.primary}
                      </Text>
                      <Text style={styles.catCount}>
                        {cat.course_count} {t("courses")}
                      </Text>
                    </View>
                    <Icon name="chevron-right" size={20} color={colors.muted} />
                  </Pressable>
                );
              })}
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  codeBadge: {
    alignSelf: "flex-start",
    backgroundColor: c.brandTertiary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    marginBottom: spacing.md,
  },
  codeBadgeText: { fontSize: 12, fontWeight: "800", color: c.onBrandTertiary },
  label: { fontSize: 15, fontWeight: "800", color: c.onSurface, marginTop: spacing.md, marginBottom: spacing.sm },
  hint: { fontSize: 12, color: c.muted, marginBottom: spacing.sm, lineHeight: 17 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  coreChip: {
    backgroundColor: c.surfaceSecondary,
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  coreChipText: { fontSize: 13, fontWeight: "700", color: c.onSurface },
  optChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: c.brandPrimary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 44,
    maxWidth: "100%",
  },
  errorBox: { alignItems: "center", padding: spacing.xl, gap: spacing.md },
  retryBtn: {
    backgroundColor: c.brandPrimary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  retryText: { color: c.onBrandPrimary, fontWeight: "700" },
  optChipOn: { backgroundColor: c.brandPrimary },
  optText: { fontSize: 13, fontWeight: "700", color: c.brandPrimary, flexShrink: 1 },
  optTextOn: { color: c.onBrandPrimary },
  mapCard: { backgroundColor: c.brandTertiary, borderRadius: radius.md, padding: spacing.lg, marginTop: spacing.lg },
  mapLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: c.onBrandTertiary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  mapText: { fontSize: 14, color: c.onBrandTertiary, lineHeight: 22 },
  recTitle: { fontSize: 18, fontWeight: "800", color: c.onSurface, marginTop: spacing.xl, marginBottom: spacing.md },
  catRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
  },
  catIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    backgroundColor: c.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
  },
  catTitle: { fontSize: 15, fontWeight: "700", color: c.onSurface },
  catCount: { fontSize: 12, color: c.brandPrimary, fontWeight: "700", marginTop: 2 },
}));
