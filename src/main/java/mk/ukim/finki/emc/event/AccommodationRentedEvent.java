package mk.ukim.finki.emc.event;

import lombok.Getter;
import mk.ukim.finki.emc.model.Accommodation;
import org.springframework.context.ApplicationEvent;

@Getter
public class AccommodationRentedEvent extends ApplicationEvent {

    private final Accommodation accommodation;

    public AccommodationRentedEvent(Object source, Accommodation accommodation) {
        super(source);
        this.accommodation = accommodation;
    }
}
