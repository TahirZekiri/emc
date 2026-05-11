package mk.ukim.finki.emc.projection;

import mk.ukim.finki.emc.model.enums.AccommodationCategory;

public interface AccommodationDetailedProjection {
    Long getId();
    String getName();
    AccommodationCategory getCategory();
    Integer getNumRooms();
    Integer getAvailableRooms();
    HostView getHost();

    interface HostView {
        String getName();
        String getSurname();
        CountryView getCountry();

        interface CountryView {
            String getName();
        }
    }
}
