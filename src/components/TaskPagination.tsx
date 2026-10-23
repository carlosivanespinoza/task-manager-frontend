interface TaskPaginationProps {
  currentPage: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
}

export function TaskPagination({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
}: TaskPaginationProps) {
  return (
    <nav className="task-pagination" aria-label="Paginación de tareas">
      <button
        type="button"
        onClick={onPrevious}
        disabled={currentPage === 1}
      >
        Anterior
      </button>

      <span aria-live="polite">
        Página {currentPage} de {totalPages}
      </span>

      <button
        type="button"
        onClick={onNext}
        disabled={currentPage === totalPages}
      >
        Siguiente
      </button>
    </nav>
  );
}
