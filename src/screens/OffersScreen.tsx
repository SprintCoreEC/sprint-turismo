import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { offers } from "../data/tourism";
import { lightTheme } from "../shared/theme/theme";

export function OffersScreen() {
  const [claimed, setClaimed] = useState<string[]>([]);
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Ofertas cercanas</Text>
      <Text style={styles.subtitle}>Promociones locales seleccionadas para esta zona</Text>
      <View style={styles.notice}><Text style={styles.noticeText}>Datos demo · No representan disponibilidad comercial real</Text></View>
      {offers.map((offer) => {
        const isClaimed = claimed.includes(offer.id);
        return (
          <View key={offer.id} style={styles.card}>
            <Image source={{ uri: offer.image }} style={styles.image} />
            <View style={styles.discount}><Text style={styles.discountText}>{offer.discount}</Text></View>
            <View style={styles.info}>
              <Text style={styles.place}>{offer.place} · {offer.distance}</Text>
              <Text style={styles.offerTitle}>{offer.title}</Text>
              <Text style={styles.validity}>{offer.expires}</Text>
              <Pressable
                style={[styles.claim, isClaimed && styles.claimed]}
                onPress={() => setClaimed((current) => current.includes(offer.id) ? current : [...current, offer.id])}
              >
                <Text style={[styles.claimText, isClaimed && styles.claimedText]}>{isClaimed ? "Cupón reclamado" : "Reclamar cupón"}</Text>
              </Pressable>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 30, gap: 14 },
  title: { color: lightTheme.colors.text, fontSize: 30, fontWeight: "800" },
  subtitle: { color: lightTheme.colors.muted, marginTop: -8 },
  notice: { borderRadius: 10, backgroundColor: lightTheme.colors.secondary, paddingHorizontal: 12, paddingVertical: 9 },
  noticeText: { color: lightTheme.colors.green, fontSize: 12, fontWeight: "700" },
  card: { minHeight: 182, borderRadius: 16, borderWidth: 1, borderColor: lightTheme.colors.border, backgroundColor: "white", overflow: "hidden", flexDirection: "row" },
  image: { width: 132, height: "100%", backgroundColor: lightTheme.colors.map },
  discount: { position: "absolute", left: 8, top: 8, backgroundColor: lightTheme.colors.primary, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 6 },
  discountText: { color: "white", fontSize: 12, fontWeight: "900" },
  info: { flex: 1, padding: 12, justifyContent: "center" },
  place: { color: lightTheme.colors.primary, fontSize: 11, fontWeight: "800" },
  offerTitle: { color: lightTheme.colors.text, fontSize: 17, lineHeight: 21, fontWeight: "800", marginTop: 7 },
  validity: { color: lightTheme.colors.muted, fontSize: 12, marginTop: 7 },
  claim: { height: 40, borderRadius: 10, backgroundColor: lightTheme.colors.ink, alignItems: "center", justifyContent: "center", marginTop: 12 },
  claimed: { backgroundColor: lightTheme.colors.secondary, borderWidth: 1, borderColor: lightTheme.colors.green },
  claimText: { color: "white", fontSize: 13, fontWeight: "900" },
  claimedText: { color: lightTheme.colors.green },
});
