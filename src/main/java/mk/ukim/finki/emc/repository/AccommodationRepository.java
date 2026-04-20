package mk.ukim.finki.emc.repository;

import mk.ukim.finki.emc.model.Accommodation;
import mk.ukim.finki.emc.model.enums.AccommodationCondition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AccommodationRepository extends JpaRepository<Accommodation, Long> {
    List<Accommodation> findAllByCondition(AccommodationCondition condition);
    List<Accommodation> findAllByIsRented(Boolean isRented);
}
