package mk.ukim.finki.emc.projection;

import mk.ukim.finki.emc.model.enums.AccommodationCategory;

public interface AccommodationShortProjection {
    Long getId();
    String getName();
    AccommodationCategory getCategory();
    Integer getNumRooms();
    Integer getAvailableRooms();
}
