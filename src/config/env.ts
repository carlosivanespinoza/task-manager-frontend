const rawApiUrl =
  import.meta.env.VITE_API_URL?.trim();

if (!rawApiUrl) {
  throw new Error(
    'Falta la variable VITE_API_URL.',
  );
}

// Se quitan las diagonales finales para unir rutas como /tasks sin duplicarlas.
export const API_URL = rawApiUrl.replace(
  /\/+$/,
  '',
);
