package mk.ukim.finki.emc.listener;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import mk.ukim.finki.emc.event.AccommodationFullyOccupiedEvent;
import mk.ukim.finki.emc.event.AccommodationRentedEvent;
import mk.ukim.finki.emc.model.ActivityLog;
import mk.ukim.finki.emc.repository.ActivityLogRepository;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
@Slf4j
public class AccommodationEventListener {

    private final ActivityLogRepository activityLogRepository;

    @EventListener
    public void onAccommodationRented(AccommodationRentedEvent event) {
        var accommodation = event.getAccommodation();
        log.info("Accommodation rented: '{}' (id={}) — available rooms left: {}",
                accommodation.getName(), accommodation.getId(), accommodation.getAvailableRooms());

        activityLogRepository.save(new ActivityLog(
                null,
                accommodation.getId(),
                accommodation.getName(),
                LocalDateTime.now(),
                "RENTED"
        ));
    }

    @EventListener
    public void onAccommodationFullyOccupied(AccommodationFullyOccupiedEvent event) {
        var accommodation = event.getAccommodation();
        log.warn("Accommodation fully occupied: '{}' (id={}) — no available rooms remaining",
                accommodation.getName(), accommodation.getId());

        activityLogRepository.save(new ActivityLog(
                null,
                accommodation.getId(),
                accommodation.getName(),
                LocalDateTime.now(),
                "FULLY_OCCUPIED"
        ));
    }
}
