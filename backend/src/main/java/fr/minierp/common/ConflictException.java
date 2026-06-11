package fr.minierp.common;

/** Levee quand une operation contredit une regle metier (-> 409). */
public class ConflictException extends RuntimeException {

    public ConflictException(String message) {
        super(message);
    }
}
