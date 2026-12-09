import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { offers } from "../data/tourism";
import { PageHeader } from "../shared/components/PageHeader";
import { lightTheme } from "../shared/theme/theme";

export function OffersScreen() {
  const [claimed, setClaimed] = useState<string[]>([]);
  const { width } = useWindowDimensions();
  const wide = width >= 820;
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, wide && styles.contentWide]}>
      <PageHeader title="Ofertas para tu recorrido" subtitle="Beneficios de establecimientos locales." />

      <View style={styles.notice}>
        <Ionicons name="information-circle-outline" size={17} color={lightTheme.colors.primary} />
        <Text style={styles.noticeText}>Promociones de demostración · disponibilidad no confirmada</Text>
      </View>

      <View style={[styles.list, wide && styles.listWide]}>
        {offers.map((offer) => {
          const isClaimed = claimed.includes(offer.id);
          return (
            <View key={offer.id} style={[styles.card, wide && styles.cardWide]}>
              <View style={styles.imageWrap}>
                <Image source={{ uri: offer.image }} style={styles.image} accessibilityLabel={`Foto referencial de ${offer.place}`} />
                <View style={styles.discount}><Text style={styles.discountText}>{offer.discount}</Text></View>
                <View style={styles.demoBadge}><Text style={styles.demoText}>DEMO</Text></View>
              </View>
              <View style={styles.info}>
                <View style={styles.placeLine}>
                  <Text style={styles.place} numberOfLines={1}>{offer.place}</Text>
                  <Text style={styles.distance}>{offer.distance}</Text>
                </View>
                <Text style={styles.offerTitle}>{offer.title}</Text>
                <View style={styles.validityRow}>
                  <Ionicons name="time-outline" size={14} color={lightTheme.colors.muted} />
                  <Text style={styles.validity}>{offer.expires}</Text>
                </View>
                <Text style={styles.terms}>{offer.terms}</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: isClaimed }}
                  style={[styles.claim, isClaimed && styles.claimed]}
                  onPress={() => setClaimed((current) => current.includes(offer.id) ? current : [...current, offer.id])}
                >
                  <Ionicons
                    name={isClaimed ? "checkmark-circle-outline" : "ticket-outline"}
                    size={17}
                    color={isClaimed ? lightTheme.colors.primary : "white"}
                  />
                  <Text style={[styles.claimText, isClaimed && styles.claimedText]}>
                    {isClaimed ? "Cupón reclamado" : "Reclamar cupón"}
                  </Text>
                </Pressable>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { width: "100%", alignSelf: "center", maxWidth: 1120, padding: 20, paddingBottom: 30, gap: 16 },
  contentWide: { paddingHorizontal: 32, paddingTop: 26, gap: 18 },
  notice: { minHeight: 44, borderRadius: 10, backgroundColor: lightTheme.colors.secondary, paddingHorizontal: 12, flexDirection: "row", alignItems: "center", gap: 8 },
  noticeText: { flex: 1, color: lightTheme.colors.green, fontSize: 12, fontWeight: "600" },
  list: { gap: 14 },
  listWide: { flexDirection: "row", flexWrap: "wrap" },
  card: { borderRadius: 14, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: lightTheme.colors.surface, overflow: "hidden" },
  cardWide: { width: "48.5%" },
  imageWrap: { height: 156, position: "relative", backgroundColor: lightTheme.colors.map },
  image: { width: "100%", height: "100%", backgroundColor: lightTheme.colors.map },
  discount: { position: "absolute", top: 10, left: 10, borderRadius: 6, backgroundColor: lightTheme.colors.primary, paddingHorizontal: 9, paddingVertical: 6 },
  discountText: { color: "white", fontSize: 13, fontWeight: "800" },
  demoBadge: { position: "absolute", top: 10, right: 10, borderRadius: 4, backgroundColor: "rgba(23,56,42,0.9)", paddingHorizontal: 7, paddingVertical: 5 },
  demoText: { color: "white", fontSize: 8, fontWeight: "800", letterSpacing: 0.4 },
  info: { padding: 14, gap: 7 },
  placeLine: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  place: { flex: 1, color: lightTheme.colors.primary, fontSize: 12, fontWeight: "700" },
  distance: { color: lightTheme.colors.muted, fontSize: 11 },
  offerTitle: { color: lightTheme.colors.text, fontSize: 17, lineHeight: 22, fontWeight: "700" },
  validityRow: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 1 },
  validity: { color: lightTheme.colors.muted, fontSize: 12 },
  terms: { color: lightTheme.colors.muted, fontSize: 12, lineHeight: 17, marginTop: 1 },
  claim: { minHeight: 44, borderRadius: 10, marginTop: 4, backgroundColor: lightTheme.colors.primary, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7 },
  claimed: { backgroundColor: lightTheme.colors.secondary, borderWidth: 1, borderColor: lightTheme.colors.border },
  claimText: { color: "white", fontSize: 13, fontWeight: "700" },
  claimedText: { color: lightTheme.colors.primary },
});
