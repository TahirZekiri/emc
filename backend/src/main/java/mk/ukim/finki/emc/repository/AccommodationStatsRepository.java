package mk.ukim.finki.emc.repository;

import mk.ukim.finki.emc.model.AccommodationStatsView;
import mk.ukim.finki.emc.model.enums.AccommodationCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AccommodationStatsRepository extends JpaRepository<AccommodationStatsView, AccommodationCategory> {
}
