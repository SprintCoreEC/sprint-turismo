import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../core/auth/AuthProvider";
import { Button } from "../shared/components/Button";
import { ConfirmModal } from "../shared/components/ConfirmModal";
import { lightTheme } from "../shared/theme/theme";

export function HomeScreen({
  navigation,
}: {
  navigation: { navigate(name: "SignIn"): void };
}) {
  const auth = useAuth();
  const [confirming, setConfirming] = useState(false);
  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>VITMAP EC · STARTER</Text>
        <Text style={styles.title}>
          Infraestructura lista para tu próxima app.
        </Text>
        <Text style={styles.copy}>
          Navegación, tema, componentes, cliente HTTP, monitoreo y autenticación
          opcional ya están conectados.
        </Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Estado de Supabase</Text>
          <Text style={styles.copy}>
            {auth.configured
              ? auth.session
                ? "Sesión autenticada."
                : "Configurado; inicia sesión para probarlo."
              : "Deshabilitado. La app funciona sin credenciales."}
          </Text>
          {auth.configured && !auth.session ? (
            <Button
              title="Iniciar sesión"
              onPress={() => navigation.navigate("SignIn")}
            />
          ) : null}
          {auth.session ? (
            <Button
              title="Cerrar sesión"
              variant="secondary"
              onPress={() => setConfirming(true)}
            />
          ) : null}
        </View>
        <Text style={styles.note}>
          Edita tokens, componentes y la feature de ejemplo; no necesitas
          reconstruir el núcleo.
        </Text>
      </ScrollView>
      <ConfirmModal
        visible={confirming}
        title="Cerrar sesión"
        message="Se eliminará la sesión local de este dispositivo."
        confirmLabel="Salir"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false);
          void auth.signOut();
        }}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: lightTheme.colors.background },
  content: { padding: 24, gap: 18 },
  eyebrow: {
    color: lightTheme.colors.primary,
    fontWeight: "800",
    letterSpacing: 1,
  },
  title: {
    fontSize: 32,
    lineHeight: 39,
    fontWeight: "800",
    color: lightTheme.colors.text,
  },
  copy: { color: lightTheme.colors.muted, fontSize: 16, lineHeight: 23 },
  card: { backgroundColor: "white", borderRadius: 20, padding: 20, gap: 12 },
  cardTitle: { color: lightTheme.colors.text, fontWeight: "700", fontSize: 18 },
  note: { color: lightTheme.colors.muted, fontStyle: "italic" },
});
