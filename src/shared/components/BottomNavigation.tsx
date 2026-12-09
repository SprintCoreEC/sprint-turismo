import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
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
  const icons: Record<TabName, keyof typeof Ionicons.glyphMap> = { Inicio: "home", Explorar: "compass", Rutas: "map", Ofertas: "ticket", Perfil: "person" };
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
            accessibilityLabel={`${tab}${selected ? ", pestaña activa" : ""}`}
            style={styles.item}
          >
            <View style={[styles.indicator, selected && styles.indicatorActive]} />
            <View style={styles.iconWrap}>
              <Ionicons name={selected ? icons[tab] : `${icons[tab]}-outline` as keyof typeof Ionicons.glyphMap} size={21} color={selected ? lightTheme.colors.primary : lightTheme.colors.muted} />
            </View>
            <Text style={[styles.label, selected && styles.labelActive]}>{tab}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    minHeight: 70,
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: lightTheme.colors.border,
    backgroundColor: lightTheme.colors.surface,
  },
  item: { flex: 1, minHeight: 58, alignItems: "center", justifyContent: "center", gap: 3 },
  indicator: { width: 20, height: 3, borderRadius: 2, backgroundColor: "transparent" },
  indicatorActive: { backgroundColor: lightTheme.colors.primary },
  iconWrap: { width: 32, height: 26, alignItems: "center", justifyContent: "center" },
  label: { color: lightTheme.colors.muted, fontSize: 11, fontWeight: "600" },
  labelActive: { color: lightTheme.colors.primary },
});
