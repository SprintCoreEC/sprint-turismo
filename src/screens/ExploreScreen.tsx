import { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { categories, places, type Category } from "../data/tourism";
import { PageHeader } from "../shared/components/PageHeader";
import { lightTheme } from "../shared/theme/theme";

export function ExploreScreen() {
  const [category, setCategory] = useState<Category | "Todos">("Todos");
  const [query, setQuery] = useState("");
  const [budgetOnly, setBudgetOnly] = useState(false);
  const [nearbyOnly, setNearbyOnly] = useState(false);
  const { width } = useWindowDimensions();
  const wide = width >= 820;
  const results = useMemo(() => places.filter((place) => {
    const matchesText = `${place.name} ${place.location} ${place.category}`.toLowerCase().includes(query.trim().toLowerCase());
    const distance = Number(place.distance.match(/\d+/)?.[0] ?? Number.MAX_SAFE_INTEGER);
    return (category === "Todos" || place.category === category)
      && matchesText
      && (!budgetOnly || place.price <= 15)
      && (!nearbyOnly || distance <= 30);
  }), [budgetOnly, category, nearbyOnly, query]);

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, wide && styles.contentWide]}>
      <PageHeader title="Explorar" subtitle="Encuentra lugares y experiencias locales." />

      <View style={styles.search}>
        <Ionicons name="search" size={18} color={lightTheme.colors.muted} />
        <TextInput
          accessibilityLabel="Buscar destino o experiencia"
          value={query}
          onChangeText={setQuery}
          placeholder="Busca un destino, barrio o actividad"
          placeholderTextColor={lightTheme.colors.muted}
          returnKeyType="search"
          style={styles.searchInput}
        />
        {query.length > 0 ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Limpiar búsqueda" onPress={() => setQuery("")} hitSlop={14}>
            <Ionicons name="close-circle" size={19} color={lightTheme.colors.muted} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {(["Todos", ...categories.map((item) => item.name)] as Array<Category | "Todos">).map((item) => {
          const selected = category === item;
          return (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setCategory(item)}
              style={[styles.filter, selected && styles.filterActive]}
            >
              <Text style={[styles.filterText, selected && styles.filterTextActive]}>{item}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.resultBar}>
        <Text style={styles.count}>{results.length} {results.length === 1 ? "lugar" : "lugares"}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: budgetOnly }}
          onPress={() => setBudgetOnly((value) => !value)}
          style={[styles.quickFilter, budgetOnly && styles.quickFilterActive]}
        >
          <Ionicons name="cash-outline" size={14} color={budgetOnly ? "white" : lightTheme.colors.primary} />
          <Text style={[styles.quickFilterText, budgetOnly && styles.quickFilterTextActive]}>Hasta $15</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: nearbyOnly }}
          onPress={() => setNearbyOnly((value) => !value)}
          style={[styles.quickFilter, nearbyOnly && styles.quickFilterActive]}
        >
          <Ionicons name="navigate-outline" size={14} color={nearbyOnly ? "white" : lightTheme.colors.primary} />
          <Text style={[styles.quickFilterText, nearbyOnly && styles.quickFilterTextActive]}>≤30 km</Text>
        </Pressable>
      </View>

      {results.length > 0 ? (
        <View style={[styles.list, wide && styles.listWide]}>
          {results.map((place) => (
            <Pressable
              key={place.id}
              accessibilityRole="button"
              accessibilityLabel={`${place.name}, ${place.category}, ${place.distance}`}
              style={[styles.card, wide && styles.cardWide]}
            >
              <View style={styles.imageWrap}>
                <Image source={{ uri: place.image }} style={styles.image} accessibilityLabel={`Foto referencial de ${place.name}`} />
                {place.demo ? <View style={styles.demo}><Text style={styles.demoText}>DEMO</Text></View> : null}
              </View>
              <View style={styles.info}>
                <View style={styles.topline}>
                  <Text style={styles.category}>{place.category}</Text>
                  <View style={styles.rating}>
                    <Ionicons name="star" size={13} color={lightTheme.colors.accent} />
                    <Text style={styles.ratingText}>{place.rating}</Text>
                  </View>
                </View>
                <Text style={styles.name} numberOfLines={2}>{place.name}</Text>
                <View style={styles.location}>
                  <Ionicons name="location-outline" size={13} color={lightTheme.colors.muted} />
                  <Text style={styles.locationText} numberOfLines={1}>{place.location}</Text>
                </View>
                <View style={styles.meta}>
                  <Text style={styles.metaText}>{place.distance}</Text>
                  <View style={styles.metaDot} />
                  <Text style={styles.metaText}>{place.duration}</Text>
                  <Text style={styles.price}>Desde ${place.price}</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      ) : (
        <View style={styles.empty}>
          <Ionicons name="search-outline" size={25} color={lightTheme.colors.primary} />
          <Text style={styles.emptyTitle}>No encontramos resultados</Text>
          <Text style={styles.emptyText}>Prueba otra búsqueda o quita uno de los filtros.</Text>
          <Pressable onPress={() => { setCategory("Todos"); setQuery(""); setBudgetOnly(false); setNearbyOnly(false); }}>
            <Text style={styles.clearFilters}>Limpiar búsqueda y filtros</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { width: "100%", alignSelf: "center", maxWidth: 1120, padding: 20, paddingBottom: 34, gap: 20 },
  contentWide: { paddingHorizontal: 32, paddingTop: 30, gap: 22 },
  search: { minHeight: 58, borderRadius: 18, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, paddingHorizontal: 17, flexDirection: "row", alignItems: "center", gap: 11, shadowColor: lightTheme.colors.ink, shadowOpacity: 0.05, shadowRadius: 14, shadowOffset: { width: 0, height: 5 }, elevation: 2 },
  searchInput: { flex: 1, minHeight: 48, color: lightTheme.colors.text, fontSize: 14 },
  filters: { gap: 8, paddingVertical: 1 },
  filter: { minHeight: 40, borderRadius: 4, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, paddingHorizontal: 16, justifyContent: "center" },
  filterActive: { backgroundColor: lightTheme.colors.ink, borderColor: lightTheme.colors.ink },
  filterText: { color: lightTheme.colors.text, fontSize: 12, fontWeight: "600" },
  filterTextActive: { color: "white" },
  resultBar: { minHeight: 40, flexDirection: "row", alignItems: "center", gap: 8 },
  count: { flex: 1, color: lightTheme.colors.muted, fontSize: 13, fontWeight: "600" },
  quickFilter: { minHeight: 44, borderRadius: 9, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10 },
  quickFilterActive: { backgroundColor: lightTheme.colors.primary, borderColor: lightTheme.colors.primary },
  quickFilterText: { color: lightTheme.colors.primary, fontSize: 11, fontWeight: "700" },
  quickFilterTextActive: { color: "white" },
  list: { gap: 12 },
  listWide: { flexDirection: "row", flexWrap: "wrap" },
  card: { minHeight: 154, borderRadius: 4, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, flexDirection: "row", overflow: "hidden", shadowColor: lightTheme.colors.ink, shadowOpacity: 0.06, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 2 },
  cardWide: { width: "49%", minHeight: 154 },
  imageWrap: { width: 132, minHeight: 154, position: "relative", backgroundColor: lightTheme.colors.map },
  image: { width: "100%", height: "100%", minHeight: 154, backgroundColor: lightTheme.colors.map },
  demo: { position: "absolute", top: 8, left: 8, borderRadius: 4, backgroundColor: "rgba(23,56,42,0.9)", paddingHorizontal: 6, paddingVertical: 4 },
  demoText: { color: "white", fontSize: 8, fontWeight: "800", letterSpacing: 0.4 },
  info: { flex: 1, justifyContent: "center", padding: 16 },
  topline: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  category: { color: lightTheme.colors.primary, fontSize: 11, fontWeight: "700" },
  rating: { flexDirection: "row", alignItems: "center", gap: 3 },
  ratingText: { color: lightTheme.colors.text, fontSize: 11, fontWeight: "700" },
  name: { color: lightTheme.colors.text, fontSize: 17, lineHeight: 21, fontWeight: "800", marginTop: 8 },
  location: { flexDirection: "row", alignItems: "center", gap: 3, marginTop: 4 },
  locationText: { flex: 1, color: lightTheme.colors.muted, fontSize: 12 },
  meta: { flexDirection: "row", alignItems: "center", gap: 7, marginTop: 12 },
  metaText: { color: lightTheme.colors.text, fontSize: 11, fontWeight: "600" },
  metaDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: lightTheme.colors.muted },
  price: { marginLeft: "auto", color: lightTheme.colors.primary, fontSize: 11, fontWeight: "700" },
  empty: { minHeight: 220, borderRadius: 14, backgroundColor: lightTheme.colors.secondary, alignItems: "center", justifyContent: "center", padding: 24, gap: 9 },
  emptyTitle: { color: lightTheme.colors.text, fontSize: 17, fontWeight: "700" },
  emptyText: { color: lightTheme.colors.muted, textAlign: "center", fontSize: 13, lineHeight: 19 },
  clearFilters: { color: lightTheme.colors.primary, fontSize: 13, fontWeight: "700", marginTop: 3 },
});
