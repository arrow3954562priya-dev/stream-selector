import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import { FlatList, Pressable, Text, View } from "react-native";

import { Icon } from "@/src/components/icon";
import { ScreenHeader } from "@/src/components/header";
import { SavedCourse, useFavs } from "@/src/favs";
import { useT } from "@/src/i18n";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function SavedScreen() {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useT();
  const { saved, toggle } = useFavs();

  const renderItem = ({ item }: { item: SavedCourse }) => (
    <Pressable
      testID={`saved-course-${item.id}`}
      style={styles.card}
      onPress={() => {
        Haptics.selectionAsync();
        router.push({
          pathname: "/course",
          params: { id: item.id, name: item.name, bg: item.bg, route: item.route, cat: item.cat },
        });
      }}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.cat} numberOfLines={1}>
          {item.cat}
        </Text>
        <View style={styles.tagRow}>
          <View style={styles.bgTag}>
            <Text style={styles.bgTagText}>{item.bg}</Text>
          </View>
          <Text style={styles.routeText} numberOfLines={1}>
            {item.route}
          </Text>
        </View>
      </View>
      <Pressable
        testID={`saved-remove-${item.id}`}
        hitSlop={10}
        style={styles.removeBtn}
        onPress={() => {
          Haptics.selectionAsync();
          toggle(item);
        }}
      >
        <Icon name="bookmark-remove-outline" size={22} color={colors.brandPrimary} />
      </Pressable>
    </Pressable>
  );

  return (
    <View style={styles.screen}>
      <ScreenHeader title={t("saved")} />
      {saved.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Icon name="bookmark-multiple-outline" size={48} color={colors.surfaceTertiary} />
          <Text style={styles.emptyText}>{t("savedEmpty")}</Text>
          <Pressable
            testID="saved-browse-cta"
            style={styles.cta}
            onPress={() => {
              Haptics.selectionAsync();
              router.replace("/(tabs)/browse");
            }}
          >
            <Text style={styles.ctaText}>{t("browse")}</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          testID="saved-list"
          data={saved}
          keyExtractor={(s) => s.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: spacing["2xl"] }}
        />
      )}
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
  },
  name: { fontSize: 15, fontWeight: "700", color: c.onSurface, lineHeight: 20 },
  cat: { fontSize: 12, color: c.muted, marginTop: 2 },
  tagRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.sm },
  bgTag: {
    backgroundColor: c.brandTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  bgTagText: { fontSize: 11, fontWeight: "700", color: c.onBrandTertiary },
  routeText: { fontSize: 11, color: c.muted, fontWeight: "600", flexShrink: 1 },
  removeBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    backgroundColor: c.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyWrap: { flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.md, padding: spacing.xl },
  emptyText: { fontSize: 14, color: c.muted, textAlign: "center", lineHeight: 21 },
  cta: {
    backgroundColor: c.brandPrimary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    marginTop: spacing.sm,
  },
  ctaText: { color: c.onBrandPrimary, fontWeight: "700" },
}));
