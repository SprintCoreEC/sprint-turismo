import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { lightTheme } from "../shared/theme/theme";

export function RoutesScreen() {
  const [generated, setGenerated] = useState(true);
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Tu ruta</Text>
      <Text style={styles.subtitle}>Diseñada para tu tiempo y presupuesto</Text>

      <View style={styles.map}>
        <View style={[styles.mapRoad, styles.roadOne]} />
        <View style={[styles.mapRoad, styles.roadTwo]} />
        <View style={[styles.mapRoad, styles.roadThree]} />
        <View style={[styles.stop, styles.stopOne]}><Text style={styles.stopText}>1</Text></View>
        <View style={[styles.stop, styles.stopTwo]}><Text style={styles.stopText}>2</Text></View>
        <View style={[styles.stop, styles.stopThree]}><Text style={styles.stopText}>3</Text></View>
        <View style={styles.youAreHere}><Text style={styles.youText}>Tú</Text></View>
      </View>

      <View style={styles.summary}>
        <View style={styles.metric}><Text style={styles.metricValue}>18 km</Text><Text style={styles.metricLabel}>distancia</Text></View>
        <View style={styles.metric}><Text style={styles.metricValue}>4 h</Text><Text style={styles.metricLabel}>duración</Text></View>
        <View style={styles.metric}><Text style={styles.metricValue}>$24</Text><Text style={styles.metricLabel}>aproximado</Text></View>
      </View>

      <View style={styles.controls}>
        <View style={styles.control}><Text style={styles.controlLabel}>Tiempo</Text><Text style={styles.controlValue}>4 horas</Text></View>
        <View style={styles.control}><Text style={styles.controlLabel}>Presupuesto</Text><Text style={styles.controlValue}>$30</Text></View>
        <View style={styles.control}><Text style={styles.controlLabel}>Interés</Text><Text style={styles.controlValue}>Cultura</Text></View>
      </View>

      <Text style={styles.sectionTitle}>Itinerario</Text>
      {[
        ["09:00", "Museo de Sitio Quitsato", "1 h 30 min", "$8"],
        ["11:00", "Mercado El Arenal", "1 h", "$6"],
        ["13:30", "Mitad del Mundo", "1 h 30 min", "$10"],
      ].map((stop, index) => (
        <View key={stop[1]} style={styles.stopRow}>
          <View style={styles.timeline}>
            <View style={styles.timelineDot} />
            {index < 2 ? <View style={styles.timelineLine} /> : null}
          </View>
          <View style={styles.stopCard}>
            <Text style={styles.time}>{stop[0]}</Text>
            <Text style={styles.stopName}>{stop[1]}</Text>
            <Text style={styles.stopMeta}>{stop[2]} · entrada aprox. {stop[3]}</Text>
          </View>
        </View>
      ))}

      <Pressable style={styles.generate} onPress={() => setGenerated(!generated)}>
        <Text style={styles.generateText}>{generated ? "Regenerar ruta" : "Ruta optimizada"}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 30, gap: 14 },
  title: { color: lightTheme.colors.text, fontSize: 30, fontWeight: "800" },
  subtitle: { color: lightTheme.colors.muted, marginTop: -8, marginBottom: 2 },
  map: { height: 220, borderRadius: 16, backgroundColor: lightTheme.colors.map, overflow: "hidden", borderWidth: 1, borderColor: lightTheme.colors.border },
  mapRoad: { position: "absolute", height: 7, backgroundColor: "rgba(255,255,255,.78)", borderRadius: 4, transform: [{ rotate: "-18deg"}] },
  roadOne: { width: 240, left: -20, top: 58 },
  roadTwo: { width: 220, left: 120, top: 128, transform: [{ rotate: "28deg"}] },
  roadThree: { width: 180, left: 30, top: 180, transform: [{ rotate: "8deg"}] },
  stop: { position: "absolute", width: 38, height: 38, borderRadius: 19, backgroundColor: lightTheme.colors.primary, borderWidth: 4, borderColor: "white", alignItems: "center", justifyContent: "center" },
  stopText: { color: "white", fontWeight: "900" },
  stopOne: { left: 38, top: 142 }, stopTwo: { left: 154, top: 76 }, stopThree: { right: 28, top: 24 },
  youAreHere: { position: "absolute", left: 12, top: 34, width: 44, height: 44, borderRadius: 22, backgroundColor: lightTheme.colors.ink, alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: "white" },
  youText: { color: "white", fontSize: 12, fontWeight: "800" },
  summary: { height: 74, borderRadius: 14, backgroundColor: lightTheme.colors.ink, flexDirection: "row", alignItems: "center" },
  metric: { flex: 1, alignItems: "center", borderRightWidth: 1, borderRightColor: "rgba(255,255,255,.15)" },
  metricValue: { color: "white", fontSize: 17, fontWeight: "900" },
  metricLabel: { color: "#CBD4CE", fontSize: 11, marginTop: 3 },
  controls: { flexDirection: "row", gap: 8 },
  control: { flex: 1, minHeight: 66, borderRadius: 12, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: "white", padding: 10, justifyContent: "center" },
  controlLabel: { color: lightTheme.colors.muted, fontSize: 11 },
  controlValue: { color: lightTheme.colors.text, fontSize: 13, fontWeight: "800", marginTop: 5 },
  sectionTitle: { color: lightTheme.colors.text, fontSize: 20, fontWeight: "800", marginTop: 4 },
  stopRow: { minHeight: 94, flexDirection: "row" },
  timeline: { width: 28, alignItems: "center" },
  timelineDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: lightTheme.colors.primary, marginTop: 15 },
  timelineLine: { width: 3, flex: 1, backgroundColor: lightTheme.colors.border, marginTop: 4 },
  stopCard: { flex: 1, height: 82, borderRadius: 12, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: "white", padding: 11 },
  time: { color: lightTheme.colors.primary, fontSize: 11, fontWeight: "900" },
  stopName: { color: lightTheme.colors.text, fontSize: 16, fontWeight: "800", marginTop: 3 },
  stopMeta: { color: lightTheme.colors.muted, fontSize: 12, marginTop: 5 },
  generate: { height: 52, borderRadius: 12, backgroundColor: lightTheme.colors.primary, alignItems: "center", justifyContent: "center" },
  generateText: { color: "white", fontSize: 16, fontWeight: "900" },
});
