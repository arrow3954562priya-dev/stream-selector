import { Image } from "expo-image";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/src/components/icon";
import { ScreenHeader } from "@/src/components/header";
import { useT } from "@/src/i18n";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

const BASE_URL = process.env.EXPO_PUBLIC_BACKEND_URL ?? "";

// Formatted URLs for Expo Go and Web
const EXPO_GO_URL = BASE_URL.replace(/^https?:\/\//, "exp://");
const WEB_URL = BASE_URL;

// High quality dynamic QR code image URLs
const EXPO_QR_IMG = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=12&data=${encodeURIComponent(EXPO_GO_URL)}`;
const WEB_QR_IMG = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=12&data=${encodeURIComponent(WEB_URL)}`;

export default function MobileQrScreen() {
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useT();

  const [activeTab, setActiveTab] = useState<"expo" | "web">("expo");
  const [copied, setCopied] = useState(false);

  const currentUrl = activeTab === "expo" ? EXPO_GO_URL : WEB_URL;
  const qrImage = activeTab === "expo" ? EXPO_QR_IMG : WEB_QR_IMG;

  const handleCopy = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await Clipboard.setStringAsync(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader title={t("mobileQrTitle")} subtitle="Expo Go / Mobile Web" />

      <ScrollView
        testID="mobile-qr-scroll"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing["2xl"],
        }}
      >
        <Text style={styles.subTitle}>{t("mobileQrSub")}</Text>

        {/* Tab switch between Expo Go & Mobile Browser */}
        <View style={styles.tabBar}>
          <Pressable
            testID="tab-expo-go"
            style={[styles.tabBtn, activeTab === "expo" && styles.tabBtnActive]}
            onPress={() => {
              Haptics.selectionAsync();
              setActiveTab("expo");
            }}
          >
            <Icon
              name="cellphone-arrow-down"
              size={18}
              color={activeTab === "expo" ? colors.onBrandPrimary : colors.onSurfaceSecondary}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === "expo" && styles.tabTextActive,
              ]}
            >
              {t("expoGoTab")}
            </Text>
          </Pressable>

          <Pressable
            testID="tab-web-browser"
            style={[styles.tabBtn, activeTab === "web" && styles.tabBtnActive]}
            onPress={() => {
              Haptics.selectionAsync();
              setActiveTab("web");
            }}
          >
            <Icon
              name="web"
              size={18}
              color={activeTab === "web" ? colors.onBrandPrimary : colors.onSurfaceSecondary}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === "web" && styles.tabTextActive,
              ]}
            >
              {t("browserTab")}
            </Text>
          </Pressable>
        </View>

        {/* QR Code Card */}
        <View style={styles.qrCard} testID="qr-code-card">
          <View style={styles.qrWrapper}>
            <Image
              source={{ uri: qrImage }}
              style={styles.qrImage}
              contentFit="contain"
              transition={200}
            />
          </View>

          <View style={styles.badgeRow}>
            <View style={styles.pillBadge}>
              <Icon
                name={activeTab === "expo" ? "rocket-launch" : "earth"}
                size={14}
                color={colors.onBrandTertiary}
              />
              <Text style={styles.pillBadgeText}>
                {activeTab === "expo" ? "Expo Go Native App" : "Direct Web Preview"}
              </Text>
            </View>
          </View>

          {/* Copy link button */}
          <Pressable
            testID="copy-qr-link-button"
            style={[styles.copyBtn, copied && styles.copyBtnSuccess]}
            onPress={handleCopy}
          >
            <Icon
              name={copied ? "check" : "content-copy"}
              size={18}
              color={copied ? colors.onSuccess : colors.onBrandPrimary}
            />
            <Text
              style={[
                styles.copyBtnText,
                copied && { color: colors.onSuccess },
              ]}
            >
              {copied ? t("copied") : activeTab === "expo" ? t("copyExpoUrl") : t("copyWebUrl")}
            </Text>
          </Pressable>

          <Text style={styles.urlPreview} numberOfLines={1}>
            {currentUrl}
          </Text>
        </View>

        {/* Step by Step instructions */}
        <View style={styles.instructionCard}>
          <View style={styles.instHeader}>
            <Icon name="help-circle-outline" size={20} color={colors.brandPrimary} />
            <Text style={styles.instTitle}>{t("howToUseExpoGo")}</Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNum}>
              <Text style={styles.stepNumText}>1</Text>
            </View>
            <Text style={styles.stepText}>{t("step1")}</Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNum}>
              <Text style={styles.stepNumText}>2</Text>
            </View>
            <Text style={styles.stepText}>{t("step2")}</Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNum}>
              <Text style={styles.stepNumText}>3</Text>
            </View>
            <Text style={styles.stepText}>{t("step3")}</Text>
          </View>
        </View>

        {/* Publish note */}
        <View style={styles.tipCard}>
          <Icon name="information" size={18} color={colors.info} />
          <Text style={styles.tipText}>{t("publishNote")}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  subTitle: {
    fontSize: 14,
    color: c.muted,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    padding: spacing.xs,
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  tabBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
  },
  tabBtnActive: { backgroundColor: c.brandPrimary },
  tabText: { fontSize: 13, fontWeight: "700", color: c.onSurfaceSecondary },
  tabTextActive: { color: c.onBrandPrimary },

  qrCard: {
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.lg,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.xl,
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  qrWrapper: {
    width: 220,
    height: 220,
    backgroundColor: "#FFFFFF",
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E1DA",
  },
  qrImage: {
    width: "100%",
    height: "100%",
  },
  badgeRow: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  pillBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: c.brandTertiary,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  pillBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: c.onBrandTertiary,
  },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    backgroundColor: c.brandPrimary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    width: "100%",
    marginTop: spacing.sm,
  },
  copyBtnSuccess: {
    backgroundColor: c.success,
  },
  copyBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: c.onBrandPrimary,
  },
  urlPreview: {
    fontSize: 11,
    color: c.muted,
    marginTop: spacing.sm,
    textAlign: "center",
    maxWidth: "90%",
  },

  instructionCard: {
    backgroundColor: c.surfaceSecondary,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: c.border,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  instHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  instTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: c.onSurface,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  stepNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: c.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  stepNumText: {
    fontSize: 12,
    fontWeight: "800",
    color: c.onBrandTertiary,
  },
  stepText: {
    flex: 1,
    fontSize: 13,
    color: c.onSurfaceSecondary,
    lineHeight: 19,
  },

  tipCard: {
    flexDirection: "row",
    gap: spacing.sm,
    backgroundColor: c.surfaceTertiary,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: "center",
  },
  tipText: {
    flex: 1,
    fontSize: 12,
    color: c.onSurfaceTertiary,
    lineHeight: 18,
  },
}));
