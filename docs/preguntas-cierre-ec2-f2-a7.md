# Preguntas de cierre - EC2 F2 A7

## 1. ¿Qué diferencia existe entre una variable local y el estado de React?

Una variable normal se vuelve a crear cada vez que el componente se dibuja, entonces pierde su valor, y aunque la cambie la pantalla no se actualiza. El estado React lo recuerda entre renderizados y cuando lo cambio con su función, React vuelve a dibujar el componente con el valor nuevo.

## 2. ¿Qué valores devuelve useState?

Un arreglo con dos cosas: el valor actual y una función para cambiarlo. Por ejemplo `const [tasks, setTasks] = useState<Task[]>(...)`, donde tasks es la colección y setTasks es la que pide el cambio.

## 3. ¿Por qué useState se declara en el nivel superior del componente?

Porque React identifica cada estado por el orden en que se llaman los Hooks. Si lo pongo dentro de un if o un ciclo, ese orden podría cambiar entre renderizados y React confundiría un estado con otro.

## 4. ¿Qué significa que un campo sea controlado?

Que lo que se ve en el input sale del estado (value) y cada vez que escribo, onChange actualiza ese estado. Así el estado y el campo siempre tienen lo mismo, y por eso puedo limpiar el campo solo con `setTitle('')` o mostrar el contador de caracteres.

## 5. ¿Por qué handleSubmit utiliza preventDefault?

Porque un formulario por defecto recarga la página al enviarse, y como las tareas están solo en memoria se perderían. preventDefault cancela ese comportamiento para que React se encargue del envío.

## 6. ¿Cómo comunica TaskForm una nueva tarea a App?

App le pasa la función handleAddTask por la prop onAddTask. Cuando envío el formulario, TaskForm llama `onAddTask(normalizedTitle)` con el título, y App es la que crea la tarea y actualiza el estado.

## 7. ¿Por qué App funciona como fuente de verdad?

Porque la colección se guarda una sola vez, en App. TaskSummary, TaskActions y TaskList reciben ese mismo arreglo por props, entonces no hay copias que se puedan desincronizar y todo cambia al mismo tiempo.

## 8. ¿Cómo se implementa Create sin utilizar push?

Con spread: `setTasks((currentTasks) => [newTask, ...currentTasks])`. Se arma un arreglo nuevo con la tarea nueva al inicio y luego todas las anteriores, sin tocar el arreglo original.

## 9. ¿Cómo permite map actualizar una sola tarea?

map recorre todas las tareas y regresa un arreglo nuevo. Si el id no es el que busco regreso la tarea igual, y si es el mismo regreso una copia con `{ ...task, ... }` cambiando solo el estado o el título y updatedAt. Así solo cambia esa tarea y conserva su id y su createdAt.

## 10. ¿Cómo utiliza filter la operación Delete?

filter se queda solo con las tareas que cumplen la condición `task.id !== id`, o sea todas menos la que quiero borrar. En el desafío usé lo mismo pero con `task.status !== 'completed'` para borrar todas las completadas de una vez.

## 11. ¿Por qué se emplea una función actualizadora en setTasks?

Porque el nuevo estado depende del anterior. Al pasarle una función, React me da el estado más reciente (currentTasks) aunque haya otros cambios pendientes, y así no trabajo con una versión vieja del arreglo.

## 12. ¿Qué información conserva TaskItem como estado local?

Solo lo de la edición: isEditing, para saber si muestra el formulario o el título, y draftTitle, que es el texto que voy escribiendo antes de guardar. La tarea real sigue en App; si cancelo, draftTitle regresa al título anterior y no pasa nada.

## 13. ¿Por qué los cambios desaparecen al recargar la página?

Porque el estado solo vive en la memoria mientras la página está abierta. Al recargar, App vuelve a empezar con las cinco tareas de data/tasks.ts. Para que se guarden falta usar localStorage o la API, que es lo de las siguientes actividades.

## 14. ¿Qué dificultad encontraste y cómo la resolviste?

Al principio me confundía por qué no se podía hacer `tasks.push(newTask)`, y es porque React no detecta el cambio si modifico el mismo arreglo. Lo resolví usando siempre spread, map y filter para crear arreglos nuevos. También tuve que pasar las funciones por TaskList para que lleguen hasta cada TaskItem, y en TaskItem reutilicé el TaskStatusBadge de la actividad anterior en vez de volver a escribir la insignia.
