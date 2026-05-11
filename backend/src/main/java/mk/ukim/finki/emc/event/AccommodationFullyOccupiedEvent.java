package mk.ukim.finki.emc.event;

import lombok.Getter;
import mk.ukim.finki.emc.model.Accommodation;
import org.springframework.context.ApplicationEvent;

@Getter
public class AccommodationFullyOccupiedEvent extends ApplicationEvent {

    private final Accommodation accommodation;

    public AccommodationFullyOccupiedEvent(Object source, Accommodation accommodation) {
        super(source);
        this.accommodation = accommodation;
    }
}
