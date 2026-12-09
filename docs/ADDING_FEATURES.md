# Agregar una feature

1. Crea `src/screens/orders/` y, si lo necesita, carpetas hermanas `src/services/orders`, `src/hooks` y `src/types` con nombres específicos.
2. Expón una pantalla desde la feature y agrega su ruta tipada en `RootNavigator`.
3. Usa `http.get<T>` o `http.post<T>` con tipos propios de la feature.
4. Reutiliza `Button`, `TextInputField`, `LoadingOverlay` y `ConfirmModal`; cambia los tokens o props, no dupliques componentes.
5. Añade pruebas de contrato o regresión en `scripts/`.

Para push, usa `enablePushNotifications(async (token) => api.registerDevice(token))`; la plantilla obtiene permiso y token, mientras que la feature define el endpoint y el usuario asociado.
