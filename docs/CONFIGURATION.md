# Configuración

- `EXPO_PUBLIC_BACKEND_URL`: URL base del backend; si falta, el cliente HTTP rechaza la solicitud con un error claro.
- `EXPO_PUBLIC_SENTRY_DSN`: habilita Sentry; vacío lo deshabilita.
- `EXPO_PUBLIC_SENTRY_ENVIRONMENT`: etiqueta de entorno.
- `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY`: habilitan Supabase; ambos vacíos mantienen el modo sin autenticación.
- `SENTRY_AUTH_TOKEN`: secreto exclusivo de EAS/CI para publicar símbolos; nunca se incluye en `.env.example` con valor.
