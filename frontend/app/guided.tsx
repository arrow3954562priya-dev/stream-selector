import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/src/components/icon";
import { Group, useCategories, useMeta } from "@/src/api";
import { useT } from "@/src/i18n";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function Guided() {
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t, lang, pick } = useT();
  const meta = useMeta();
  const [group, setGroup] = useState<Group | null>(null);
  const cats = useCategories(group?.code);

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <Pressable
          testID="guided-close"
          hitSlop={10}
          style={styles.iconBtn}
          onPress={() => {
            Haptics.selectionAsync();
            if (group) setGroup(null);
            else router.back();
          }}
        >
          <Icon name={group ? "chevron-left" : "close"} size={24} color={colors.onSurface} />
        </Pressable>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>{group ? (lang === "ta" ? group.name_ta : group.name_en) : t("guidedTitle")}</Text>
        </View>
        <Pressable
          testID="guided-home"
          hitSlop={10}
          style={styles.iconBtn}
          onPress={() => {
            Haptics.selectionAsync();
            router.back();
          }}
        >
          <Icon name="home-variant" size={22} color={colors.onSurface} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing["2xl"] }}
      >
        {!group ? (
          <>
            <Text style={styles.sub}>{t("guidedSub")}</Text>
            {meta.isLoading ? (
              <ActivityIndicator color={colors.brandPrimary} style={{ marginTop: spacing.xl }} />
            ) : (
              <View style={{ gap: spacing.md, marginTop: spacing.md }}>
                {meta.data?.groups.map((g) => (
                  <Pressable
                    key={g.code}
                    testID={`guided-group-${g.code}`}
                    style={styles.groupCard}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setGroup(g);
                    }}
                  >
                    <View style={styles.groupIcon}>
                      <Icon name={g.icon as any} size={26} color={colors.onBrandPrimary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.groupName}>{lang === "ta" ? g.name_ta : g.name_en}</Text>
                      <Text style={styles.groupDesc}>{lang === "ta" ? g.desc_ta : g.desc_en}</Text>
                    </View>
                    <Icon name="chevron-right" size={22} color={colors.muted} />
                  </Pressable>
                ))}
              </View>
            )}
          </>
        ) : (
          <>
            {/* Quick decision map */}
            <View style={styles.mapCard}>
              <Text style={styles.mapLabel}>{t("quickMap")}</Text>
              <Text style={styles.mapText}>{lang === "ta" ? group.map_ta : group.map_en}</Text>
            </View>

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
                      testID={`guided-category-${cat.code}`}
                      style={styles.catRow}
                      onPress={() => {
                        Haptics.selectionAsync();
                        router.replace(`/category/${cat.code}?group=${group.code}`);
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
          </>
        )}
      </ScrollView>
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: c.divider,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: c.surfaceSecondary,
  },
  headerTitleWrap: { flex: 1, alignItems: "center", paddingHorizontal: spacing.sm },
  headerTitle: { fontSize: 17, fontWeight: "800", color: c.onSurface, textAlign: "center" },

  sub: { fontSize: 14, color: c.muted, lineHeight: 21 },

  groupCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
  },
  groupIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.sm,
    backgroundColor: c.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
  groupName: { fontSize: 16, fontWeight: "700", color: c.onSurface },
  groupDesc: { fontSize: 13, color: c.muted, marginTop: 2 },

  mapCard: {
    backgroundColor: c.brandTertiary,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  mapLabel: { fontSize: 12, fontWeight: "800", color: c.onBrandTertiary, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: spacing.sm },
  mapText: { fontSize: 14, color: c.onBrandTertiary, lineHeight: 22 },

  recTitle: { fontSize: 18, fontWeight: "800", color: c.onSurface, marginBottom: spacing.md },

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
