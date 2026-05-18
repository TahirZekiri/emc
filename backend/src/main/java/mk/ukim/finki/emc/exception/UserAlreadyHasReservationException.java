package mk.ukim.finki.emc.exception;

public class UserAlreadyHasReservationException extends RuntimeException {
    public UserAlreadyHasReservationException(String username) {
        super("User " + username + " already has a reservation");
    }
}
