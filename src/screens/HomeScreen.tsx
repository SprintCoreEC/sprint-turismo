import { useState } from "react";
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { places } from "../data/tourism";
import { BottomNavigation, type TabName } from "../shared/components/BottomNavigation";
import { lightTheme } from "../shared/theme/theme";
import { ExploreScreen } from "./ExploreScreen";
import { RoutesScreen } from "./RoutesScreen";
import { OffersScreen } from "./OffersScreen";
import { ProfileScreen } from "./ProfileScreen";

export function HomeScreen() {
  const [tab, setTab] = useState<TabName>("Inicio");
  const { width } = useWindowDimensions();
  const wide = width >= 760;

  if (tab === "Explorar") return <ScreenFrame><ExploreScreen /><BottomNavigation active={tab} onChange={setTab} /></ScreenFrame>;
  if (tab === "Rutas") return <ScreenFrame><RoutesScreen /><BottomNavigation active={tab} onChange={setTab} /></ScreenFrame>;
  if (tab === "Ofertas") return <ScreenFrame><OffersScreen /><BottomNavigation active={tab} onChange={setTab} /></ScreenFrame>;
  if (tab === "Perfil") return <ScreenFrame><ProfileScreen /><BottomNavigation active={tab} onChange={setTab} /></ScreenFrame>;

  const featured = places.filter((place) => place.featured);
  const hero = places.find((place) => place.id === "pululahua") ?? featured[0];
  if (!hero) {
    return (
      <ScreenFrame>
        <View style={styles.empty}>
          <Text style={styles.sectionTitle}>Todavía no hay destinos</Text>
          <Text style={styles.sectionSub}>Vuelve pronto para descubrir experiencias locales.</Text>
        </View>
        <BottomNavigation active={tab} onChange={setTab} />
      </ScreenFrame>
    );
  }
  return (
    <ScreenFrame>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, wide && styles.contentWide]}>
        <View style={styles.topbar}>
          <View style={styles.location}>
            <Ionicons name="location" size={17} color={lightTheme.colors.primary} />
            <View>
              <Text style={styles.locationLabel}>ESTÁS EXPLORANDO</Text>
              <Text style={styles.locationValue}>Quito, Ecuador</Text>
            </View>
            <Ionicons name="chevron-down" size={15} color={lightTheme.colors.muted} />
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir perfil"
            onPress={() => setTab("Perfil")}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>VT</Text>
          </Pressable>
        </View>

        <Text style={styles.title}>Tu próxima escapada empieza aquí.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setTab("Explorar")}
          style={({ pressed }) => [styles.search, pressed && styles.pressed]}
        >
          <Ionicons name="search" size={19} color={lightTheme.colors.muted} />
          <Text style={styles.searchText}>Lugares, sabores y experiencias</Text>
          <Ionicons name="options-outline" size={19} color={lightTheme.colors.primary} />
        </Pressable>

        <View style={[styles.hero, wide && styles.heroWide]}>
          <ImageBackground source={{ uri: hero.image }} resizeMode="cover" style={styles.heroImage} imageStyle={styles.heroImageStyle}>
            <LinearGradient
              colors={["rgba(14,32,22,0.02)", "rgba(14,32,22,0.88)"]}
              locations={[0.18, 1]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.heroContent}>
              <View style={styles.demoBadge}>
                <Text style={styles.demoText}>FOTO REFERENCIAL · DEMO</Text>
              </View>
              <Text style={styles.heroTitle}>{hero.name}</Text>
              <Text style={styles.heroMeta}>{hero.location} · {hero.distance} · Desde ${hero.price}</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => setTab("Explorar")}
                style={styles.heroAction}
              >
                <Text style={styles.heroActionText}>Descubrir destino</Text>
                <Ionicons name="arrow-forward" size={16} color={lightTheme.colors.ink} />
              </Pressable>
            </View>
          </ImageBackground>
        </View>

        <Pressable style={styles.routePrompt} onPress={() => setTab("Rutas")} accessibilityRole="button">
          <View style={styles.routeIcon}>
            <Ionicons name="map-outline" size={21} color="white" />
          </View>
          <View style={styles.routeCopy}>
            <Text style={styles.routeTitle}>Arma una ruta a tu medida</Text>
            <Text style={styles.routeMeta}>4 horas · hasta $30 · Cultura</Text>
          </View>
          <Ionicons name="arrow-forward" size={19} color={lightTheme.colors.accent} />
        </Pressable>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Para descubrir cerca</Text>
            <Text style={styles.sectionSub}>Experiencias locales seleccionadas</Text>
          </View>
          <Pressable onPress={() => setTab("Explorar")} accessibilityRole="button">
            <Text style={styles.link}>Ver todos</Text>
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cards}>
          {featured.map((place) => (
            <Pressable
              key={place.id}
              style={({ pressed }) => [styles.card, pressed && styles.pressed]}
              onPress={() => setTab("Explorar")}
              accessibilityRole="button"
              accessibilityLabel={`${place.name}, ${place.category}, ${place.distance}`}
            >
              <Image source={{ uri: place.image }} style={styles.cardImage} />
              <View style={styles.demoBadgeSmall}><Text style={styles.demoTextSmall}>DEMO</Text></View>
              <View style={styles.cardBody}>
                <View style={styles.cardTopline}>
                  <Text style={styles.category}>{place.category}</Text>
                  <View style={styles.rating}>
                    <Ionicons name="star" size={13} color={lightTheme.colors.accent} />
                    <Text style={styles.ratingText}>{place.rating}</Text>
                  </View>
                </View>
                <Text style={styles.cardTitle} numberOfLines={1}>{place.name}</Text>
                <Text style={styles.cardMeta}>{place.distance} · {place.duration}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Un recorrido, sin complicaciones</Text>
            <Text style={styles.sectionSub}>Ajusta tiempo, presupuesto e intereses</Text>
          </View>
        </View>
        <Pressable style={styles.tripCard} onPress={() => setTab("Rutas")} accessibilityRole="button">
          <View style={styles.tripMap}>
            <View style={styles.tripLine} />
            <View style={[styles.tripPoint, styles.pointOne]}><Text style={styles.pointNumber}>1</Text></View>
            <View style={[styles.tripPoint, styles.pointTwo]}><Text style={styles.pointNumber}>2</Text></View>
            <View style={[styles.tripPoint, styles.pointThree]}><Text style={styles.pointNumber}>3</Text></View>
          </View>
          <View style={styles.tripInfo}>
            <Text style={styles.tripTitle}>Cultura y sabores</Text>
            <Text style={styles.tripMeta}>3 lugares · 4 h · $24 aprox.</Text>
            <View style={styles.tripActionRow}>
              <Text style={styles.tripAction}>Ver itinerario</Text>
              <Ionicons name="arrow-forward" size={15} color={lightTheme.colors.primary} />
            </View>
          </View>
        </Pressable>
      </ScrollView>
      <BottomNavigation active={tab} onChange={setTab} />
    </ScreenFrame>
  );
}

function ScreenFrame({ children }: { children: React.ReactNode }) {
  return <SafeAreaView style={styles.page} edges={["top"]}>{children}</SafeAreaView>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: lightTheme.colors.background },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 7 },
  content: { width: "100%", alignSelf: "center", maxWidth: 1120, paddingHorizontal: 20, paddingTop: 18, paddingBottom: 36, gap: 18 },
  contentWide: { paddingHorizontal: 32, paddingTop: 24, gap: 24 },
  topbar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  location: { minHeight: 44, flexDirection: "row", alignItems: "center", gap: 7 },
  locationLabel: { color: lightTheme.colors.muted, fontSize: 9, fontWeight: "700", letterSpacing: 0.8 },
  locationValue: { color: lightTheme.colors.text, fontSize: 14, fontWeight: "700", marginTop: 1 },
  avatar: { width: 42, height: 42, borderRadius: 8, backgroundColor: lightTheme.colors.ink, alignItems: "center", justifyContent: "center" },
  avatarText: { color: "white", fontSize: 13, fontWeight: "800" },
  title: { maxWidth: 650, color: lightTheme.colors.text, fontSize: 36, lineHeight: 41, fontWeight: "800", letterSpacing: -1.2 },
  search: { height: 60, borderRadius: 4, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, paddingHorizontal: 18, flexDirection: "row", alignItems: "center", gap: 11, shadowColor: lightTheme.colors.ink, shadowOpacity: 0.05, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  searchText: { flex: 1, color: lightTheme.colors.muted, fontSize: 14 },
  hero: { height: 260, borderRadius: 4, overflow: "hidden", backgroundColor: lightTheme.colors.map, shadowColor: lightTheme.colors.ink, shadowOpacity: 0.12, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 5 },
  heroWide: { height: 310 },
  heroImage: { flex: 1, justifyContent: "flex-end" },
  heroImageStyle: { borderRadius: 16 },
  heroContent: { padding: 18, gap: 7, alignItems: "flex-start" },
  demoBadge: { backgroundColor: "rgba(23,56,42,0.9)", borderRadius: 5, paddingHorizontal: 8, paddingVertical: 5 },
  demoText: { color: "white", fontSize: 9, fontWeight: "800", letterSpacing: 0.5 },
  heroTitle: { color: "white", fontSize: 23, lineHeight: 28, fontWeight: "800" },
  heroMeta: { color: "rgba(255,255,255,0.9)", fontSize: 12, fontWeight: "600" },
  heroAction: { minHeight: 44, marginTop: 4, paddingHorizontal: 16, borderRadius: 4, flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: lightTheme.colors.surface },
  heroActionText: { color: lightTheme.colors.ink, fontSize: 12, fontWeight: "800" },
  routePrompt: { minHeight: 82, borderRadius: 4, backgroundColor: lightTheme.colors.ink, paddingHorizontal: 16, paddingVertical: 14, flexDirection: "row", alignItems: "center", gap: 12 },
  routeIcon: { width: 42, height: 42, borderRadius: 11, backgroundColor: "rgba(255,255,255,0.12)", alignItems: "center", justifyContent: "center" },
  routeCopy: { flex: 1, gap: 4 },
  routeTitle: { color: "white", fontSize: 15, fontWeight: "700" },
  routeMeta: { color: "#D6E2D9", fontSize: 12 },
  sectionHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 2 },
  sectionTitle: { color: lightTheme.colors.text, fontSize: 19, lineHeight: 24, fontWeight: "800" },
  sectionSub: { color: lightTheme.colors.muted, fontSize: 12, marginTop: 3 },
  link: { color: lightTheme.colors.primary, fontSize: 13, fontWeight: "700" },
  cards: { gap: 12, paddingRight: 20 },
  card: { width: 238, height: 250, borderRadius: 4, overflow: "hidden", backgroundColor: lightTheme.colors.surface, borderWidth: 1, borderColor: lightTheme.colors.border },
  cardImage: { width: "100%", height: 148, backgroundColor: lightTheme.colors.map },
  demoBadgeSmall: { position: "absolute", top: 9, left: 9, backgroundColor: "rgba(23,56,42,0.9)", borderRadius: 4, paddingHorizontal: 6, paddingVertical: 4 },
  demoTextSmall: { color: "white", fontSize: 8, fontWeight: "800", letterSpacing: 0.4 },
  cardBody: { flex: 1, padding: 12, justifyContent: "center" },
  cardTopline: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 5 },
  category: { color: lightTheme.colors.primary, fontSize: 11, fontWeight: "700" },
  rating: { flexDirection: "row", alignItems: "center", gap: 3 },
  ratingText: { color: lightTheme.colors.text, fontSize: 11, fontWeight: "700" },
  cardTitle: { color: lightTheme.colors.text, fontSize: 15, fontWeight: "700" },
  cardMeta: { color: lightTheme.colors.muted, fontSize: 12, marginTop: 5 },
  tripCard: { minHeight: 118, borderRadius: 14, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, flexDirection: "row", overflow: "hidden" },
  tripMap: { width: 118, backgroundColor: lightTheme.colors.map, position: "relative" },
  tripLine: { position: "absolute", width: 80, height: 58, borderBottomWidth: 3, borderLeftWidth: 3, borderColor: lightTheme.colors.primary, transform: [{ rotate: "-26deg" }], left: 20, top: 27 },
  tripPoint: { position: "absolute", width: 22, height: 22, borderRadius: 11, backgroundColor: lightTheme.colors.primary, borderWidth: 2, borderColor: "white", alignItems: "center", justifyContent: "center" },
  pointOne: { left: 15, top: 74 }, pointTwo: { left: 53, top: 43 }, pointThree: { left: 88, top: 18 },
  pointNumber: { color: "white", fontSize: 9, fontWeight: "800" },
  tripInfo: { flex: 1, justifyContent: "center", paddingHorizontal: 15, paddingVertical: 13 },
  tripTitle: { color: lightTheme.colors.text, fontSize: 16, fontWeight: "700" },
  tripMeta: { color: lightTheme.colors.muted, fontSize: 12, marginTop: 5 },
  tripActionRow: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 11 },
  tripAction: { color: lightTheme.colors.primary, fontSize: 12, fontWeight: "700" },
  pressed: { opacity: 0.88 },
});
