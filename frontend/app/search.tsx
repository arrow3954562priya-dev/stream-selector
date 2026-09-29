import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/src/components/icon";
import { SearchResult, useSearch } from "@/src/api";
import { useT } from "@/src/i18n";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t, lang } = useT();

  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const search = useSearch(debounced);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 250);
    return () => clearTimeout(timer);
  }, [query]);

  const renderResult = ({ item }: { item: SearchResult }) => (
    <Pressable
      testID={`search-result-${item.id}`}
      style={styles.card}
      onPress={() => {
        Haptics.selectionAsync();
        router.push({
          pathname: "/course",
          params: {
            id: item.id,
            name: item.name,
            bg: item.bg,
            route: item.route,
            cat: lang === "ta" ? item.cat_title_ta : item.cat_title_en,
          },
        });
      }}
    >
      <View style={styles.cardIcon}>
        <Icon name={item.cat_icon as any} size={20} color={colors.onBrandTertiary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.courseName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.catName} numberOfLines={1}>
          {lang === "ta" ? item.cat_title_ta : item.cat_title_en}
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
      <Icon name="chevron-right" size={20} color={colors.muted} />
    </Pressable>
  );

  return (
    <View style={styles.screen}>
      {/* Header with live search input */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <Pressable
          testID="search-back-button"
          hitSlop={10}
          style={styles.iconBtn}
          onPress={() => {
            Haptics.selectionAsync();
            if (router.canGoBack()) router.back();
            else router.replace("/(tabs)");
          }}
        >
          <Icon name="chevron-left" size={24} color={colors.onSurface} />
        </Pressable>
        <View style={styles.inputWrap}>
          <Icon name="magnify" size={18} color={colors.muted} />
          <TextInput
            testID="search-input"
            autoFocus
            value={query}
            onChangeText={setQuery}
            placeholder={t("searchPlaceholder")}
            placeholderTextColor={colors.muted}
            style={styles.input}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
          {query.length > 0 ? (
            <Pressable testID="search-clear" hitSlop={8} onPress={() => setQuery("")}>
              <Icon name="close-circle" size={18} color={colors.muted} />
            </Pressable>
          ) : null}
        </View>
        <Pressable
          testID="search-home-button"
          hitSlop={10}
          style={styles.iconBtn}
          onPress={() => {
            Haptics.selectionAsync();
            router.replace("/(tabs)");
          }}
        >
          <Icon name="home-variant" size={22} color={colors.onSurface} />
        </Pressable>
      </View>

      {debounced.length < 2 ? (
        <View style={styles.hintWrap}>
          <Icon name="magnify" size={40} color={colors.surfaceTertiary} />
          <Text style={styles.hintText}>{t("startTyping")}</Text>
        </View>
      ) : search.isLoading ? (
        <ActivityIndicator color={colors.brandPrimary} style={{ marginTop: spacing["2xl"] }} />
      ) : (search.data?.results ?? []).length === 0 ? (
        <View style={styles.hintWrap}>
          <Icon name="book-search-outline" size={40} color={colors.surfaceTertiary} />
          <Text style={styles.hintText}>{t("noResults")}</Text>
        </View>
      ) : (
        <FlatList
          testID="search-results"
          data={search.data?.results ?? []}
          keyExtractor={(r) => r.id}
          renderItem={renderResult}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: spacing["2xl"] }}
        />
      )}
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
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
  inputWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: c.surfaceTertiary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    height: 44,
  },
  input: { flex: 1, color: c.onSurface, fontSize: 15, paddingVertical: 0 },

  hintWrap: { flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.md, padding: spacing.xl },
  hintText: { fontSize: 14, color: c.muted, textAlign: "center", lineHeight: 21 },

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
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    backgroundColor: c.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
  },
  courseName: { fontSize: 14, fontWeight: "700", color: c.onSurface, lineHeight: 19 },
  catName: { fontSize: 12, color: c.muted, marginTop: 2 },
  tagRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.sm },
  bgTag: {
    backgroundColor: c.brandTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  bgTagText: { fontSize: 11, fontWeight: "700", color: c.onBrandTertiary },
  routeText: { fontSize: 11, color: c.muted, fontWeight: "600", flexShrink: 1 },
}));
