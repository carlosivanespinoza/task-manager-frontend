# Pruebas de API REST - EC3 F2 A10

## Entorno

- Rama: `feature/api-rest-crud-remoto`
- Dirección pública usada por el Frontend: `/api`
- Backend: `task-api-express` versión EC2 F3 A8 (consultas paginadas) en http://localhost:3000, conectado a MongoDB Atlas
- Resultado de `pnpm lint`: sin errores
- Resultado de `pnpm build`: compilación correcta

## Casos ejecutados

| Caso | Método y ruta | Esperado | Obtenido | Resultado |
|---|---|---:|---:|---|
| Listar | GET /api/tasks?page=1&limit=5&sortBy=updatedAt&order=desc | 200 | 200 | Correcto |
| Crear | POST /api/tasks | 201 | 201 | Correcto |
| Título vacío | Sin solicitud | No hay POST | No hubo POST | Correcto |
| Editar título | PATCH /api/tasks/:id `{ title }` | 200 | 200 | Correcto |
| Completar | PATCH /api/tasks/:id `{ status: completed }` | 200 | 200 | Correcto |
| Reabrir | PATCH /api/tasks/:id `{ status: pending }` | 200 | 200 | Correcto |
| Eliminar cancelada | Sin solicitud | No hay DELETE | No hubo DELETE | Correcto |
| Eliminar | DELETE /api/tasks/:id | 204 | 204 sin cuerpo | Correcto |
| Buscar | GET ...&search=api | 200 | 200 | Correcto |
| Filtrar | GET ...&status=completed | 200 | 200 | Correcto |
| Ordenar | GET ...&sortBy=title&order=asc | 200 | 200 | Correcto |
| Página siguiente | GET ...page=2&limit=5 | 200 | 200 | Correcto |
| Detalle | GET /api/tasks/:id | 200 | 200 | Correcto |
| Recargar detalle | GET /api/tasks/:id | 200 | 200 | Correcto |
| Inexistente | GET /api/tasks/:id (ObjectId válido) | 404 | 404 | Correcto |
| API detenida | GET /api/tasks | Error de red | Mensaje y Reintentar | Correcto |
| Recuperación | Reintentar con la API encendida | 200 | 200 | Correcto |

## Evidencias

- Captura de la lista: lista remota en `/tasks` con datos de Atlas.
- Registro de solicitudes: durante el recorrido se registraron 56 solicitudes
  (28 GET 200, 6 POST 201, 3 PATCH 200, 2 DELETE 204, 1 GET 404 y 16 GET
  canceladas por AbortController).
- Captura del error y reintento: mensaje "No fue posible conectar con la API."
  con el Backend detenido y la lista recuperada al presionar Reintentar.
- Observaciones: al escribir "documentar" letra por letra se cancelaron 9
  consultas y solo se mostró el resultado de la última. En desarrollo,
  StrictMode ejecuta el efecto dos veces y la primera consulta también aparece
  como cancelada; es el comportamiento esperado.

No se incluyen URI, usuario ni contraseña de MongoDB Atlas.
