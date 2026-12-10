import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PageHeader } from "../shared/components/PageHeader";
import { lightTheme } from "../shared/theme/theme";

const profileSections: Array<{
  label: string;
  detail: string;
  icon: keyof typeof Ionicons.glyphMap;
}> = [
  { label: "Lugares guardados", detail: "6 destinos", icon: "bookmark-outline" },
  { label: "Mis rutas", detail: "3 recorridos", icon: "map-outline" },
  { label: "Promociones reclamadas", detail: "2 cupones activos", icon: "ticket-outline" },
  { label: "Historial", detail: "8 lugares visitados", icon: "time-outline" },
];

export function ProfileScreen() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      <PageHeader title="Tu perfil" subtitle="Guarda tus lugares y preferencias." />

      <View style={styles.identity}>
        <View style={styles.avatar}><Text style={styles.avatarText}>VT</Text></View>
        <View style={styles.identityCopy}>
          <Text style={styles.name}>Viajero VITMAP</Text>
          <Text style={styles.location}>Quito · perfil de demostración</Text>
        </View>
        <Ionicons name="person-circle-outline" size={22} color={lightTheme.colors.muted} />
      </View>

      <View style={styles.notice}>
        <Ionicons name="information-circle-outline" size={16} color={lightTheme.colors.primary} />
        <Text style={styles.noticeText}>Los datos de actividad son ejemplos y no se guardan en una cuenta.</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>8</Text>
          <Text style={styles.statLabel}>visitados</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>rutas</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>5</Text>
          <Text style={styles.statLabel}>cupones</Text>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Tus intereses</Text>
        <Text style={styles.sectionHint}>DEMO</Text>
      </View>
      <View style={styles.tags}>
        {["Naturaleza", "Cultura", "Gastronomía", "Bajo presupuesto"].map((tag) => (
          <View key={tag} style={styles.tag}><Text style={styles.tagText}>{tag}</Text></View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Tu actividad</Text>
      <View style={styles.activity}>
        {profileSections.map((item, index) => (
          <View key={item.label} style={[styles.row, index === profileSections.length - 1 && styles.lastRow]}>
            <View style={styles.rowIcon}>
              <Ionicons name={item.icon} size={19} color={lightTheme.colors.primary} />
            </View>
            <View style={styles.rowCopy}>
              <Text style={styles.rowTitle}>{item.label}</Text>
              <Text style={styles.rowMeta}>{item.detail}</Text>
            </View>
            <Text style={styles.soon}>Demo</Text>
          </View>
        ))}
      </View>

      <View style={styles.businessCard}>
        <View style={styles.businessIcon}>
          <Ionicons name="storefront-outline" size={21} color="white" />
        </View>
        <View style={styles.businessCopy}>
          <Text style={styles.businessTitle}>¿Tienes un negocio turístico?</Text>
          <Text style={styles.businessText}>El panel para establecimientos estará disponible próximamente.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { width: "100%", alignSelf: "center", maxWidth: 860, padding: 20, paddingBottom: 34, gap: 20 },
  identity: { minHeight: 86, borderRadius: 20, padding: 16, backgroundColor: lightTheme.colors.surface, borderWidth: 1, borderColor: lightTheme.colors.border, flexDirection: "row", alignItems: "center", gap: 14, shadowColor: lightTheme.colors.ink, shadowOpacity: 0.05, shadowRadius: 14, shadowOffset: { width: 0, height: 5 }, elevation: 2 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: lightTheme.colors.secondary, alignItems: "center", justifyContent: "center" },
  avatarText: { color: lightTheme.colors.primary, fontSize: 15, fontWeight: "800" },
  identityCopy: { flex: 1, gap: 3 },
  name: { color: lightTheme.colors.text, fontSize: 17, fontWeight: "700" },
  location: { color: lightTheme.colors.muted, fontSize: 12 },
  notice: { minHeight: 42, borderRadius: 9, backgroundColor: lightTheme.colors.secondary, paddingHorizontal: 11, flexDirection: "row", alignItems: "center", gap: 7 },
  noticeText: { flex: 1, color: lightTheme.colors.green, fontSize: 11, lineHeight: 16 },
  stats: { minHeight: 88, borderRadius: 20, backgroundColor: lightTheme.colors.ink, flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  stat: { flex: 1, alignItems: "center", gap: 3 },
  statValue: { color: "white", fontSize: 19, fontWeight: "800", fontVariant: ["tabular-nums"] },
  statLabel: { color: "#D8E3DB", fontSize: 11 },
  divider: { width: 1, height: 32, backgroundColor: "rgba(255,255,255,0.18)" },
  sectionHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { color: lightTheme.colors.text, fontSize: 18, fontWeight: "700" },
  sectionHint: { color: lightTheme.colors.muted, fontSize: 9, fontWeight: "700", letterSpacing: 0.5 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: { minHeight: 34, borderRadius: 9, backgroundColor: lightTheme.colors.secondary, justifyContent: "center", paddingHorizontal: 11 },
  tagText: { color: lightTheme.colors.green, fontSize: 11, fontWeight: "600" },
  activity: { borderRadius: 20, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, paddingHorizontal: 16 },
  row: { minHeight: 68, flexDirection: "row", alignItems: "center", gap: 11, borderBottomWidth: 1, borderBottomColor: lightTheme.colors.border },
  lastRow: { borderBottomWidth: 0 },
  rowIcon: { width: 34, height: 34, borderRadius: 9, backgroundColor: lightTheme.colors.secondary, alignItems: "center", justifyContent: "center" },
  rowCopy: { flex: 1, gap: 3 },
  rowTitle: { color: lightTheme.colors.text, fontSize: 13, fontWeight: "700" },
  rowMeta: { color: lightTheme.colors.muted, fontSize: 11 },
  soon: { color: lightTheme.colors.muted, fontSize: 10, fontWeight: "600" },
  businessCard: { minHeight: 84, borderRadius: 12, backgroundColor: lightTheme.colors.ink, padding: 14, flexDirection: "row", alignItems: "center", gap: 12 },
  businessIcon: { width: 40, height: 40, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.12)", alignItems: "center", justifyContent: "center" },
  businessCopy: { flex: 1, gap: 4 },
  businessTitle: { color: "white", fontSize: 14, fontWeight: "700" },
  businessText: { color: "#D8E3DB", fontSize: 11, lineHeight: 16 },
});
