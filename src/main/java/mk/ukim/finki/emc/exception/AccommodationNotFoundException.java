package mk.ukim.finki.emc.exception;

public class AccommodationNotFoundException extends RuntimeException {
    public AccommodationNotFoundException(Long id) {
        super("Accommodation with id " + id + " not found");
    }
}
