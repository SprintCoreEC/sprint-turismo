import React from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Place } from "../../data/tourism";
import { env } from "../../core/config/env";
import { lightTheme } from "../../shared/theme/theme";
import { RouteMapFallback } from "./RouteMapFallback";

export function SmartRouteMap({ places }: { places: Place[] }) {
  const first = places[0];
  const last = places[places.length - 1];
  const waypoints = places.slice(1, -1);
  const mapsUrl = first && last
    ? `https://www.google.com/maps/dir/?api=1&origin=${first.latitude},${first.longitude}&destination=${last.latitude},${last.longitude}${waypoints.length ? `&waypoints=${waypoints.map((place) => `${place.latitude},${place.longitude}`).join("|")}` : ""}`
    : "https://www.google.com/maps";
  const embedUrl = env.googleMapsApiKey && first && last
    ? `https://www.google.com/maps/embed/v1/directions?key=${encodeURIComponent(env.googleMapsApiKey)}&origin=${first.latitude},${first.longitude}&destination=${last.latitude},${last.longitude}${waypoints.length ? `&waypoints=${waypoints.map((place) => `${place.latitude},${place.longitude}`).join("|")}` : ""}`
    : undefined;

  if (!embedUrl) return <RouteMapFallback places={places} />;

  return (
    <View style={styles.container} accessibilityLabel="Mapa de Google Maps con la ruta sugerida">
      {React.createElement("iframe", {
        src: embedUrl,
        title: "Mapa de Google Maps",
        loading: "lazy",
        referrerPolicy: "no-referrer-when-downgrade",
        style: { border: 0, width: "100%", height: "280px", display: "block" },
      })}
      <View style={styles.toolbar}>
        <View style={styles.mapTitle}>
          <Ionicons name="location" size={16} color={lightTheme.colors.primary} />
          <Text style={styles.label}>Quito y alrededores</Text>
        </View>
        <Pressable accessibilityRole="link" onPress={() => void Linking.openURL(mapsUrl)} style={styles.link}>
          <Text style={styles.linkText}>Abrir mapa</Text>
          <Ionicons name="open-outline" size={14} color="white" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 320, borderRadius: 22, overflow: "hidden", borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.map, position: "relative", shadowColor: lightTheme.colors.ink, shadowOpacity: 0.08, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 3 },
  toolbar: { position: "absolute", top: 10, left: 10, right: 10, minHeight: 46, borderRadius: 10, paddingHorizontal: 10, backgroundColor: "rgba(255,255,255,0.97)", flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderWidth: 1, borderColor: lightTheme.colors.border },
  mapTitle: { flexDirection: "row", alignItems: "center", gap: 6 },
  label: { color: lightTheme.colors.text, fontSize: 12, fontWeight: "700" },
  link: { minHeight: 44, borderRadius: 14, paddingHorizontal: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, backgroundColor: lightTheme.colors.primary },
  linkText: { color: "white", fontSize: 11, fontWeight: "700" },
});
