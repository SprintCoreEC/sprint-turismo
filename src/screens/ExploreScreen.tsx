import { useMemo, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { categories, places, type Category } from "../data/tourism";
import { lightTheme } from "../shared/theme/theme";

export function ExploreScreen() {
  const [category, setCategory] = useState<Category | "Todos">("Todos");
  const [query, setQuery] = useState("");
  const results = useMemo(() => places.filter((place) =>
    (category === "Todos" || place.category === category) &&
    place.name.toLowerCase().includes(query.toLowerCase()),
  ), [category, query]);

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Explorar</Text>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Buscar destino o experiencia"
        placeholderTextColor={lightTheme.colors.muted}
        style={styles.search}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {(["Todos", ...categories.map((item) => item.name)] as Array<Category | "Todos">).map((item) => (
          <Pressable key={item} onPress={() => setCategory(item)} style={[styles.filter, category === item && styles.filterActive]}>
            <Text style={[styles.filterText, category === item && styles.filterTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.filterRow}>
        <Text style={styles.count}>{results.length} lugares encontrados</Text>
        <Pressable style={styles.quickFilter}><Text style={styles.quickFilterText}>Hasta $15</Text></Pressable>
        <Pressable style={styles.quickFilter}><Text style={styles.quickFilterText}>≤30 km</Text></Pressable>
      </View>
      <View style={styles.list}>
        {results.map((place) => (
          <Pressable key={place.id} style={styles.card}>
            <Image source={{ uri: place.image }} style={styles.image} />
            {place.demo ? <View style={styles.demo}><Text style={styles.demoText}>DEMO</Text></View> : null}
            <View style={styles.info}>
              <View style={styles.topline}>
                <Text style={styles.category}>{place.category}</Text>
                <Text style={styles.rating}>★ {place.rating}</Text>
              </View>
              <Text style={styles.name}>{place.name}</Text>
              <Text style={styles.location}>{place.location}</Text>
              <View style={styles.meta}>
                <Text style={styles.metaText}>{place.distance}</Text>
                <Text style={styles.dot}>•</Text>
                <Text style={styles.metaText}>{place.duration}</Text>
                <Text style={styles.price}>Desde ${place.price}</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 30, gap: 14 },
  title: { color: lightTheme.colors.text, fontSize: 30, fontWeight: "800" },
  search: { height: 50, borderRadius: 12, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: "white", paddingHorizontal: 16, color: lightTheme.colors.text },
  filters: { gap: 8, paddingVertical: 2 },
  filter: { height: 38, borderRadius: 19, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: "white", paddingHorizontal: 14, justifyContent: "center" },
  filterActive: { backgroundColor: lightTheme.colors.ink, borderColor: lightTheme.colors.ink },
  filterText: { color: lightTheme.colors.text, fontWeight: "700" },
  filterTextActive: { color: "white" },
  filterRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  count: { flex: 1, color: lightTheme.colors.muted, fontSize: 13 },
  quickFilter: { height: 34, borderRadius: 17, backgroundColor: lightTheme.colors.secondary, justifyContent: "center", paddingHorizontal: 10 },
  quickFilterText: { color: lightTheme.colors.green, fontSize: 12, fontWeight: "800" },
  list: { gap: 12 },
  card: { minHeight: 150, borderRadius: 16, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: "white", flexDirection: "row", overflow: "hidden" },
  image: { width: 126, height: "100%", minHeight: 150, backgroundColor: lightTheme.colors.map },
  demo: { position: "absolute", top: 8, left: 8, borderRadius: 6, backgroundColor: "rgba(23,37,30,.88)", paddingHorizontal: 6, paddingVertical: 4 },
  demoText: { color: "white", fontSize: 8, fontWeight: "900" },
  info: { flex: 1, justifyContent: "center", padding: 12 },
  topline: { flexDirection: "row", justifyContent: "space-between" },
  category: { color: lightTheme.colors.primary, fontSize: 12, fontWeight: "800" },
  rating: { color: lightTheme.colors.text, fontSize: 12, fontWeight: "800" },
  name: { color: lightTheme.colors.text, fontSize: 17, lineHeight: 21, fontWeight: "800", marginTop: 6 },
  location: { color: lightTheme.colors.muted, fontSize: 13, marginTop: 4 },
  meta: { flexDirection: "row", alignItems: "center", marginTop: 12, flexWrap: "wrap" },
  metaText: { color: lightTheme.colors.text, fontSize: 12, fontWeight: "700" },
  dot: { color: lightTheme.colors.muted, marginHorizontal: 5 },
  price: { marginLeft: "auto", color: lightTheme.colors.green, fontSize: 12, fontWeight: "800" },
});
