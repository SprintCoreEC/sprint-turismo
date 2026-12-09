# Crear una aplicación

Conserva el directorio `vitmap_ec` como base. Antes de distribuir una aplicación, actualiza en `app.json` y `eas.json` el nombre visible, slug, scheme, identificadores iOS/Android, iconos, permisos, proyecto EAS y canales. Si se usan Firebase o notificaciones nativas, agrega archivos de configuración nuevos; nunca copies los de otra app.

Configura `.env` desde `.env.example`. Las variables `EXPO_PUBLIC_*` son visibles en el bundle; no incluyas secretos de servidor, service-role keys ni tokens de carga de Sentry.
