package mk.ukim.finki.emc.model;

import jakarta.persistence.*;
import lombok.Getter;
import mk.ukim.finki.emc.model.enums.AccommodationCategory;
import org.hibernate.annotations.Immutable;

@Entity
@Table(name = "accommodation_summary")
@Immutable
@Getter
public class AccommodationSummaryView {

    @Id
    private Long id;

    private String name;

    @Enumerated(EnumType.STRING)
    private AccommodationCategory category;

    private Integer numRooms;

    private Integer availableRooms;

    private String hostFullName;

    private String countryName;
}
