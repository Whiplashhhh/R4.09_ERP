package fr.minierp.common;

/** Levee quand une ressource demandee n'existe pas (-> 404). */
public class NotFoundException extends RuntimeException {

    public NotFoundException(String message) {
        super(message);
    }
}
