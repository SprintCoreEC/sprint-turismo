import {
  Text,
  TextInput,
  View,
  StyleSheet,
  type TextInputProps,
} from "react-native";
import { lightTheme } from "../theme/theme";
type Props = TextInputProps & { label: string; error?: string };
export function TextInputField({ label, error, ...props }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={lightTheme.colors.muted}
        style={[styles.input, error ? styles.error : undefined]}
        {...props}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { gap: 8 },
  label: { color: lightTheme.colors.text, fontWeight: "800", fontSize: 13 },
  input: {
    borderWidth: 1,
    borderColor: lightTheme.colors.border,
    borderRadius: lightTheme.radius.lg,
    minHeight: 52,
    paddingHorizontal: 16,
    color: lightTheme.colors.text,
    backgroundColor: lightTheme.colors.surface,
    fontSize: 15,
  },
  error: { borderColor: lightTheme.colors.danger },
  errorText: { color: lightTheme.colors.danger },
});
