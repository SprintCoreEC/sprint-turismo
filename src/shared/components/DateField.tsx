import { useState } from "react";
import DateTimePicker, {
  type DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { lightTheme } from "../theme/theme";
type Props = {
  label?: string;
  value?: Date;
  onChange(date: Date): void;
  minDate?: Date;
  maxDate?: Date;
  mode?: "date" | "time";
  disabled?: boolean;
};
export function DateField({
  label,
  value,
  onChange,
  minDate,
  maxDate,
  mode = "date",
  disabled,
}: Props) {
  const [open, setOpen] = useState(false);
  const date = value ?? new Date();
  const formatted =
    mode === "time"
      ? date.toLocaleTimeString(undefined, {
          hour: "2-digit",
          minute: "2-digit",
        })
      : date.toLocaleDateString();
  const change = (_event: DateTimePickerEvent, next?: Date) => {
    if (Platform.OS === "android") setOpen(false);
    if (next) onChange(next);
  };
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <Pressable
        disabled={disabled}
        onPress={() => setOpen(true)}
        style={[styles.field, disabled && styles.disabled]}
      >
        <Text style={styles.value}>{formatted}</Text>
      </Pressable>
      {open ? (
        <DateTimePicker
          value={date}
          mode={mode}
          minimumDate={minDate}
          maximumDate={maxDate}
          onChange={change}
        />
      ) : null}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { gap: 8 },
  label: { color: lightTheme.colors.text, fontWeight: "800", fontSize: 13 },
  field: {
    minHeight: 52,
    justifyContent: "center",
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: lightTheme.colors.border,
    borderRadius: lightTheme.radius.lg,
    backgroundColor: lightTheme.colors.surface,
  },
  disabled: { opacity: 0.5 },
  value: { color: lightTheme.colors.text },
});
