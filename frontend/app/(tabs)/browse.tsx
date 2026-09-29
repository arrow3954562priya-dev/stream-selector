import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/src/components/icon";
import { Category, useCategories, useMeta } from "@/src/api";
import { useT } from "@/src/i18n";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function Browse() {
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t, lang, pick } = useT();
  const meta = useMeta();
  const [group, setGroup] = useState<string | undefined>(undefined);
  const cats = useCategories(group);

  const chips = [
    { code: undefined as string | undefined, label: t("all") },
    ...(meta.data?.groups ?? []).map((g) => ({
      code: g.code,
      label: lang === "ta" ? g.name_ta : g.name_en,
    })),
  ];

  const renderCard = ({ item: cat }: { item: Category }) => {
    const p = pick(cat, "title");
    return (
      <Pressable
        testID={`browse-category-${cat.code}`}
        style={styles.row}
        onPress={() => {
          Haptics.selectionAsync();
          router.push(group ? `/category/${cat.code}?group=${group}` : `/category/${cat.code}`);
        }}
      >
        <View style={styles.rowIcon}>
          <Icon name={cat.icon as any} size={22} color={colors.onBrandTertiary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.rowTitle} numberOfLines={1}>
            {p.primary}
          </Text>
          <Text style={styles.rowSub} numberOfLines={1}>
            {p.secondary}
          </Text>
          <Text style={styles.rowCount}>
            {cat.course_count} {cat.course_count === 1 ? t("course") : t("courses")}
          </Text>
        </View>
        <Icon name="chevron-right" size={22} color={colors.muted} />
      </Pressable>
    );
  };

  return (
    <View style={styles.screen}>
      {/* Sticky header + filter chips */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <Text style={styles.headerTitle}>{t("allFields")}</Text>
        <Text style={styles.headerSub}>{t("filterByGroup")}</Text>
        <Pressable
          testID="browse-search-bar"
          style={styles.searchBar}
          onPress={() => {
            Haptics.selectionAsync();
            router.push("/search");
          }}
        >
          <Icon name="magnify" size={18} color={colors.muted} />
          <Text style={styles.searchText}>{t("searchPlaceholder")}</Text>
        </Pressable>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipRow}
          contentContainerStyle={styles.chipRowContent}
        >
          {chips.map((chip) => {
            const active = chip.code === group;
            return (
              <Pressable
                key={chip.code ?? "all"}
                testID={`group-chip-${chip.code ?? "all"}`}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => {
                  Haptics.selectionAsync();
                  setGroup(chip.code);
                }}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]} numberOfLines={1}>
                  {chip.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {cats.isLoading ? (
        <ActivityIndicator color={colors.brandPrimary} style={{ marginTop: spacing["2xl"] }} />
      ) : cats.isError ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{t("loadError")}</Text>
          <Pressable testID="browse-retry" onPress={() => cats.refetch()} style={styles.retryBtn}>
            <Text style={styles.retryText}>{t("retry")}</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          testID="browse-list"
          data={cats.data?.categories ?? []}
          keyExtractor={(c) => c.code}
          renderItem={renderCard}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            padding: spacing.lg,
            paddingTop: spacing.md,
            paddingBottom: spacing["2xl"],
            gap: spacing.md,
          }}
        />
      )}
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  header: {
    backgroundColor: c.surface,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    borderBottomWidth: 0.5,
    borderBottomColor: c.divider,
  },
  headerTitle: { fontSize: 26, fontWeight: "800", color: c.onSurface },
  headerSub: { fontSize: 13, color: c.muted, marginTop: 2 },
  chipRow: { marginTop: spacing.md },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: c.surfaceTertiary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    height: 44,
    marginTop: spacing.md,
  },
  searchText: { flex: 1, fontSize: 14, color: c.muted },
  chipRowContent: { gap: spacing.sm, paddingRight: spacing.lg },
  chip: {
    flexShrink: 0,
    height: 36,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: c.surfaceTertiary,
    borderWidth: 1,
    borderColor: c.border,
    alignItems: "center",
    justifyContent: "center",
  },
  chipActive: { backgroundColor: c.brandPrimary, borderColor: c.brandPrimary },
  chipText: { fontSize: 13, fontWeight: "600", color: c.onSurfaceTertiary },
  chipTextActive: { color: c.onBrandPrimary },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
  },
  rowIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    backgroundColor: c.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
  },
  rowTitle: { fontSize: 15, fontWeight: "700", color: c.onSurface },
  rowSub: { fontSize: 12, color: c.muted, marginTop: 2 },
  rowCount: { fontSize: 12, color: c.brandPrimary, fontWeight: "700", marginTop: spacing.xs },

  errorBox: { alignItems: "center", padding: spacing.xl, gap: spacing.md },
  errorText: { color: c.muted },
  retryBtn: {
    backgroundColor: c.brandPrimary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  retryText: { color: c.onBrandPrimary, fontWeight: "700" },
}));
