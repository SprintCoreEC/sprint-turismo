import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { categories, places, type Category, type Place } from "../data/tourism";
import { SmartRouteMap } from "../features/routes/SmartRouteMap";
import { PageHeader } from "../shared/components/PageHeader";
import { lightTheme } from "../shared/theme/theme";

const minutesFor = (duration: string) =>
  Number(duration.match(/(\d+)\s*h/)?.[1] ?? 0) * 60
  + Number(duration.match(/(\d+)\s*min/)?.[1] ?? 0);

function buildRoute(budget: number, hours: number, interest: Category, variation: number): Place[] {
  let spent = 0;
  let usedMinutes = 0;
  const ranked = [...places].sort(
    (a, b) => Number(b.category === interest) - Number(a.category === interest) || b.rating - a.rating,
  );
  const offset = variation % ranked.length;
  return [...ranked.slice(offset), ...ranked.slice(0, offset)]
    .filter((place) => {
      const nextMinutes = minutesFor(place.duration) + (usedMinutes ? 25 : 0);
      if (spent + place.price > budget || usedMinutes + nextMinutes > hours * 60) return false;
      spent += place.price;
      usedMinutes += nextMinutes;
      return true;
    })
    .slice(0, 4);
}

export function RoutesScreen() {
  const [budgetText, setBudgetText] = useState("30");
  const [hoursText, setHoursText] = useState("4");
  const [interest, setInterest] = useState<Category>("Cultura");
  const [query, setQuery] = useState(0);
  const { width } = useWindowDimensions();
  const wide = width >= 820;
  const budget = Math.max(0, Number(budgetText) || 0);
  const hours = Math.max(1, Number(hoursText) || 1);
  const route = useMemo(() => buildRoute(budget, hours, interest, query), [budget, hours, interest, query]);
  const total = route.reduce((sum, place) => sum + place.price, 0);
  const totalMinutes = route.reduce((sum, place) => sum + minutesFor(place.duration), 0)
    + Math.max(0, route.length - 1) * 25;

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.content, wide && styles.contentWide]}
    >
      <PageHeader
        title="Diseña tu recorrido"
        subtitle="Ajusta tiempo, presupuesto e intereses para crear un plan local."
      />

      <View style={styles.assistant}>
        <Text style={styles.promptTitle}>¿Qué te gustaría hacer hoy?</Text>
        <Text style={styles.promptCopy}>
          Con ${budget || 0} y {hours} {hours === 1 ? "hora" : "horas"} puedes descubrir {interest.toLowerCase()}.
        </Text>
        <View style={styles.inputs}>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Presupuesto · USD</Text>
            <TextInput
              accessibilityLabel="Presupuesto en dólares"
              value={budgetText}
              onChangeText={setBudgetText}
              keyboardType="decimal-pad"
              style={styles.input}
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Tiempo · horas</Text>
            <TextInput
              accessibilityLabel="Horas disponibles"
              value={hoursText}
              onChangeText={setHoursText}
              keyboardType="decimal-pad"
              style={styles.input}
            />
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {categories.map(({ name }) => {
            const selected = interest === name;
            return (
              <Pressable
                key={name}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setInterest(name)}
                style={[styles.chip, selected && styles.chipActive]}
              >
                <Text style={[styles.chipText, selected && styles.chipTextActive]}>{name}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {route.length ? (
        <SmartRouteMap places={route} />
      ) : (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Ajusta tu plan</Text>
          <Text style={styles.emptyText}>Aumenta el tiempo o presupuesto para encontrar una experiencia.</Text>
        </View>
      )}

      <View style={styles.summary}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{route.length}</Text>
          <Text style={styles.metricLabel}>paradas</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{Math.floor(totalMinutes / 60)} h {totalMinutes % 60 || ""}</Text>
          <Text style={styles.metricLabel}>duración estimada</Text>
        </View>
        <View style={[styles.metric, styles.metricLast]}>
          <Text style={styles.metricValue}>${total}</Text>
          <Text style={styles.metricLabel}>costo aprox.</Text>
        </View>
      </View>

      <View style={styles.itineraryHeading}>
        <Text style={styles.sectionTitle}>Paradas de tu ruta</Text>
        <Text style={styles.demoLabel}>PLAN PERSONALIZADO</Text>
      </View>
      {route.map((place, index) => (
        <View key={place.id} style={styles.stopRow}>
          <View style={styles.timeline}>
            <View style={styles.timelineDot}><Text style={styles.timelineNumber}>{index + 1}</Text></View>
            {index < route.length - 1 ? <View style={styles.timelineLine} /> : null}
          </View>
          <View style={styles.stopCard}>
            <Text style={styles.time}>{place.hours}</Text>
            <Text style={styles.stopName}>{place.name}</Text>
            <Text style={styles.stopMeta}>{place.duration} · ${place.price} · {place.category}</Text>
          </View>
        </View>
      ))}

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          Confirma horarios, precios y condiciones con cada establecimiento antes de salir.
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => setQuery((value) => value + 1)}
        style={({ pressed }) => [styles.generate, pressed && styles.generatePressed]}
      >
        <Text style={styles.generateText}>Generar otra ruta</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { width: "100%", alignSelf: "center", maxWidth: 1120, padding: 20, paddingBottom: 38, gap: 20 },
  contentWide: { paddingHorizontal: 32, paddingTop: 30, gap: 22 },
  assistant: { borderRadius: 22, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, padding: 20, gap: 14, shadowColor: lightTheme.colors.ink, shadowOpacity: 0.06, shadowRadius: 16, shadowOffset: { width: 0, height: 7 }, elevation: 2 },
  promptTitle: { color: lightTheme.colors.text, fontSize: 19, fontWeight: "800" },
  promptCopy: { color: lightTheme.colors.muted, fontSize: 13, lineHeight: 19, marginTop: -7 },
  inputs: { flexDirection: "row", gap: 10 },
  field: { flex: 1, gap: 5 },
  fieldLabel: { color: lightTheme.colors.muted, fontSize: 11, fontWeight: "600" },
  input: { height: 52, borderRadius: 16, borderWidth: 1, borderColor: lightTheme.colors.border, paddingHorizontal: 16, backgroundColor: lightTheme.colors.background, color: lightTheme.colors.text, fontSize: 16, fontWeight: "700" },
  chips: { gap: 8, paddingVertical: 1 },
  chip: { minHeight: 42, borderRadius: 21, borderWidth: 1, borderColor: lightTheme.colors.border, paddingHorizontal: 16, justifyContent: "center" },
  chipActive: { backgroundColor: lightTheme.colors.ink, borderColor: lightTheme.colors.ink },
  chipText: { color: lightTheme.colors.text, fontSize: 11, fontWeight: "600" },
  chipTextActive: { color: "white" },
  summary: { minHeight: 82, borderRadius: 20, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, flexDirection: "row", alignItems: "center" },
  metric: { flex: 1, minHeight: 44, alignItems: "center", justifyContent: "center", borderRightWidth: 1, borderRightColor: lightTheme.colors.border },
  metricLast: { borderRightWidth: 0 },
  metricValue: { color: lightTheme.colors.text, fontSize: 16, fontWeight: "800", fontVariant: ["tabular-nums"] },
  metricLabel: { color: lightTheme.colors.muted, fontSize: 10, marginTop: 3 },
  itineraryHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 3 },
  sectionTitle: { color: lightTheme.colors.text, fontSize: 19, fontWeight: "800" },
  demoLabel: { color: lightTheme.colors.muted, fontSize: 9, letterSpacing: 0.6, fontWeight: "700" },
  stopRow: { minHeight: 96, flexDirection: "row" },
  timeline: { width: 34, alignItems: "center" },
  timelineDot: { width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: lightTheme.colors.primary, marginTop: 12 },
  timelineNumber: { color: "white", fontSize: 10, fontWeight: "800" },
  timelineLine: { width: 2, flex: 1, backgroundColor: lightTheme.colors.border, marginTop: 4 },
  stopCard: { flex: 1, minHeight: 92, borderRadius: 18, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, padding: 16, justifyContent: "center", shadowColor: lightTheme.colors.ink, shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 1 },
  time: { color: lightTheme.colors.primary, fontSize: 10, fontWeight: "700" },
  stopName: { color: lightTheme.colors.text, fontSize: 15, fontWeight: "700", marginTop: 4 },
  stopMeta: { color: lightTheme.colors.muted, fontSize: 11, marginTop: 5 },
  disclaimer: { borderRadius: 10, backgroundColor: lightTheme.colors.secondary, padding: 12 },
  disclaimerText: { color: lightTheme.colors.green, fontSize: 12, lineHeight: 17 },
  generate: { minHeight: 54, borderRadius: 18, backgroundColor: lightTheme.colors.primary, alignItems: "center", justifyContent: "center" },
  generatePressed: { opacity: 0.84 },
  generateText: { color: "white", fontSize: 14, fontWeight: "700" },
  empty: { minHeight: 180, borderRadius: 14, padding: 20, alignItems: "center", justifyContent: "center", backgroundColor: lightTheme.colors.secondary },
  emptyTitle: { color: lightTheme.colors.text, fontSize: 17, fontWeight: "700" },
  emptyText: { color: lightTheme.colors.muted, lineHeight: 20, textAlign: "center", marginTop: 7 },
});
