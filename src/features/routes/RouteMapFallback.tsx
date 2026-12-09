import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Place } from "../../data/tourism";
import { lightTheme } from "../../shared/theme/theme";

export function RouteMapFallback({ places }: { places: Place[] }) {
  const first = places[0];
  const last = places[places.length - 1];
  const waypoints = places.slice(1, -1);
  const mapsUrl = first && last
    ? `https://www.google.com/maps/dir/?api=1&origin=${first.latitude},${first.longitude}&destination=${last.latitude},${last.longitude}${waypoints.length ? `&waypoints=${waypoints.map((place) => `${place.latitude},${place.longitude}`).join("|")}` : ""}`
    : "https://www.google.com/maps";

  return (
    <View style={styles.container} accessibilityLabel="Vista esquemática de la ruta, no a escala">
      <View style={[styles.road, styles.roadOne]} />
      <View style={[styles.road, styles.roadTwo]} />
      <View style={[styles.road, styles.roadThree]} />
      <View style={styles.routeLine} />
      {places.map((place, index) => (
        <View
          key={place.id}
          style={[
            styles.marker,
            { left: `${18 + index * (64 / Math.max(places.length - 1, 1))}%`, top: `${65 - (index % 2) * 29}%` },
          ]}
        >
          <Text style={styles.markerText}>{index + 1}</Text>
        </View>
      ))}
      <View style={styles.toolbar}>
        <View style={styles.mapTitle}>
          <Ionicons name="map-outline" size={16} color={lightTheme.colors.primary} />
          <View>
            <Text style={styles.title}>Vista previa del recorrido</Text>
            <Text style={styles.caption}>Esquema de referencia · no a escala</Text>
          </View>
        </View>
        <Pressable
          accessibilityRole="link"
          onPress={() => void Linking.openURL(mapsUrl)}
          style={styles.link}
        >
          <Text style={styles.linkText}>Abrir en Maps</Text>
          <Ionicons name="open-outline" size={14} color="white" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 280, borderRadius: 14, overflow: "hidden", borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: "#E8EFE9", position: "relative" },
  road: { position: "absolute", height: 7, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.94)" },
  roadOne: { width: "115%", left: "-6%", top: "34%", transform: [{ rotate: "-12deg" }] },
  roadTwo: { width: "96%", left: "7%", top: "72%", transform: [{ rotate: "14deg" }] },
  roadThree: { width: "80%", left: "14%", top: "50%", transform: [{ rotate: "48deg" }] },
  routeLine: { position: "absolute", left: "20%", top: "34%", width: "61%", height: "31%", borderBottomWidth: 4, borderRightWidth: 4, borderColor: lightTheme.colors.primary, borderBottomRightRadius: 40, transform: [{ rotate: "-8deg" }] },
  marker: { position: "absolute", width: 30, height: 30, marginLeft: -15, marginTop: -15, borderRadius: 15, borderWidth: 3, borderColor: "white", backgroundColor: lightTheme.colors.primary, alignItems: "center", justifyContent: "center" },
  markerText: { color: "white", fontSize: 11, fontWeight: "800" },
  toolbar: { position: "absolute", top: 10, left: 10, right: 10, minHeight: 54, borderRadius: 10, paddingHorizontal: 10, backgroundColor: "rgba(255,255,255,0.97)", flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, borderWidth: 1, borderColor: lightTheme.colors.border },
  mapTitle: { flexDirection: "row", alignItems: "center", gap: 7, flex: 1 },
  title: { color: lightTheme.colors.text, fontSize: 11, fontWeight: "700" },
  caption: { color: lightTheme.colors.muted, fontSize: 9, marginTop: 2 },
  link: { minHeight: 44, borderRadius: 8, paddingHorizontal: 9, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, backgroundColor: lightTheme.colors.primary },
  linkText: { color: "white", fontSize: 10, fontWeight: "700" },
});
