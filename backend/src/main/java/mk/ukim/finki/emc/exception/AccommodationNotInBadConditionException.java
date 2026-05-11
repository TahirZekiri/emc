package mk.ukim.finki.emc.exception;

public class AccommodationNotInBadConditionException extends RuntimeException {
    public AccommodationNotInBadConditionException(Long id) {
        super("Accommodation with id " + id + " is not in BAD condition and cannot be deleted");
    }
}
