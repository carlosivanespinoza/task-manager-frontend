# Preguntas de cierre - EC3 F1 A9

## 1. ¿Qué es una aplicación de página única?

Es una aplicación que carga un solo documento HTML y después cambia las vistas con JavaScript. Cuando elijo Tareas en el menú, React Router cambia la dirección y muestra la página nueva sin pedirle al servidor otro HTML, por eso no se ve la recarga completa.

## 2. ¿Qué responsabilidad tiene BrowserRouter?

Da el contexto de navegación a toda la aplicación y usa el historial del navegador, así funcionan la dirección, Atrás y Adelante. Va una sola vez en main.tsx, envolviendo a App; si no está, hooks como useNavigate marcan error.

## 3. ¿Cuál es la diferencia entre Routes y Route?

Routes es el contenedor que revisa la dirección actual y escoge cuál ruta coincide. Cada Route dice qué elemento se muestra para una ruta, por ejemplo path="tasks" con TasksPage.

## 4. ¿Qué es una ruta índice?

Es la página que se muestra por defecto dentro de una ruta padre. En mi proyecto `<Route index element={<HomePage />} />` es lo que aparece en `/`.

## 5. ¿Qué beneficio ofrece un layout?

Junta la estructura que se repite en todas las páginas: encabezado, menú y pie de página. Así no copio esos componentes en cada página y si cambio el menú se cambia en todas.

## 6. ¿Qué función cumple Outlet?

Marca el lugar dentro de AppLayout donde React Router pone la página hija que coincide con la dirección. Sin Outlet el layout se ve pero el contenido de la página no aparece.

## 7. ¿Qué diferencia existe entre Link y NavLink?

Los dos navegan sin recargar. NavLink además sabe si su ruta está activa y me deja poner una clase distinta, por eso lo uso en el menú para pintar de azul la sección actual. Link lo uso en botones como Administrar tareas o Ver detalle.

## 8. ¿Por qué no se utilizan enlaces a para navegar internamente?

Porque un `<a href>` normal hace que el navegador pida todo el documento otra vez: se recarga la página y se pierde el estado que no está guardado, como la búsqueda. Link cambia la dirección sin recargar.

## 9. ¿Qué representa :taskId?

Es una parte variable de la ruta. En `/tasks/:taskId` lo que va después de `/tasks/` se guarda en el parámetro taskId, así una sola ruta sirve para el detalle de cualquier tarea.

## 10. ¿Cómo se recupera un parámetro dinámico?

Con el hook useParams dentro de la página: `const { taskId } = useParams<{ taskId: string }>();`. Después busco en tasks la tarea con ese id.

## 11. ¿Cuándo debe utilizarse useNavigate?

Cuando hay que navegar desde código después de una acción y no por un clic en un enlace. Lo usé al eliminar una tarea desde su detalle: si se eliminó, `navigate('/tasks', { replace: true })` regresa a la lista. Con replace, Atrás ya no regresa al detalle de una tarea que ya no existe.

## 12. ¿Qué función cumple la ruta *?

Atrapa cualquier dirección que no coincida con las demás rutas y muestra NotFoundPage con el mensaje de página no encontrada y un enlace para regresar al inicio.

## 13. ¿Por qué el estado continúa administrado por App?

Porque varias páginas usan las mismas tareas: el inicio muestra el resumen, Tareas tiene el CRUD y el detalle busca una tarea. Si cada página tuviera su copia, al editar en una no se vería en las otras. App es la fuente única y pasa datos y funciones por props.

## 14. ¿Por qué localStorage permanece en esta actividad?

Porque en esta actividad solo se reorganizó la navegación; la API REST se conecta hasta la Actividad 10. Así las tareas siguen guardándose al recargar y al cambiar de página.

## 15. ¿Qué dificultad encontraste y cómo la resolviste?

Al principio la opción Inicio se quedaba activa en todas las páginas porque `/` coincide con todo. Lo resolví agregando `end` al NavLink de Inicio. También tuve que cambiar el tipo de onDeleteTask a boolean, para que el detalle sepa si de verdad se eliminó la tarea o si cancelé, y solo navegar en el primer caso.
