const app = require("./app.json");

const iosGoogleServicesFile = process.env.GOOGLE_SERVICES_IOS;
const androidGoogleServicesFile = process.env.GOOGLE_SERVICES_ANDROID;
const googleMapsApiKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

module.exports = () => ({
  ...app.expo,

  ios: {
    ...app.expo.ios,
    ...(iosGoogleServicesFile
      ? { googleServicesFile: iosGoogleServicesFile }
      : {}),
    ...(googleMapsApiKey
      ? { config: { ...(app.expo.ios?.config || {}), googleMapsApiKey } }
      : {}),
  },

  android: {
    ...app.expo.android,
    ...(androidGoogleServicesFile
      ? { googleServicesFile: androidGoogleServicesFile }
      : {}),
    ...(googleMapsApiKey
      ? { config: { ...(app.expo.android?.config || {}), googleMaps: { apiKey: googleMapsApiKey } } }
      : {}),
  },

  plugins: [
    ...app.expo.plugins,
    ["expo-location", { locationWhenInUsePermission: "VITMAP usa tu ubicación para mostrar destinos cercanos y crear rutas turísticas." }],
    // Expo executes file mods in reverse registration order. These adjustments
    // must run after the official plugin, including on a fresh prebuild.
    "./plugins/withSentryAndroidOrder",
    "./plugins/withSentryIOSSymbols",

    [
      "@sentry/react-native/expo",
      {
        url: "https://sentry.io",
        organization: "sprintcore-sas",
        project: "nyxsocial-mobile",
        useNativeInit: true,
        options: {
          dsn: process.env.EXPO_PUBLIC_SENTRY_DSN || "",
          environment:
            process.env.EXPO_PUBLIC_SENTRY_ENVIRONMENT ||
            (process.env.EAS_BUILD_PROFILE === "development"
              ? "development"
              : process.env.EAS_BUILD_PROFILE === "preview"
                ? "staging"
                : process.env.EAS_BUILD_PROFILE === "production"
                  ? "production"
                  : process.env.NODE_ENV === "production"
                    ? "production"
                    : "development"),
          enabled: Boolean(process.env.EXPO_PUBLIC_SENTRY_DSN),
          sendDefaultPii: false,
          enableAutoSessionTracking: true,
          debug: false,
          enableLogs: false,
          enableCaptureFailedRequests: false,
          enableNetworkBreadcrumbs: false,
          enableAutoBreadcrumbTracking: false,
          enableSystemEventBreadcrumbs: false,
          enableMemoryIntrospection: false,
          attachScreenshot: false,
          attachViewHierarchy: false,
          reportAccessibilityIdentifier: false,
        },
        experimental_android: {
          enableAndroidGradlePlugin: true,
          includeProguardMapping: true,
          autoUploadProguardMapping: true,
          uploadNativeSymbols: true,
          autoUploadNativeSymbols: true,
          includeNativeSources: false,
          includeSourceContext: false,
        },
      },
    ],
  ],
});
