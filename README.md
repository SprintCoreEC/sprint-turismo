# VITMAP EC

MVP móvil de turismo inteligente para descubrir destinos, crear rutas personalizadas y consultar ofertas locales.

## Funcionalidad incluida

- Inicio con recomendaciones cercanas y ruta sugerida.
- Exploración con categorías, búsqueda y filtros rápidos.
- Ruta visual con distancia, duración, presupuesto e itinerario.
- Ofertas demo con reclamo de cupones.
- Perfil con preferencias, lugares, rutas y cupones.
- Navegación inferior para Inicio, Explorar, Rutas, Ofertas y Perfil.
- Datos demostrativos claramente identificados hasta integrar APIs reales.

## Desarrollo

1. Instala dependencias con `npm install`.
2. Ejecuta `npm run dev` para abrir Expo Web o `npm start` para elegir plataforma.
3. Define `EXPO_PUBLIC_GOOGLE_MAPS_API_KEY` en `.env` para mapas interactivos nativos y web. Sin clave, se muestra un esquema de ruta y el enlace a Google Maps.
4. Usa `npm run validate` antes de entregar cambios.

La aplicación arranca sin backend. Supabase se activa únicamente cuando existen `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
