package mk.ukim.finki.emc.model;

import jakarta.persistence.*;
import lombok.Getter;
import mk.ukim.finki.emc.model.enums.AccommodationCategory;
import org.hibernate.annotations.Immutable;

import java.math.BigDecimal;

@Entity
@Table(name = "accommodation_stats")
@Immutable
@Getter
public class AccommodationStatsView {

    @Id
    @Enumerated(EnumType.STRING)
    private AccommodationCategory category;

    private Long totalAccommodations;

    private Long totalRooms;

    private BigDecimal avgRooms;
}
