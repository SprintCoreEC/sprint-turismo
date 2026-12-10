import { useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import * as Location from "expo-location";
import MapView, { Marker, PROVIDER_GOOGLE, type LatLng } from "react-native-maps";
import type { Place } from "../../data/tourism";
import { env } from "../../core/config/env";
import { lightTheme } from "../../shared/theme/theme";
import { RouteMapFallback } from "./RouteMapFallback";

export function SmartRouteMap({ places }: { places: Place[] }) {
  const map = useRef<MapView>(null);
  const [user, setUser] = useState<LatLng | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "denied" | "error">("loading");
  const points = useMemo(() => places.map(({ latitude, longitude }) => ({ latitude, longitude })), [places]);
  const route = user ? [user, ...points] : points;

  useEffect(() => {
    if (!env.googleMapsApiKey) {
      setStatus("ready");
      return;
    }
    let active = true;
    void (async () => {
      try {
        const permission = await Location.requestForegroundPermissionsAsync();
        if (!active) return;
        if (!permission.granted) { setStatus("denied"); return; }
        const result = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        if (!active) return;
        setUser({ latitude: result.coords.latitude, longitude: result.coords.longitude });
        setStatus("ready");
      } catch { if (active) setStatus("error"); }
    })();
    return () => { active = false; };
  }, []);

  const focusRoute = () => map.current?.fitToCoordinates(route, { edgePadding: { top: 52, right: 52, bottom: 52, left: 52 }, animated: true });
  if (!env.googleMapsApiKey) return <RouteMapFallback places={places} />;
  return (
    <View style={styles.container} accessibilityLabel="Mapa de la ruta sugerida">
      <MapView ref={map} provider={PROVIDER_GOOGLE} style={StyleSheet.absoluteFill} initialRegion={{ latitude: -0.02, longitude: -78.5, latitudeDelta: 0.16, longitudeDelta: 0.16 }} onMapReady={focusRoute} showsCompass showsUserLocation={status === "ready"}>
        {places.map((place, index) => <Marker key={place.id} coordinate={{ latitude: place.latitude, longitude: place.longitude }} title={`${index + 1}. ${place.name}`} description={`${place.duration} · $${place.price}`} pinColor={lightTheme.colors.primary} />)}
      </MapView>
      {status === "loading" ? <View style={styles.message}><ActivityIndicator color={lightTheme.colors.primary} /><Text style={styles.messageText}>Buscando tu ubicación…</Text></View> : null}
      {status === "denied" || status === "error" ? <View style={styles.notice}><Text style={styles.noticeText}>{status === "denied" ? "Ubicación desactivada · mostramos la ruta de referencia" : "No pudimos obtener tu ubicación"}</Text></View> : null}
      <Pressable accessibilityRole="button" accessibilityLabel="Centrar ruta en el mapa" onPress={focusRoute} style={styles.focus}><Text style={styles.focusText}>Centrar ruta</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 320, borderRadius: 22, overflow: "hidden", borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.map, shadowColor: lightTheme.colors.ink, shadowOpacity: 0.08, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 3 },
  message: { ...StyleSheet.absoluteFillObject, alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: "rgba(244,247,244,.92)" },
  messageText: { color: lightTheme.colors.text, fontWeight: "700" },
  notice: { position: "absolute", top: 10, left: 10, right: 10, borderRadius: 9, padding: 8, backgroundColor: "rgba(23,37,30,.88)" },
  noticeText: { color: "white", fontSize: 11, fontWeight: "700" },
  focus: { position: "absolute", right: 14, bottom: 14, minHeight: 46, borderRadius: 16, paddingHorizontal: 16, justifyContent: "center", backgroundColor: lightTheme.colors.surface, borderWidth: 1, borderColor: lightTheme.colors.border, shadowColor: lightTheme.colors.ink, shadowOpacity: 0.12, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  focusText: { color: lightTheme.colors.primary, fontSize: 12, fontWeight: "900" },
});
