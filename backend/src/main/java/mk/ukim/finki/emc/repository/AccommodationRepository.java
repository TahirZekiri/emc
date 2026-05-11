package mk.ukim.finki.emc.repository;

import mk.ukim.finki.emc.model.Accommodation;
import mk.ukim.finki.emc.model.enums.AccommodationCondition;
import mk.ukim.finki.emc.projection.AccommodationDetailedProjection;
import mk.ukim.finki.emc.projection.AccommodationShortProjection;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AccommodationRepository extends JpaRepository<Accommodation, Long>,
        JpaSpecificationExecutor<Accommodation> {

    List<Accommodation> findAllByCondition(AccommodationCondition condition);
    List<Accommodation> findAllByIsRented(Boolean isRented);

    List<AccommodationShortProjection> findAllBy();

    List<AccommodationDetailedProjection> findAllDetailedBy();

    @EntityGraph(attributePaths = {"host", "host.country"})
    Optional<Accommodation> findWithDetailsById(Long id);
}
