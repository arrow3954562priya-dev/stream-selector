import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";

import { Icon } from "@/src/components/icon";
import { makeStyles, spacing, useTheme } from "@/src/theme";

type Props = {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  showHome?: boolean;
};

// Sticky, safe-area-aware header with Back + Home so students can always
// navigate backward or jump to the main screen from anywhere.
export function ScreenHeader({ title, subtitle, showBack = true, showHome = true }: Props) {
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.row}>
        {showBack ? (
          <Pressable
            testID="header-back-button"
            hitSlop={10}
            style={styles.iconBtn}
            onPress={() => {
              Haptics.selectionAsync();
              if (router.canGoBack()) router.back();
              else router.replace("/(tabs)");
            }}
          >
            <Icon name="chevron-left" size={26} color={colors.onSurface} />
          </Pressable>
        ) : (
          <View style={styles.iconBtn} />
        )}

        <View style={styles.titleWrap}>
          <Text testID="header-title" style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>

        {showHome ? (
          <Pressable
            testID="header-home-button"
            hitSlop={10}
            style={styles.iconBtn}
            onPress={() => {
              Haptics.selectionAsync();
              router.replace("/(tabs)");
            }}
          >
            <Icon name="home-variant" size={24} color={colors.onSurface} />
          </Pressable>
        ) : (
          <View style={styles.iconBtn} />
        )}
      </View>
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  wrap: {
    backgroundColor: c.surface,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: c.divider,
  },
  row: { flexDirection: "row", alignItems: "center" },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: c.surfaceSecondary,
  },
  titleWrap: { flex: 1, alignItems: "center", paddingHorizontal: spacing.sm },
  title: { fontSize: 17, fontWeight: "700", color: c.onSurface, textAlign: "center" },
  subtitle: { fontSize: 12, color: c.muted, marginTop: 2 },
}));
