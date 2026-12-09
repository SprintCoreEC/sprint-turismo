# vitmap_ec

Starter de React Native + Expo + TypeScript para SprintCore. Conserva los archivos de identidad Expo y EAS existentes para que se puedan actualizar cuando se instancie una aplicación.

## Inicio rápido

1. Copia `.env.example` a `.env` y completa solo las variables públicas necesarias.
2. Ejecuta `npm install` y `npm start`.
3. Ejecuta `npm run validate` antes de entregar cambios.

La aplicación arranca sin backend, Sentry ni Supabase. Supabase se activa únicamente cuando `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY` existen.

Consulta [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md) y [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
