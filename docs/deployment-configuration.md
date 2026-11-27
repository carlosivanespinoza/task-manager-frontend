# Configuración de despliegue EC3 F3 A12

## Frontend

- Repositorio: https://github.com/carlosivanespinoza/task-manager-frontend
- Rama: `main` (la liberación se integra desde `ec3-a12-pruebas-despliegue`)
- Servicio: `task-manager-frontend-carlos` (sitio estático en Render, definido en `render.yaml`)
- URL: https://FRONTEND.onrender.com (pendiente de crear el Blueprint)
- Build: `corepack enable && pnpm install --frozen-lockfile && pnpm verify`
- Publicación: `dist`
- VITE_API_URL: https://BACKEND.onrender.com/api
- Rewrite: `/*` hacia `/index.html`
- Encabezados: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`

## Backend relacionado

- Repositorio: https://github.com/carlosivanespinoza/task-api-express
- Rama con el contrato de sesión: `ec3-a11-sesion-frontend`
- URL: https://BACKEND.onrender.com (pendiente)
- CORS_ORIGIN: https://FRONTEND.onrender.com (origen exacto, sin ruta ni diagonal final)
- Salud: `/health`
- Salud de Atlas: `/health/database`
- Documentación: `/api-docs` (pendiente en el Backend A12)

## Matriz por ambiente

| Elemento | Desarrollo | Prueba local del build | Producción |
|---|---|---|---|
| VITE_API_URL | `/api` (proxy de Vite) | `http://localhost:3001/api` | `https://BACKEND.onrender.com/api` |
| Origen del Frontend | http://localhost:5173 | http://localhost:4173 (`pnpm preview`) | https://FRONTEND.onrender.com |
| CORS_ORIGIN del Backend | http://localhost:5173 | http://localhost:4173 | Origen HTTPS exacto del Frontend |
| Pruebas automatizadas | `.env.test` con `/api` | — | Se ejecutan en el build de Render (`pnpm verify`) |

`VITE_API_URL` queda dentro del JavaScript publicado: no es un secreto y cambiarla
exige un nuevo build. No se copian MONGODB_URI, JWT_SECRET, tokens ni contraseñas.
