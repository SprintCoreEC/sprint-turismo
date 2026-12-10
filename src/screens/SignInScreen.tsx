import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../core/auth/AuthProvider";
import { Button } from "../shared/components/Button";
import { LoadingOverlay } from "../shared/components/LoadingOverlay";
import { TextInputField } from "../shared/components/TextInputField";
import { lightTheme } from "../shared/theme/theme";
export function SignInScreen() {
  const auth = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    setLoading(true);
    try {
      await auth.signIn(email, password);
    } catch (error) {
      Alert.alert(
        "No fue posible iniciar sesión",
        error instanceof Error ? error.message : "Error inesperado",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Iniciar sesión</Text>
        <TextInputField
          label="Correo"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInputField
          label="Contraseña"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <Button
          title="Continuar"
          loading={loading}
          onPress={() => void submit()}
        />
      </ScrollView>
      <LoadingOverlay visible={!auth.ready} label="Restaurando sesión…" />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: lightTheme.colors.background },
  content: { padding: 28, gap: 20, justifyContent: "center", flexGrow: 1 },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: lightTheme.colors.text,
    marginBottom: 10,
    letterSpacing: -0.7,
  },
});
