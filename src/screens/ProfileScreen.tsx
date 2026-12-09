import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { lightTheme } from "../shared/theme/theme";

export function ProfileScreen() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}><Text style={styles.avatarText}>MO</Text></View>
        <View>
          <Text style={styles.name}>Marco Ortiz</Text>
          <Text style={styles.location}>Explorador local · Quito</Text>
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}><Text style={styles.statValue}>8</Text><Text style={styles.statLabel}>visitados</Text></View>
        <View style={styles.stat}><Text style={styles.statValue}>3</Text><Text style={styles.statLabel}>rutas</Text></View>
        <View style={styles.stat}><Text style={styles.statValue}>5</Text><Text style={styles.statLabel}>cupones</Text></View>
      </View>

      <Text style={styles.sectionTitle}>Mis preferencias</Text>
      <View style={styles.tags}>
        {["Naturaleza", "Cultura", "Gastronomía", "Bajo presupuesto"].map((tag) => (
          <View key={tag} style={styles.tag}><Text style={styles.tagText}>{tag}</Text></View>
        ))}
      </View>

      {[
        ["Lugares guardados", "6 destinos"],
        ["Mis rutas", "3 recorridos"],
        ["Promociones reclamadas", "2 cupones activos"],
        ["Historial", "8 lugares visitados"],
      ].map((item) => (
        <Pressable key={item[0]} style={styles.row}>
          <View>
            <Text style={styles.rowTitle}>{item[0]}</Text>
            <Text style={styles.rowMeta}>{item[1]}</Text>
          </View>
          <Text style={styles.rowAction}>Abrir</Text>
        </Pressable>
      ))}

      <View style={styles.businessCard}>
        <Text style={styles.businessTitle}>¿Tienes un negocio turístico?</Text>
        <Text style={styles.businessText}>Publica experiencias y promociones en VITMAP.</Text>
        <Pressable style={styles.businessAction}><Text style={styles.businessActionText}>Solicitar panel</Text></Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 30, gap: 14 },
  profileHeader: { flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: { width: 62, height: 62, borderRadius: 31, backgroundColor: lightTheme.colors.secondary, borderWidth: 2, borderColor: lightTheme.colors.green, alignItems: "center", justifyContent: "center" },
  avatarText: { color: lightTheme.colors.green, fontSize: 18, fontWeight: "900" },
  name: { color: lightTheme.colors.text, fontSize: 21, fontWeight: "800" },
  location: { color: lightTheme.colors.muted, marginTop: 4 },
  stats: { height: 82, borderRadius: 14, backgroundColor: lightTheme.colors.ink, flexDirection: "row", alignItems: "center" },
  stat: { flex: 1, alignItems: "center", borderRightWidth: 1, borderRightColor: "rgba(255,255,255,.15)" },
  statValue: { color: "white", fontSize: 21, fontWeight: "900" },
  statLabel: { color: "#CBD4CE", fontSize: 11, marginTop: 3 },
  sectionTitle: { color: lightTheme.colors.text, fontSize: 20, fontWeight: "800", marginTop: 4 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: { height: 36, borderRadius: 18, backgroundColor: lightTheme.colors.secondary, justifyContent: "center", paddingHorizontal: 12 },
  tagText: { color: lightTheme.colors.green, fontSize: 12, fontWeight: "800" },
  row: { minHeight: 68, borderRadius: 12, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: "white", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 14 },
  rowTitle: { color: lightTheme.colors.text, fontSize: 15, fontWeight: "800" },
  rowMeta: { color: lightTheme.colors.muted, fontSize: 12, marginTop: 4 },
  rowAction: { color: lightTheme.colors.primary, fontSize: 12, fontWeight: "900" },
  businessCard: { marginTop: 4, borderRadius: 14, backgroundColor: lightTheme.colors.accent, padding: 16 },
  businessTitle: { color: lightTheme.colors.ink, fontSize: 17, fontWeight: "900" },
  businessText: { color: lightTheme.colors.ink, fontSize: 13, marginTop: 5 },
  businessAction: { alignSelf: "flex-start", height: 40, borderRadius: 10, backgroundColor: lightTheme.colors.ink, paddingHorizontal: 14, justifyContent: "center", marginTop: 12 },
  businessActionText: { color: "white", fontSize: 13, fontWeight: "900" },
});
