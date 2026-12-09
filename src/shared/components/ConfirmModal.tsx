import { Modal, StyleSheet, Text, View } from "react-native";
import { Button } from "./Button";
import { lightTheme } from "../theme/theme";
type Props = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm(): void;
  onCancel(): void;
};
export function ConfirmModal({
  visible,
  title,
  message,
  confirmLabel = "Confirmar",
  onConfirm,
  onCancel,
}: Props) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Button
              title="Cancelar"
              variant="secondary"
              onPress={onCancel}
              style={styles.action}
            />
            <Button
              title={confirmLabel}
              onPress={onConfirm}
              style={styles.action}
            />
          </View>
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
    padding: 24,
  },
  card: { backgroundColor: "white", padding: 24, borderRadius: 20, gap: 12 },
  title: { fontSize: 20, fontWeight: "700", color: lightTheme.colors.text },
  message: { color: lightTheme.colors.muted },
  actions: { flexDirection: "row", gap: 8, marginTop: 8 },
  action: { flex: 1 },
});
