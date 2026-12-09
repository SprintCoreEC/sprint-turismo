const trim = (value?: string) => value?.trim() || undefined;

export const env = {
  backendUrl: trim(process.env.EXPO_PUBLIC_BACKEND_URL)?.replace(/\/+$/, ""),
  sentryDsn: trim(process.env.EXPO_PUBLIC_SENTRY_DSN),
  sentryEnvironment:
    trim(process.env.EXPO_PUBLIC_SENTRY_ENVIRONMENT) ??
    (__DEV__ ? "development" : "production"),
  supabaseUrl: trim(process.env.EXPO_PUBLIC_SUPABASE_URL),
  supabaseAnonKey: trim(process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY),
  googleMapsApiKey: trim(process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY),
};

export const hasSupabaseConfig = Boolean(
  env.supabaseUrl && env.supabaseAnonKey,
);
