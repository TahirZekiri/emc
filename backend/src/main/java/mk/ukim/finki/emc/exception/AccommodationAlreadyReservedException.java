package mk.ukim.finki.emc.exception;

public class AccommodationAlreadyReservedException extends RuntimeException {
    public AccommodationAlreadyReservedException(Long id) {
        super("Accommodation with id " + id + " is already reserved");
    }
}
