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
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: "100%",
    maxWidth: 360,
    alignSelf: "center",
    minHeight: 60,
    marginHorizontal: 14,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E7E7E7",
    backgroundColor: lightTheme.colors.surface,
    shadowColor: lightTheme.colors.ink,
    shadowOpacity: 0.14,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 7 },
    elevation: 8,
  },
  item: { flex: 1, minHeight: 58, alignItems: "center", justifyContent: "center", position: "relative" },
  indicator: { position: "absolute", bottom: -1, width: 0, height: 0, backgroundColor: "transparent" },
  indicatorActive: { width: 32, height: 5, borderRadius: 5, backgroundColor: lightTheme.colors.ink },
  iconWrap: { width: 34, height: 34, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  label: { display: "none" },
  labelActive: { display: "none" },
});
