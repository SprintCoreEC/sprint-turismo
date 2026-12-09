import { ActivityIndicator, Modal, Text, View, StyleSheet } from "react-native";
import { lightTheme } from "../theme/theme";
export function LoadingOverlay({
  visible,
  label = "Cargando…",
}: {
  visible: boolean;
  label?: string;
}) {
  return (
    <Modal transparent visible={visible} accessibilityViewIsModal>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <ActivityIndicator color={lightTheme.colors.primary} />
          <Text style={styles.text}>{label}</Text>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "#00000066",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 24,
    gap: 12,
    alignItems: "center",
  },
  text: { color: lightTheme.colors.text },
});
