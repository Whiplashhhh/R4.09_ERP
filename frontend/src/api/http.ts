import axios from 'axios';

/** Instance axios unique du projet. Les composants ne l'utilisent jamais en direct. */
export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8081/api',
});

/** Format d'erreur renvoyé par le backend (voir ApiError côté Java). */
interface ApiError {
  status: number;
  message: string;
  fieldErrors: Record<string, string> | null;
}

/** Extrait un message lisible d'une erreur axios (message + erreurs de champs). */
export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiError>(error) && error.response) {
    const { message, fieldErrors } = error.response.data ?? {};
    if (!message) {
      // Erreur sans format ApiError (ex. 500 inattendu) : message generique plutot que "undefined"
      return `Erreur serveur (${error.response.status})`;
    }
    const details = fieldErrors
      ? ' : ' +
        Object.entries(fieldErrors)
          .map(([field, msg]) => `${field} (${msg})`)
          .join(', ')
      : '';
    return message + details;
  }
  return 'Erreur de connexion au serveur';
}
