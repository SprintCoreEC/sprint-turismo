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
  wrap: { gap: 5, marginBottom: 6, paddingTop: 2 },
  eyebrow: { width: 28, height: 4, borderRadius: 2, backgroundColor: lightTheme.colors.ink },
  title: { color: lightTheme.colors.text, fontSize: 30, lineHeight: 36, fontWeight: "800", letterSpacing: -0.8 },
  subtitle: { color: lightTheme.colors.muted, fontSize: 14, lineHeight: 20, maxWidth: 520 },
});
