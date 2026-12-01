# Configuración de despliegue EC3 F3 A12

## Frontend

- Repositorio: https://github.com/carlosivanespinoza/task-manager-frontend
  (Render despliega desde la copia privada `ELGITUBERODF/task-manager-frontend`, con las mismas ramas y etiqueta)
- Rama desplegada: `ec3-a12-pruebas-despliegue`; `main` y `v1.0.0` apuntan al mismo commit (`8ce6656`)
- Servicio: `task-manager-frontend-carlos` (sitio estático en Render, creado como Blueprint desde `render.yaml`)
- URL: https://task-manager-frontend-carlos.onrender.com
- Build: `corepack enable && pnpm install --frozen-lockfile && pnpm verify`
- `SKIP_INSTALL_DEPS=true`: evita el `pnpm install --prod=false` automático de Render, que pnpm 12 rechaza
- Publicación: `dist`
- VITE_API_URL: https://task-api-carlos.onrender.com/api
- Rewrite: `/*` hacia `/index.html`
- Encabezados: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`

## Backend relacionado

- Repositorio: https://github.com/carlosivanespinoza/task-api-express
  (Render despliega desde la copia privada `ELGITUBERODF/task-api-express`)
- Rama desplegada: `ec3-a11-sesion-frontend` (commit `fc2264b`)
- Servicio: `task-api-carlos` (Web Service Node, plan gratuito)
- URL: https://task-api-carlos.onrender.com
- Build: `npx -y pnpm@12.3.4 install --frozen-lockfile && npx -y pnpm@12.3.4 run build`
- Start: `node dist/server.js`
- CORS_ORIGIN: https://task-manager-frontend-carlos.onrender.com (origen exacto, sin ruta ni diagonal final)
- Salud: `/health` (también es el health check de Render)
- Salud de Atlas: `/health/database`
- Secretos: MONGODB_URI capturado por el alumno en el panel; JWT_SECRET generado por Render. Ninguno está en Git.
- Documentación: `/api-docs` (pendiente en el Backend A12)

## Matriz por ambiente

| Elemento | Desarrollo | Prueba local del build | Producción |
|---|---|---|---|
| VITE_API_URL | `/api` (proxy de Vite) | `http://localhost:3001/api` | `https://task-api-carlos.onrender.com/api` |
| Origen del Frontend | http://localhost:5173 | http://localhost:4173 (`pnpm preview`) | https://task-manager-frontend-carlos.onrender.com |
| CORS_ORIGIN del Backend | http://localhost:5173 | http://localhost:4173 | https://task-manager-frontend-carlos.onrender.com |
| Pruebas automatizadas | `.env.test` con `/api` | — | Se ejecutan en el build de Render (`pnpm verify`) |

`VITE_API_URL` queda dentro del JavaScript publicado: no es un secreto y cambiarla
exige un nuevo build. No se copian MONGODB_URI, JWT_SECRET, tokens ni contraseñas.
