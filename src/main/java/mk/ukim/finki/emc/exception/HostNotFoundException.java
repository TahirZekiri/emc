package mk.ukim.finki.emc.exception;

public class HostNotFoundException extends RuntimeException {
    public HostNotFoundException(Long id) {
        super("Host with id " + id + " not found");
    }
}
