# Preguntas de cierre - EC2 F1 A6

## 1. ¿Qué función cumple la interfaz Task?

Dice cómo tiene que ser una tarea: qué propiedades lleva (id, title, status, createdAt y updatedAt) y de qué tipo es cada una. Así todas las tareas tienen la misma forma y si se me olvida una propiedad o pongo un tipo equivocado, TypeScript me marca el error.

## 2. ¿Qué diferencia existe entre Task y TaskStatus?

Task es la forma del objeto completo de una tarea. TaskStatus es solo un tipo unión para el estado, que nada más puede valer 'pending' o 'completed'. Task usa a TaskStatus en su propiedad status.

## 3. ¿Qué significa declarar un arreglo como Task[]?

Que el arreglo solo puede tener objetos que cumplan con la interfaz Task. Cuando quité el id de una tarea para probar, el editor marcó el error luego luego.

## 4. ¿Qué hace el método map?

Recorre el arreglo y por cada elemento regresa algo nuevo, y al final da un arreglo nuevo con todos esos resultados. No cambia el arreglo original.

## 5. ¿Qué resultado produce map dentro de TaskList?

Por cada tarea de la colección produce un componente TaskItem, entonces con cinco tareas salen cinco tarjetas. Ya no tengo que escribir cada TaskItem a mano.

## 6. ¿Para qué utiliza React la propiedad key?

Para saber qué elemento de la pantalla corresponde a qué objeto de la lista. Así cuando la lista cambie (agregar, borrar o mover tareas) React sabe cuál actualizar sin volver a dibujar todo. Si falta, sale la advertencia de "unique key" en la consola.

## 7. ¿Por qué se utiliza task.id y no el índice?

Porque el id siempre es el mismo para esa tarea, y el índice cambia si se borra o se reordena algo, entonces React podría confundir una tarea con otra. Además cada tarea ya trae su id, así que no hace falta inventar otra clave.

## 8. ¿Cómo se envía una tarea de TaskList a TaskItem?

Por props: en el map se pone `<TaskItem key={task.id} task={task} />`, o sea se manda el objeto completo en la prop task. Dentro de TaskItem lo desestructuro para sacar el título, el estado y la fecha.

## 9. ¿Cómo se comunican App, TaskSummary y TaskList?

App importa la colección desde data/tasks.ts y se la manda a los dos por la prop tasks. Los datos van solo de padre a hijo (de App hacia abajo). TaskSummary y TaskList no se hablan entre ellos, cada uno usa la colección que le llega.

## 10. ¿Qué es el renderizado condicional?

Es mostrar una cosa u otra según una condición. En TaskList, si `tasks.length === 0` muestra el mensaje "No hay tareas registradas" y si no, muestra la lista con map.

## 11. ¿Por qué el resumen se calcula a partir de la colección?

Para que los números siempre coincidan con las tareas reales. Antes estaban escritos a mano en App y si cambiaba una tarea había que acordarse de cambiarlos. Ahora el total sale de tasks.length y las completadas con filter, entonces cuando cambié una tarea a completada el resumen se actualizó solo.

## 12. ¿Qué dificultad encontraste durante la refactorización y cómo la resolviste?

Al cambiar TaskItem para recibir el objeto task en lugar de title y status, TaskList y App dejaron de compilar porque seguían mandando las props viejas. Lo resolví actualizando cada componente para recibir la colección por props y revisando con pnpm build hasta que no quedó ningún error. También en el desafío pasé la insignia a TaskStatusBadge para que la etiqueta del estado no se repita.
