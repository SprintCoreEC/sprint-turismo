import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "../../core/auth/AuthProvider";
import { NotificationProvider } from "../../core/notifications/NotificationProvider";

export function AppProviders({ children }: React.PropsWithChildren) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider><NotificationProvider>{children}</NotificationProvider></AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
