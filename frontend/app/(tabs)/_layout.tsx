import { Tabs } from "expo-router";
import { Platform } from "react-native";
import * as Haptics from "expo-haptics";

import { Icon } from "@/src/components/icon";
import { useT } from "@/src/i18n";
import { useTheme } from "@/src/theme";

export default function TabsLayout() {
  const { colors } = useTheme();
  const { t } = useT();

  return (
    <Tabs
      screenListeners={{
        tabPress: () => Haptics.selectionAsync(),
      }}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brandPrimary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.divider,
          ...(Platform.OS === "web" ? { height: 64 } : {}),
        },
        tabBarItemStyle: { alignSelf: "center" },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t("home"),
          tabBarIcon: ({ color }) => <Icon name="home-variant" color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="browse"
        options={{
          title: t("browse"),
          tabBarIcon: ({ color }) => <Icon name="compass-outline" color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="counselor"
        options={{
          title: t("counselor"),
          tabBarIcon: ({ color }) => <Icon name="robot-happy-outline" color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t("settings"),
          tabBarIcon: ({ color }) => <Icon name="cog-outline" color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
