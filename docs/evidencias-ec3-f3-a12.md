# Evidencias EC3 F3 A12

## Identificación

- Repositorio: https://github.com/carlosivanespinoza/task-manager-frontend
- Rama: `ec3-a12-pruebas-despliegue` (integrada en `main`)
- Commit desplegado: `8ce665617e50451607a4e25754137f5946297544`
- Etiqueta: `v1.0.0` ("Liberacion Frontend 1.0.0") sobre ese commit
- URL Frontend: https://task-manager-frontend-carlos.onrender.com
- URL Backend: https://task-api-carlos.onrender.com
- Fecha: 2026-12-01

## Calidad

- Instalación: `pnpm install --frozen-lockfile` sin cambios en el lockfile.
- verify: `pnpm verify` ejecuta oxlint, Vitest y build sin errores (también en el build de Render).
- Pruebas: 3 archivos y 9 pruebas aprobadas (session.service, guardas y http.service).
- Build y preview: `dist` construido con `VITE_API_URL=http://localhost:3001/api` y servido con `pnpm preview` en el puerto 4173.

## Producción (comprobación local del build)

- health: 200 en http://localhost:3001/health.
- health/database: 200 en http://localhost:3001/health/database.
- Ruta profunda: `/tasks` y `/tasks/:taskId` cargados directamente devuelven index.html con 200.
- CORS: el Backend responde `Access-Control-Allow-Origin: http://localhost:4173` y no responde el encabezado para http://localhost:4174; desde ese origen el navegador bloquea el login.

## Producción en Render

- `/health`: 200 `{"status":"ok"}`.
- `/health/database`: 200, Atlas `connected`.
- `/api/auth/me` sin token: 401.
- CORS: la preflight desde el origen del Frontend responde `Access-Control-Allow-Origin: https://task-manager-frontend-carlos.onrender.com`.
- Bundle: el JavaScript publicado contiene `https://task-api-carlos.onrender.com/api`.
- Rewrite: `/tasks/x` responde 200 con index.html.
- Encabezados: `nosniff`, `X-Frame-Options: DENY` y `Referrer-Policy` presentes.
- Prueba de humo: `FRONTEND_URL=https://task-manager-frontend-carlos.onrender.com BACKEND_URL=https://task-api-carlos.onrender.com pnpm smoke:production` → "Prueba de humo aprobada."

### Problemas del primer despliegue

1. Render ejecuta `pnpm install --prod=false` antes del build y pnpm 12 rechaza ese argumento. Se agregó `SKIP_INSTALL_DEPS=true` en `render.yaml` (commit `fdeb7f9`).
2. Una prueba esperaba la URL fija `/api/tasks`, pero en Render la `VITE_API_URL` del entorno tiene prioridad sobre `.env.test`. La prueba ahora compara con `API_URL` (commit `8ce6656`).

## Aceptación

| Caso | Resultado | Evidencia |
|---|---|---|
| Registro y login | Correcto | Actividad 11, build local y login en Render |
| Restauración | Correcto | Recarga directa de /tasks/:taskId en Render conserva la sesión |
| CRUD user | Correcto: crear, editar y completar | Tarea "Validar despliegue en Render v1.0.0" en Render |
| Búsqueda y filtro | Correcto | "render" → 2 resultados; Completadas → 1 resultado en Render |
| Detalle y 404 | Correcto | /tasks/:taskId y /no-existe en Render |
| 403 user | Correcto | DELETE manual con token de user → 403 FORBIDDEN; la tarea sigue (200) |
| 401 sin token | Correcto | GET /api/tasks sin token → 401 en Render |
| 204 admin | Correcto en el build local | En Render no se repitió (requiere la cuenta admin) |
| Logout | Correcto | El siguiente login va a /tasks |

## Liberación

| Lugar | Commit |
|---|---|
| `git show v1.0.0` | `8ce6656` |
| GitHub `main` y `v1.0.0` | `8ce6656` |
| Render (Deploy live) | `8ce6656` |

## Seguridad

- [x] Sin tokens.
- [x] Sin contraseñas.
- [x] Sin MONGODB_URI.
- [x] Sin JWT_SECRET.
