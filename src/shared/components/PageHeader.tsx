import { StyleSheet, Text, View } from "react-native";
import { lightTheme } from "../theme/theme";

export function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 5, marginBottom: 4 },
  title: { color: lightTheme.colors.text, fontSize: 28, lineHeight: 34, fontWeight: "800" },
  subtitle: { color: lightTheme.colors.muted, fontSize: 14, lineHeight: 20 },
});
