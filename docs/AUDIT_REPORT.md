# Auditoría y extracción

La aplicación de origen contenía navegación por roles, Supabase, Sentry, conectividad, cliente HTTP y componentes de UI. Se conservaron los patrones reutilizables: arranque Expo, navegación tipada, monitoreo opcional, HTTP, autenticación opcional y componentes base.

Se excluyeron reglas y datos de dominio: social, perfiles, discoteca, tickets, pedidos, pagos, recompensas, promociones, roles y assets de marca. El material histórico no activo se conserva bajo `legacy/` para consulta y está excluido del compilador.
