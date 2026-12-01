# Lista de liberación Frontend 1.0.0

Solo se marcan los criterios que ya tienen evidencia.

## Calidad

- [x] Instalación congelada aprobada.
- [x] pnpm verify aprobado.
- [x] Nueve pruebas aprobadas.
- [x] build y preview aprobados.

## Producción

- [x] VITE_API_URL usa HTTPS y /api. (`https://task-api-carlos.onrender.com/api`)
- [x] CORS_ORIGIN coincide con Frontend. (`https://task-manager-frontend-carlos.onrender.com`)
- [x] render.yaml está sincronizado.
- [x] Rewrite SPA funciona. (`/tasks/x` responde 200 en Render)
- [x] Salud y Atlas responden 200.
- [x] Prueba de humo aprobada.

## Aceptación

- [x] Registro login restauración y logout.
- [x] CRUD como user. (también en Render)
- [x] 403 de user. (también en Render)
- [x] 204 de admin. (en el build local; en Render no se repitió)
- [x] Filtros paginación detalle y 404.
- [x] 401 elimina sesión inválida.

## Seguridad y versión

- [x] No existen secretos en Git.
- [x] Las evidencias ocultan credenciales.
- [x] README y CHANGELOG actualizados.
- [x] v1.0.0 apunta al commit desplegado. (`8ce6656` en Git, GitHub y Render)
