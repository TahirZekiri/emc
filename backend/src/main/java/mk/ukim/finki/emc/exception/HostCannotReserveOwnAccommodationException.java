package mk.ukim.finki.emc.exception;

public class HostCannotReserveOwnAccommodationException extends RuntimeException {
    public HostCannotReserveOwnAccommodationException() {
        super("Host cannot reserve its own accommodation!");
    }
}
