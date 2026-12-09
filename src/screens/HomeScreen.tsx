import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { places } from "../data/tourism";
import { BottomNavigation, type TabName } from "../shared/components/BottomNavigation";
import { lightTheme } from "../shared/theme/theme";
import { ExploreScreen } from "./ExploreScreen";
import { RoutesScreen } from "./RoutesScreen";
import { OffersScreen } from "./OffersScreen";
import { ProfileScreen } from "./ProfileScreen";

export function HomeScreen() {
  const [tab, setTab] = useState<TabName>("Inicio");
  if (tab === "Explorar") return <ScreenFrame><ExploreScreen /><BottomNavigation active={tab} onChange={setTab} /></ScreenFrame>;
  if (tab === "Rutas") return <ScreenFrame><RoutesScreen /><BottomNavigation active={tab} onChange={setTab} /></ScreenFrame>;
  if (tab === "Ofertas") return <ScreenFrame><OffersScreen /><BottomNavigation active={tab} onChange={setTab} /></ScreenFrame>;
  if (tab === "Perfil") return <ScreenFrame><ProfileScreen /><BottomNavigation active={tab} onChange={setTab} /></ScreenFrame>;

  const featured = places.filter((place) => place.featured);
  return (
    <ScreenFrame>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.hello}>Buenos días</Text>
            <Text style={styles.title}>¿Qué quieres descubrir?</Text>
          </View>
          <Pressable style={styles.avatar} accessibilityLabel="Abrir perfil" onPress={() => setTab("Perfil")}>
            <Text style={styles.avatarText}>MO</Text>
          </Pressable>
        </View>

        <Pressable style={styles.routePrompt} onPress={() => setTab("Rutas")}>
          <View style={styles.promptMark}><Text style={styles.promptMarkText}>3 h</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.promptLabel}>Ruta inteligente</Text>
            <Text style={styles.promptText}>Arma tu tarde con $30</Text>
          </View>
          <Text style={styles.promptAction}>Crear</Text>
        </Pressable>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Cerca de ti</Text>
          <Pressable onPress={() => setTab("Explorar")}><Text style={styles.link}>Ver todo</Text></Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cards}>
          {featured.map((place) => (
            <Pressable key={place.id} style={styles.card} onPress={() => setTab("Explorar")}>
              <Image source={{ uri: place.image }} style={styles.cardImage} />
              <View style={styles.cardBody}>
                <View style={styles.cardTopline}>
                  <Text style={styles.category}>{place.category}</Text>
                  <Text style={styles.rating}>★ {place.rating}</Text>
                </View>
                <Text style={styles.cardTitle}>{place.name}</Text>
                <Text style={styles.cardMeta}>{place.distance} · {place.duration}</Text>
              </View>
              {place.demo ? <View style={styles.demoBadge}><Text style={styles.demoText}>DEMO</Text></View> : null}
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Tu próxima ruta</Text>
        </View>
        <Pressable style={styles.tripCard} onPress={() => setTab("Rutas")}>
          <View style={styles.tripMap}>
            <View style={styles.routeLine} />
            <View style={[styles.routePoint, styles.pointOne]} />
            <View style={[styles.routePoint, styles.pointTwo]} />
            <View style={[styles.routePoint, styles.pointThree]} />
          </View>
          <View style={styles.tripInfo}>
            <Text style={styles.tripTitle}>Cultura y sabores</Text>
            <Text style={styles.tripMeta}>3 lugares · 4 h · $24 aprox.</Text>
            <Text style={styles.tripAction}>Abrir ruta</Text>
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
  content: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 24, gap: 18 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  hello: { color: lightTheme.colors.muted, fontSize: 14, fontWeight: "600", marginBottom: 3 },
  title: { color: lightTheme.colors.text, fontSize: 28, lineHeight: 34, fontWeight: "800", maxWidth: 290 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: lightTheme.colors.secondary, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: lightTheme.colors.green },
  avatarText: { color: lightTheme.colors.green, fontWeight: "800" },
  routePrompt: { minHeight: 76, borderRadius: 16, backgroundColor: lightTheme.colors.ink, padding: 12, flexDirection: "row", alignItems: "center", gap: 12 },
  promptMark: { width: 52, height: 52, borderRadius: 26, borderWidth: 2, borderColor: lightTheme.colors.accent, alignItems: "center", justifyContent: "center" },
  promptMarkText: { color: "white", fontWeight: "800" },
  promptLabel: { color: lightTheme.colors.accent, fontSize: 12, fontWeight: "700" },
  promptText: { color: "white", fontSize: 16, fontWeight: "800", marginTop: 3 },
  promptAction: { color: lightTheme.colors.accent, fontWeight: "800" },
  sectionHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 },
  sectionTitle: { color: lightTheme.colors.text, fontSize: 20, fontWeight: "800" },
  link: { color: lightTheme.colors.primary, fontSize: 14, fontWeight: "800" },
  cards: { gap: 12, paddingRight: 20 },
  card: { width: 254, height: 246, borderRadius: 16, overflow: "hidden", backgroundColor: "white", borderWidth: 1, borderColor: lightTheme.colors.border },
  cardImage: { width: "100%", height: 150, backgroundColor: lightTheme.colors.map },
  cardBody: { padding: 12 },
  cardTopline: { flexDirection: "row", justifyContent: "space-between", marginBottom: 5 },
  category: { color: lightTheme.colors.primary, fontSize: 12, fontWeight: "800" },
  rating: { color: lightTheme.colors.text, fontSize: 12, fontWeight: "800" },
  cardTitle: { color: lightTheme.colors.text, fontSize: 17, fontWeight: "800" },
  cardMeta: { color: lightTheme.colors.muted, fontSize: 13, marginTop: 5 },
  demoBadge: { position: "absolute", top: 10, left: 10, backgroundColor: "rgba(23,37,30,.88)", borderRadius: 6, paddingHorizontal: 7, paddingVertical: 4 },
  demoText: { color: "white", fontSize: 9, fontWeight: "900", letterSpacing: 0.8 },
  tripCard: { minHeight: 132, borderRadius: 16, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: "white", flexDirection: "row", overflow: "hidden" },
  tripMap: { width: 132, backgroundColor: lightTheme.colors.map, position: "relative" },
  routeLine: { position: "absolute", width: 95, height: 55, borderBottomWidth: 4, borderLeftWidth: 4, borderColor: lightTheme.colors.primary, transform: [{ rotate: "-28deg" }], left: 20, top: 30 },
  routePoint: { position: "absolute", width: 14, height: 14, borderRadius: 7, backgroundColor: lightTheme.colors.primary, borderWidth: 3, borderColor: "white" },
  pointOne: { left: 22, top: 84 }, pointTwo: { left: 66, top: 48 }, pointThree: { left: 104, top: 18 },
  tripInfo: { flex: 1, justifyContent: "center", padding: 15 },
  tripTitle: { color: lightTheme.colors.text, fontSize: 18, fontWeight: "800" },
  tripMeta: { color: lightTheme.colors.muted, marginTop: 5 },
  tripAction: { color: lightTheme.colors.primary, fontWeight: "800", marginTop: 12 },
});
