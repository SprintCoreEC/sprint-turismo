import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { lightTheme } from "../../shared/theme/theme";
export function OfflineScreen() { return <SafeAreaView style={styles.page}><View style={styles.content}><Text style={styles.title}>Sin conexión</Text><Text style={styles.message}>Revisa tu conexión a internet e inténtalo nuevamente.</Text></View></SafeAreaView>; }
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: lightTheme.colors.background }, content: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, gap: 8 }, title: { fontSize: 24, fontWeight: "800", color: lightTheme.colors.text }, message: { color: lightTheme.colors.muted, textAlign: "center" } });
