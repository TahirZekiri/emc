package mk.ukim.finki.emc.repository;

import mk.ukim.finki.emc.model.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    @EntityGraph(attributePaths = {"accommodation", "accommodation.host", "accommodation.host.country", "user"})
    List<Reservation> findAllByOrderByReservedAtDesc();

    boolean existsByAccommodation_Id(Long accommodationId);

    boolean existsByUser_Id(Long userId);

    Optional<Reservation> findByAccommodation_Id(Long accommodationId);
}
