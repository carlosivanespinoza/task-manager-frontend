# Lista de liberación Frontend 1.0.0

Solo se marcan los criterios que ya tienen evidencia.

## Calidad

- [x] Instalación congelada aprobada.
- [x] pnpm verify aprobado.
- [x] Nueve pruebas aprobadas.
- [x] build y preview aprobados.

## Producción

- [ ] VITE_API_URL usa HTTPS y /api. (pendiente: URL del Backend en Render)
- [ ] CORS_ORIGIN coincide con Frontend. (comprobado en local con http://localhost:4173; falta el origen de Render)
- [x] render.yaml está sincronizado.
- [x] Rewrite SPA funciona. (comprobado con `pnpm preview`; falta comprobarlo en Render)
- [ ] Salud y Atlas responden 200. (200 en local; falta la URL pública)
- [ ] Prueba de humo aprobada. (requiere las URL HTTPS)

## Aceptación

- [x] Registro login restauración y logout.
- [x] CRUD como user.
- [x] 403 de user.
- [x] 204 de admin.
- [x] Filtros paginación detalle y 404.
- [x] 401 elimina sesión inválida.

## Seguridad y versión

- [x] No existen secretos en Git.
- [x] Las evidencias ocultan credenciales.
- [x] README y CHANGELOG actualizados.
- [ ] v1.0.0 apunta al commit desplegado. (se etiqueta después del despliegue)
