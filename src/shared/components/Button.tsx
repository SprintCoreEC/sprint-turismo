import { Pressable, StyleSheet, Text, type ViewStyle } from "react-native";
import { lightTheme } from "../theme/theme";

type Props = {
  title: string;
  onPress(): void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
  style?: ViewStyle;
};
export function Button({
  title,
  onPress,
  loading,
  disabled,
  variant = "primary",
  style,
}: Props) {
  const background =
    variant === "danger"
      ? lightTheme.colors.danger
      : variant === "secondary"
        ? lightTheme.colors.surface
        : lightTheme.colors.primary;
  const color = variant === "secondary" ? lightTheme.colors.text : "#FFFFFF";
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: background,
          opacity: disabled || loading ? 0.55 : 1,
        },
        style,
      ]}
    >
      <Text style={[styles.text, { color }]}>
        {loading ? "Cargando…" : title}
      </Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    borderRadius: 4,
    paddingHorizontal: lightTheme.spacing.md,
    justifyContent: "center",
    alignItems: "center",
  },
  text: { fontWeight: "800", fontSize: 14, letterSpacing: 0.1 },
});
