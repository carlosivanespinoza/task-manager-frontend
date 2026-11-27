import { useState } from 'react';
import { TaskActions } from '../components/TaskActions';
import { TaskFilters } from '../components/TaskFilters';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import { TaskPagination } from '../components/TaskPagination';
import { TaskSummary } from '../components/TaskSummary';
import type { Task } from '../models/task.interface';
import type {
  TaskFilter,
  TaskSort,
} from '../models/task-view.types';

const pageSize = 5;

interface TasksPageProps {
  tasks: Task[];
  visibleTasks: Task[];
  query: string;
  filter: TaskFilter;
  sortBy: TaskSort;
  emptyMessage: string;
  completedCount: number;
  onAddTask: (title: string) => void;
  onQueryChange: (value: string) => void;
  onFilterChange: (value: TaskFilter) => void;
  onSortChange: (value: TaskSort) => void;
  onClearCriteria: () => void;
  onClearCompleted: () => void;
  onToggleStatus: (id: string) => void;
  onEditTask: (id: string, title: string) => void;
  onDeleteTask: (id: string) => boolean;
}

export function TasksPage({
  tasks,
  visibleTasks,
  query,
  filter,
  sortBy,
  emptyMessage,
  completedCount,
  onAddTask,
  onQueryChange,
  onFilterChange,
  onSortChange,
  onClearCriteria,
  onClearCompleted,
  onToggleStatus,
  onEditTask,
  onDeleteTask,
}: TasksPageProps) {
  // La página actual es estado de la vista; la colección sigue en App.
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(
    1,
    Math.ceil(visibleTasks.length / pageSize),
  );

  // Si una eliminación deja vacía la última página, se muestra la anterior.
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedTasks = visibleTasks.slice(
    startIndex,
    startIndex + pageSize,
  );

  function handleQueryChange(value: string): void {
    onQueryChange(value);
    setCurrentPage(1);
  }

  function handleFilterChange(value: TaskFilter): void {
    onFilterChange(value);
    setCurrentPage(1);
  }

  function handleClearCriteria(): void {
    onClearCriteria();
    setCurrentPage(1);
  }

  return (
    <div className="page-stack">
      <section
        className="page-introduction"
        aria-labelledby="tasks-page-title"
      >
        <p className="section-heading__eyebrow">Gestión</p>

        <h2 id="tasks-page-title">Mis tareas</h2>

        <p>
          Registra, consulta y actualiza las actividades
          almacenadas en el navegador.
        </p>
      </section>

      <TaskForm onAddTask={onAddTask} />

      <TaskFilters
        query={query}
        filter={filter}
        sortBy={sortBy}
        resultCount={visibleTasks.length}
        onQueryChange={handleQueryChange}
        onFilterChange={handleFilterChange}
        onSortChange={onSortChange}
        onClear={handleClearCriteria}
      />

      <TaskSummary tasks={tasks} />

      <TaskActions
        completedCount={completedCount}
        onClearCompleted={onClearCompleted}
      />

      <TaskList
        tasks={paginatedTasks}
        emptyMessage={emptyMessage}
        onToggleStatus={onToggleStatus}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
      />

      {visibleTasks.length > 0 && (
        <TaskPagination
          currentPage={safePage}
          totalPages={totalPages}
          onPrevious={() => setCurrentPage(safePage - 1)}
          onNext={() => setCurrentPage(safePage + 1)}
        />
      )}
    </div>
  );
}
