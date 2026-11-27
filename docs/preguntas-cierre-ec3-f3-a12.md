# Preguntas de cierre EC3 F3 A12

## 1. ¿Qué diferencia existe entre prueba automatizada, humo y aceptación?

La prueba automatizada corre sola con Vitest y revisa piezas del código, como el servicio de sesión o las guardas, sin navegador ni API. La prueba de humo es rápida y se hace después de publicar: solo revisa que el sitio, una ruta profunda y la salud de la API respondan. La aceptación es el recorrido completo con la API real: registro, login, CRUD, permisos y errores.

## 2. ¿Por qué Fetch simulado no demuestra que Atlas funciona?

Porque en la prueba yo decido qué responde fetch con vi.fn; nunca se llega a Express ni a la base de datos. Demuestra que mi cliente HTTP trata bien un 204 o un 401, pero no que la API o Atlas estén disponibles.

## 3. ¿Qué comprueba una guarda y qué seguridad continúa en el Backend?

La guarda decide qué pantalla mostrar: si no hay sesión manda a /login y si está validando muestra un mensaje. La seguridad real sigue en Express, que verifica el JWT en cada solicitud y exige admin para eliminar.

## 4. ¿Por qué VITE_API_URL es pública y JWT_SECRET no?

VITE_API_URL se mete dentro del JavaScript que descarga cualquier navegador; lo comprobé buscando la dirección dentro de dist. JWT_SECRET solo existe en el servidor y con él se firman los tokens; si se publicara, cualquiera podría crear tokens de admin.

## 5. ¿Por qué cambiar VITE_API_URL exige otro build?

Porque Vite reemplaza la variable por su valor al construir. El archivo de dist ya tiene la dirección escrita; cambiar la variable después no modifica lo que ya está publicado.

## 6. ¿Qué función cumple la reescritura hacia index.html?

Si alguien abre /tasks/123 directamente, el servidor no tiene ese archivo. La regla manda index.html para cualquier ruta y después React Router decide qué página mostrar o si es un 404.

## 7. ¿Qué diferencia existe entre build, deploy y release?

Build es generar los archivos de dist. Deploy es publicar ese build en un servidor como Render. Release es la versión aprobada y marcada, en este caso v1.0.0, que apunta al commit que se desplegó.

## 8. ¿Por qué CORS_ORIGIN debe ser exacto?

Porque el navegador compara el origen completo (protocolo, dominio y puerto). En la prueba el Backend permitía http://localhost:4173 y desde http://localhost:4174 el login se bloqueó. Usar * dejaría que cualquier página use la API desde el navegador.

## 9. ¿Qué diferencia existe entre 401 y 403?

401 es que no hay una identidad válida, por ejemplo un token alterado, y la aplicación cierra la sesión. 403 es que la identidad es válida pero no tiene permiso, como un user que intenta eliminar; la sesión sigue.

## 10. ¿Por qué ocultar Eliminar no sustituye la autorización?

Porque cualquiera puede mandar un DELETE sin usar la interfaz. Lo probé con una solicitud manual con el token de user y la API respondió 403.

## 11. ¿Cómo demuestras que v1.0.0 corresponde al deploy?

Comparando el hash del commit que aparece en Render con el de `git show v1.0.0` y con el de GitHub. Si los tres son iguales, la etiqueta es exactamente lo que se publicó.

## 12. ¿Qué mejorarías para un sistema sensible?

Guardaría la sesión en cookies HttpOnly en lugar de sessionStorage, agregaría refresh tokens y revocación, haría que cada tarea pertenezca a un usuario y agregaría pruebas de extremo a extremo y monitoreo en producción.
