package fr.minierp.common;

import java.util.Map;

/**
 * Format d'erreur unique de l'API.
 * `fieldErrors` n'est rempli que pour les erreurs de validation (champ -> message).
 */
public record ApiError(int status, String message, Map<String, String> fieldErrors) {

    public static ApiError of(int status, String message) {
        return new ApiError(status, message, null);
    }
}
