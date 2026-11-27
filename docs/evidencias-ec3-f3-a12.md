# Evidencias EC3 F3 A12

## Identificación

- Repositorio: https://github.com/carlosivanespinoza/task-manager-frontend
- Rama: `ec3-a12-pruebas-despliegue`
- Commit: se registra al etiquetar
- Etiqueta: v1.0.0 (pendiente del despliegue)
- URL Frontend: pendiente (Render)
- URL Backend: pendiente (Render)
- Fecha: 2026-11-27

## Calidad

- Instalación: `pnpm install --frozen-lockfile` sin cambios en el lockfile.
- verify: `pnpm verify` ejecuta oxlint, Vitest y build sin errores.
- Pruebas: 3 archivos y 9 pruebas aprobadas (session.service, guardas y http.service).
- Build y preview: `dist` construido con `VITE_API_URL=http://localhost:3001/api` y servido con `pnpm preview` en el puerto 4173.

## Producción (comprobación local del build)

- health: 200 en http://localhost:3001/health.
- health/database: 200 en http://localhost:3001/health/database.
- Ruta profunda: `/tasks` y `/tasks/:taskId` cargados directamente devuelven index.html con 200.
- CORS: el Backend responde `Access-Control-Allow-Origin: http://localhost:4173` y no responde el encabezado para http://localhost:4174; desde ese origen el navegador bloquea el login.
- Prueba de humo: el script exige HTTPS; se ejecuta con las URL públicas de Render.

## Aceptación

| Caso | Resultado | Evidencia |
|---|---|---|
| Registro y login | Correcto | Actividad 11 y login en el build |
| Restauración | Correcto | Recarga de /tasks/:taskId en el build |
| CRUD user | Correcto: POST 201 y PATCH 200 | Captura del build como user |
| 403 user | Correcto | DELETE manual desde el build |
| 204 admin | Correcto | Captura del build como admin |
| Filtros y página | Correcto | Filtro de completadas en el build |
| Logout | Correcto | El siguiente login va a /tasks |

## Seguridad

- [x] Sin tokens.
- [x] Sin contraseñas.
- [x] Sin MONGODB_URI.
- [x] Sin JWT_SECRET.
