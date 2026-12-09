 import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { Component, type ErrorInfo, type ReactNode, useEffect } from "react";
import { View, Text } from "react-native";
import { Sentry, captureError } from "../../core/monitoring/monitoring";
import { RootNavigator } from "../navigation/RootNavigator";
import { AppProviders } from "../providers/AppProviders";
import { useNetworkStatus } from "../../core/connectivity/useNetworkStatus";
import { useSupabaseRealtimeLifecycle } from "../../integrations/supabase/useRealtimeLifecycle";
import { OfflineScreen } from "../../screens/system/OfflineScreen";

SplashScreen.preventAutoHideAsync().catch((error) => captureError(error, "app.splash.preventAutoHide"));

class RootErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    captureError(
      error,
      `app.boundary:${info.componentStack?.slice(0, 80) ?? "root"}`,
    );
  }
  render() {
    return this.state.failed ? (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 24,
        }}
      >
        <Text>Ocurrió un error inesperado.</Text>
      </View>
    ) : (
      this.props.children
    );
  }
}

function Application() {
  const online = useNetworkStatus();
  useSupabaseRealtimeLifecycle(online);
  useEffect(() => { void SplashScreen.hideAsync().catch((error) => captureError(error, "app.splash.hide")); }, []);
  return <><StatusBar style="dark" translucent backgroundColor="transparent" />{online ? <RootNavigator /> : <OfflineScreen />}</>;
}

function Bootstrap() {
  return (
    <RootErrorBoundary>
      <AppProviders>
        <Application />
      </AppProviders>
    </RootErrorBoundary>
  );
}
export const AppBootstrap = Sentry.wrap(Bootstrap);
