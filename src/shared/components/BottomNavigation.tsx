import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { lightTheme } from "../theme/theme";

export type TabName = "Inicio" | "Explorar" | "Rutas" | "Ofertas" | "Perfil";

export function BottomNavigation({
  active,
  onChange,
}: {
  active: TabName;
  onChange: (tab: TabName) => void;
}) {
  const insets = useSafeAreaInsets();
  const tabs: TabName[] = ["Inicio", "Explorar", "Rutas", "Ofertas", "Perfil"];
  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {tabs.map((tab) => {
        const selected = active === tab;
        return (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(tab)}
            style={styles.item}
          >
            <View style={[styles.indicator, selected && styles.indicatorActive]} />
            <Text style={[styles.label, selected && styles.labelActive]}>{tab}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 70,
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: lightTheme.colors.border,
    backgroundColor: lightTheme.colors.surface,
  },
  item: { flex: 1, height: 58, alignItems: "center", justifyContent: "center", gap: 5 },
  indicator: { width: 20, height: 3, borderRadius: 2, backgroundColor: "transparent" },
  indicatorActive: { backgroundColor: lightTheme.colors.primary },
  label: { color: lightTheme.colors.muted, fontSize: 12, fontWeight: "700" },
  labelActive: { color: lightTheme.colors.primary },
});
