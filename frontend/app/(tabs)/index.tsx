import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/src/components/icon";
import { useBoards, useCategories, useMeta } from "@/src/api";
import { useT } from "@/src/i18n";
import { usePrefs } from "@/src/prefs";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

const HERO = "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwbGlmZXN0eWxlfGVufDB8fHx8MTc5MDY0NjI1N3ww&ixlib=rb-4.1.0&q=85";

export default function Home() {
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t, lang, pick } = useT();
  const { setLang } = usePrefs();
  const meta = useMeta();
  const cats = useCategories();
  const boards = useBoards();

  return (
    <View style={styles.screen}>
      <ScrollView
        testID="home-scroll"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing["2xl"] }}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <Image source={{ uri: HERO }} style={styles.heroImg} contentFit="cover" transition={300} />
          <LinearGradient
            colors={["transparent", "rgba(20,16,14,0.35)", "rgba(20,16,14,0.92)"]}
            style={styles.scrim}
          />
          <View style={[styles.heroContent, { paddingTop: insets.top + spacing.md }]}>
            <View style={styles.brandRow}>
              <View style={styles.brandBadge}>
                <Icon name="compass-rose" size={18} color={colors.onBrandPrimary} />
              </View>
              <Text style={styles.brandName}>{t("appName")}</Text>
              <View style={{ flex: 1 }} />
              <View style={styles.langPill} testID="home-language-toggle">
                <Pressable
                  testID="home-lang-en"
                  hitSlop={6}
                  style={[styles.langOpt, lang === "en" && styles.langOptActive]}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setLang("en");
                  }}
                >
                  <Text style={[styles.langText, lang === "en" && styles.langTextActive]}>EN</Text>
                </Pressable>
                <Pressable
                  testID="home-lang-ta"
                  hitSlop={6}
                  style={[styles.langOpt, lang === "ta" && styles.langOptActive]}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setLang("ta");
                  }}
                >
                  <Text style={[styles.langText, lang === "ta" && styles.langTextActive]}>தமிழ்</Text>
                </Pressable>
              </View>
            </View>
            <View style={{ flex: 1 }} />
            <Text style={styles.heroTitle}>{t("heroTitle")}</Text>
            <Text style={styles.heroTagline}>{t("tagline")}</Text>
            {meta.data ? (
              <Text style={styles.heroStat}>
                {meta.data.total_courses}+ {t("courses")} · {meta.data.total_categories} {t("categories")}
              </Text>
            ) : null}
          </View>
        </View>

        {/* Two major divisions: State Board & CBSE */}
        <Text style={styles.sectionTitle}>{t("chooseBoard")}</Text>
        <Text style={styles.sectionSub}>{t("chooseBoardSub")}</Text>
        <View style={styles.boardRow}>
          {(boards.data?.boards ?? []).map((b, i) => (
            <Pressable
              key={b.code}
              testID={`board-card-${b.code}`}
              style={[styles.boardCard, i === 0 ? styles.actionPrimary : styles.boardAlt]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                router.push(`/board/${b.code}`);
              }}
            >
              <Icon
                name={b.icon as any}
                size={30}
                color={i === 0 ? colors.onBrandPrimary : colors.onBrandTertiary}
              />
              <View>
                <Text style={[styles.boardName, { color: i === 0 ? colors.onBrandPrimary : colors.onBrandTertiary }]}>
                  {lang === "ta" ? b.name_ta : b.name_en}
                </Text>
                <Text style={[styles.boardMeta, { color: i === 0 ? colors.onBrandPrimary : colors.onBrandTertiary }]}>
                  {b.stream_count} {t("streams")} →
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
        {boards.isLoading ? <ActivityIndicator color={colors.brandPrimary} /> : null}
        {boards.isError ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{t("loadError")}</Text>
            <Pressable testID="boards-retry" onPress={() => boards.refetch()} style={styles.retryBtn}>
              <Text style={styles.retryText}>{t("retry")}</Text>
            </Pressable>
          </View>
        ) : null}

        {/* Secondary actions */}
        <View style={styles.actions}>
          <Pressable
            testID="action-browse-group"
            style={[styles.actionCard, styles.actionSecondary]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push("/guided");
            }}
          >
            <Icon name="account-group" size={26} color={colors.brandPrimary} />
            <Text style={styles.actionSecondaryText}>{t("orBrowseGroup")}</Text>
          </Pressable>
          <Pressable
            testID="action-ai-counselor"
            style={[styles.actionCard, styles.actionSecondary]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push("/(tabs)/counselor");
            }}
          >
            <Icon name="robot-happy-outline" size={26} color={colors.brandPrimary} />
            <Text style={styles.actionSecondaryText}>{t("aiCounselor")}</Text>
          </Pressable>
        </View>

        {/* Search */}
        <Pressable
          testID="home-search-bar"
          style={styles.searchBar}
          onPress={() => {
            Haptics.selectionAsync();
            router.push("/search");
          }}
        >
          <Icon name="magnify" size={20} color={colors.muted} />
          <Text style={styles.searchText}>{t("searchPlaceholder")}</Text>
        </Pressable>

        {/* Mobile QR quick link */}
        <Pressable
          testID="home-mobile-qr-button"
          style={styles.mobileQrBanner}
          onPress={() => {
            Haptics.selectionAsync();
            router.push("/mobile-qr");
          }}
        >
          <View style={styles.mobileQrIconWrap}>
            <Icon name="qrcode-scan" size={20} color={colors.onBrandTertiary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.mobileQrTitle}>{t("testOnMobile")}</Text>
            <Text style={styles.mobileQrSub} numberOfLines={1}>{t("mobileQrSub")}</Text>
          </View>
          <Icon name="chevron-right" size={20} color={colors.muted} />
        </Pressable>

        {/* Categories grid */}
        <Text style={styles.sectionTitle}>{t("topFields")}</Text>

        {cats.isLoading ? (
          <ActivityIndicator color={colors.brandPrimary} style={{ marginTop: spacing.xl }} />
        ) : cats.isError ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{t("loadError")}</Text>
            <Pressable testID="home-retry" onPress={() => cats.refetch()} style={styles.retryBtn}>
              <Text style={styles.retryText}>{t("retry")}</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.grid}>
            {cats.data?.categories.map((cat) => {
              const p = pick(cat, "title");
              return (
                <Pressable
                  key={cat.code}
                  testID={`category-card-${cat.code}`}
                  style={styles.catCard}
                  onPress={() => {
                    Haptics.selectionAsync();
                    router.push(`/category/${cat.code}`);
                  }}
                >
                  <View style={styles.catIcon}>
                    <Icon name={cat.icon as any} size={22} color={colors.onBrandTertiary} />
                  </View>
                  <Text style={styles.catTitle} numberOfLines={2}>
                    {p.primary}
                  </Text>
                  <Text style={styles.catSub} numberOfLines={1}>
                    {p.secondary}
                  </Text>
                  <Text style={styles.catCount}>
                    {cat.course_count} {cat.course_count === 1 ? t("course") : t("courses")}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}

        <Text style={styles.footNote}>{t("poweredNote")}</Text>
      </ScrollView>
    </View>
  );
}

const CARD_GAP = spacing.md;

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  hero: { height: 250, width: "100%", backgroundColor: c.surfaceSecondary },
  heroImg: { ...({ position: "absolute" } as const), width: "100%", height: "100%" },
  scrim: { position: "absolute", left: 0, right: 0, bottom: 0, top: 0 },
  heroContent: { flex: 1, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  brandRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  brandBadge: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: c.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: { color: "#FFFFFF", fontSize: 18, fontWeight: "800", letterSpacing: 0.3 },
  langPill: {
    flexDirection: "row",
    backgroundColor: "rgba(20,16,14,0.55)",
    borderRadius: radius.pill,
    padding: 3,
    gap: 2,
  },
  langOpt: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  langOptActive: { backgroundColor: c.brandPrimary },
  langText: { fontSize: 12, fontWeight: "700", color: "rgba(255,255,255,0.85)" },
  langTextActive: { color: c.onBrandPrimary },
  heroTitle: { color: "#FFFFFF", fontSize: 28, fontWeight: "800", lineHeight: 34 },
  heroTagline: { color: "rgba(255,255,255,0.9)", fontSize: 14, marginTop: spacing.sm, lineHeight: 21 },
  heroStat: { color: "rgba(255,255,255,0.75)", fontSize: 12, marginTop: spacing.sm, fontWeight: "600" },

  actions: {
    flexDirection: "row",
    gap: CARD_GAP,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: c.surfaceSecondary,
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    height: 48,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  searchText: { flex: 1, fontSize: 14, color: c.muted },
  mobileQrBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: c.surfaceSecondary,
    borderWidth: 0.5,
    borderColor: c.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  mobileQrIconWrap: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    backgroundColor: c.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
  },
  mobileQrTitle: { fontSize: 14, fontWeight: "700", color: c.onSurface },
  mobileQrSub: { fontSize: 11, color: c.muted, marginTop: 2 },
  sectionSub: { fontSize: 13, color: c.muted, paddingHorizontal: spacing.lg, marginTop: -spacing.sm, marginBottom: spacing.md },
  boardRow: { flexDirection: "row", gap: CARD_GAP, paddingHorizontal: spacing.lg },
  boardCard: {
    flex: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    minHeight: 140,
    justifyContent: "space-between",
  },
  boardAlt: { backgroundColor: c.brandTertiary, borderWidth: 1, borderColor: c.brandPrimary },
  boardName: { fontSize: 17, fontWeight: "800", lineHeight: 22 },
  boardMeta: { fontSize: 12, fontWeight: "700", marginTop: 4, opacity: 0.9 },
  actionCard: {
    flex: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    minHeight: 96,
    justifyContent: "space-between",
  },
  actionPrimary: { backgroundColor: c.brandPrimary },
  actionPrimaryText: { color: c.onBrandPrimary, fontSize: 15, fontWeight: "700" },
  actionSecondary: { backgroundColor: c.surfaceSecondary, borderWidth: 1, borderColor: c.border },
  actionSecondaryText: { color: c.onSurface, fontSize: 15, fontWeight: "700" },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: c.onSurface,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: spacing.lg,
    gap: CARD_GAP,
  },
  catCard: {
    width: "47%",
    flexGrow: 1,
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.md,
    minHeight: 128,
  },
  catIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    backgroundColor: c.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  catTitle: { fontSize: 14, fontWeight: "700", color: c.onSurface, lineHeight: 19 },
  catSub: { fontSize: 11, color: c.muted, marginTop: 2 },
  catCount: { fontSize: 11, color: c.brandPrimary, fontWeight: "700", marginTop: spacing.sm },

  errorBox: { alignItems: "center", padding: spacing.xl, gap: spacing.md },
  errorText: { color: c.muted },
  retryBtn: {
    backgroundColor: c.brandPrimary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  retryText: { color: c.onBrandPrimary, fontWeight: "700" },

  footNote: {
    fontSize: 11,
    color: c.muted,
    textAlign: "center",
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xl,
    lineHeight: 17,
  },
}));
