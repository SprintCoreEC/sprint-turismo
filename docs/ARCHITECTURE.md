# Arquitectura

`app` compone el arranque, providers y navegación. `core` contiene infraestructura transversal sin reglas de negocio: configuración, autenticación, HTTP y monitoreo. `integrations` contiene adaptadores opcionales de proveedores externos. `shared` reúne tokens visuales y componentes presentacionales. `screens` contiene las pantallas de la aplicación; cada módulo de negocio nuevo puede añadir su propia carpeta cuando lo necesite.

El núcleo también incluye conectividad, push notifications y selector de fecha. Push obtiene el token Expo, pero cada feature/proyecto decide mediante un callback o servicio propio cómo registrarlo en su backend; no presupone tablas ni endpoints.

En `shared/components`, `InlineLoader` sirve para listas y secciones; `LoadingModal` reutiliza la misma animación para bloquear la pantalla. Ambos aceptan una imagen de marca opcional, color de puntos y tamaño: se cambia la imagen o el tema, no el componente.

Una feature puede depender de `core` y `shared`, pero el núcleo no puede importar una feature. Las rutas se agregan en `src/app/navigation/RootNavigator.tsx` y los tipos viven junto al navegador que los utiliza.

El HTTP no fuerza un sobre de respuesta: cada endpoint decide su tipo `T`. Los reintentos no están activados por defecto; una feature debe optar explícitamente por ellos solo en operaciones idempotentes.
