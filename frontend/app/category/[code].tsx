import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";

import { Icon } from "@/src/components/icon";
import { ScreenHeader } from "@/src/components/header";
import { Course, useCategory } from "@/src/api";
import { useT } from "@/src/i18n";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function CategoryScreen() {
  const { code, group } = useLocalSearchParams<{ code: string; group?: string }>();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t, lang, pick } = useT();
  const cat = useCategory(String(code), group ? String(group) : undefined);

  const title = cat.data ? pick(cat.data, "title") : { primary: "", secondary: "" };

  const renderItem = ({ item }: { item: Course }) => (
    <Pressable
      testID={`course-card-${item.id}`}
      style={styles.card}
      onPress={() => {
        Haptics.selectionAsync();
        router.push({
          pathname: "/course",
          params: { id: item.id, name: item.name, bg: item.bg, route: item.route, cat: title.primary },
        });
      }}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.courseName}>{item.name}</Text>
        <View style={styles.tagRow}>
          <View style={styles.bgTag}>
            <Text style={styles.bgTagText}>{item.bg}</Text>
          </View>
          <View style={styles.routeTag}>
            <Icon name="map-marker-path" size={13} color={colors.muted} />
            <Text style={styles.routeTagText}>{item.route}</Text>
          </View>
        </View>
      </View>
      <Icon name="chevron-right" size={22} color={colors.muted} />
    </Pressable>
  );

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={title.primary || (lang === "ta" ? "பாடநெறிகள்" : "Courses")}
        subtitle={cat.data ? `${cat.data.course_count} ${t("courses")}` : undefined}
      />

      {cat.isLoading ? (
        <ActivityIndicator color={colors.brandPrimary} style={{ marginTop: spacing["2xl"] }} />
      ) : cat.isError ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{t("loadError")}</Text>
          <Pressable testID="category-retry" onPress={() => cat.refetch()} style={styles.retryBtn}>
            <Text style={styles.retryText}>{t("retry")}</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          testID="course-list"
          data={cat.data?.courses ?? []}
          keyExtractor={(c) => c.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            title.secondary ? <Text style={styles.subHeader}>{title.secondary}</Text> : null
          }
          ListEmptyComponent={<Text style={styles.empty}>{t("noCourses")}</Text>}
          contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: spacing["2xl"] }}
        />
      )}
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  subHeader: { fontSize: 13, color: c.muted, marginBottom: spacing.sm },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
  },
  courseName: { fontSize: 15, fontWeight: "700", color: c.onSurface, lineHeight: 21 },
  tagRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.sm, flexWrap: "wrap" },
  bgTag: {
    backgroundColor: c.brandTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.sm,
  },
  bgTagText: { fontSize: 12, fontWeight: "700", color: c.onBrandTertiary },
  routeTag: { flexDirection: "row", alignItems: "center", gap: 4 },
  routeTagText: { fontSize: 12, color: c.muted, fontWeight: "600" },

  errorBox: { alignItems: "center", padding: spacing.xl, gap: spacing.md },
  errorText: { color: c.muted },
  retryBtn: {
    backgroundColor: c.brandPrimary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  retryText: { color: c.onBrandPrimary, fontWeight: "700" },
  empty: { color: c.muted, textAlign: "center", marginTop: spacing.xl },
}));
