package mk.ukim.finki.emc.exception;

public class AccommodationAlreadyRentedException extends RuntimeException {
    public AccommodationAlreadyRentedException(Long id) {
        super("Accommodation with id " + id + " is already rented");
    }
}
