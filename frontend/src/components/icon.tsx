import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";

import { useTheme } from "@/src/theme";

type Props = {
  name: React.ComponentProps<typeof MaterialDesignIcons>["name"];
  size?: number;
  color?: string;
};

// Single icon wrapper so every screen uses the same Material Design set.
export function Icon({ name, size = 24, color }: Props) {
  const { colors } = useTheme();
  return <MaterialDesignIcons name={name} size={size} color={color ?? colors.onSurface} />;
}
